<#
.SYNOPSIS
    Runs repeatable repository metadata maintenance for Lume.
.DESCRIPTION
    Synchronizes local repository metadata by default and renders one inline,
    colorized execution report. Remote GitLab synchronization remains opt-in.
#>
[CmdletBinding()]
param(
    [switch]$SkipVersion,
    [switch]$SkipReadmeMetadata,
    [switch]$SkipTableOfContents,
    [switch]$SyncGitLabMetadata,
    [switch]$DeleteMissingLabels,
    [switch]$DryRun
)

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

$asciiBanner = @'
          /$$                           /$$
          | $$                          | $$
  /$$$$$$ | $$ /$$$$$$/$$$$   /$$$$$$  /$$$$$$    /$$$$$$
 /$$__  $$| $$| $$_  $$_  $$ /$$__  $$|_  $$_/   |____  $$
| $$  \ $$| $$| $$ \ $$ \ $$| $$$$$$$$  | $$      /$$$$$$$
| $$  | $$| $$| $$ | $$ | $$| $$_____/  | $$ /$$ /$$__  $$
|  $$$$$$$| $$| $$ | $$ | $$|  $$$$$$$  |  $$$$/|  $$$$$$$
\____  $$|__/|__/ |__/ |__/ \_______/   \___/   \_______/
      /$$ / GitLab Metadata Automation
|  $$$$$$/  Repository maintenance runner
 \______/   Local by default; remote sync is opt-in
'@

$repositoryRoot = [System.IO.Path]::GetFullPath([System.IO.Path]::Combine($PSScriptRoot, '..', '..'))
$scriptsRoot = [System.IO.Path]::Combine($PSScriptRoot, 'scripts')
. ([System.IO.Path]::Combine($scriptsRoot, 'asciitokenizer.ps1'))
. ([System.IO.Path]::Combine($scriptsRoot, 'lazylog.ps1'))
. ([System.IO.Path]::Combine($scriptsRoot, 'Get-ConventionalCommitVersion.ps1'))
. ([System.IO.Path]::Combine($scriptsRoot, 'Update-JSLibSemver.ps1'))
. ([System.IO.Path]::Combine($scriptsRoot, 'jsheader.ps1'))
. ([System.IO.Path]::Combine($scriptsRoot, 'New-MarkdownTOC.ps1'))

$reportRows = [System.Collections.Generic.List[object]]::new(4)
$failure = $null
$stopwatch = [System.Diagnostics.Stopwatch]::StartNew()

function Add-ReportRow {
    param(
        [Parameter(Mandatory)][string]$State,
        [Parameter(Mandatory)][string]$Label,
        [Parameter(Mandatory)][string]$Detail
    )

    $reportRows.Add([PSCustomObject]@{ State = $State; Label = $Label; Detail = $Detail })
}

$bannerTokens = ConvertTo-AsciiTokens -Lines ($asciiBanner -split '\r?\n') -Connectivity 8
foreach ($line in @(ConvertTo-GradientAsciiLines -TokenObject $bannerTokens -Mode Horizontal -StartColor @(0, 180, 255) -EndColor @(255, 60, 180))) {
    [Console]::WriteLine($line)
}
[Console]::WriteLine('')
[Console]::WriteLine((Format-AnsiText -Text 'ACTION LOG' -Color @(0, 200, 255) -Bold))

if ($SkipVersion) {
    Write-LazyLog -Level skip -Title 'VERSION' -Message 'Skipped by command switch.' -Log
    Add-ReportRow -State 'SKIP' -Label 'VERSION' -Detail 'disabled by switch'
} else {
    try {
        Write-LazyLog -Level act -Title 'VERSION' -Message 'Calculating version from Conventional Commits.' -Log
        $version = Get-ConventionalCommitVersion -RepositoryRoot $repositoryRoot
        $null = @(Update-JSLibSemver -Version $version.Version -RepositoryRoot $repositoryRoot -DryRun:$DryRun *>&1)
        Write-LazyLog -Level suc -Title 'VERSION' -Message "Resolved $($version.Version) using a $($version.BumpType) bump across $($version.CommitsScanned) commits." -Log
        Add-ReportRow -State 'OK' -Label 'VERSION' -Detail "$($version.Version) | $($version.BumpType) | $($version.CommitsScanned) commits"
    } catch {
        Write-LazyLog -Level fail -Title 'VERSION' -Message $_.Exception.Message -Log
        Add-ReportRow -State 'FAIL' -Label 'VERSION' -Detail $_.Exception.Message
        $failure = $_
    }
}

if ($SkipReadmeMetadata) {
    Write-LazyLog -Level skip -Title 'HEADER' -Message 'Skipped by command switch.' -Log
    Add-ReportRow -State 'SKIP' -Label 'HEADER' -Detail 'disabled by switch'
} else {
    try {
        Write-LazyLog -Level act -Title 'HEADER' -Message 'Rendering the centered README header from repository configuration.' -Log
        $null = @(Update-JSHeader -RepositoryRoot $repositoryRoot -DryRun:$DryRun *>&1)
        $modeDetail = if ($DryRun) { 'configuration-driven header previewed' } else { 'configuration-driven header synchronized' }
        Write-LazyLog -Level suc -Title 'HEADER' -Message $modeDetail -Log
        Add-ReportRow -State 'OK' -Label 'HEADER' -Detail $modeDetail
    } catch {
        Write-LazyLog -Level fail -Title 'HEADER' -Message $_.Exception.Message -Log
        Add-ReportRow -State 'FAIL' -Label 'HEADER' -Detail $_.Exception.Message
        if ($null -eq $failure) { $failure = $_ }
    }
}

if ($SkipTableOfContents) {
    Write-LazyLog -Level skip -Title 'TOC' -Message 'Skipped by command switch.' -Log
    Add-ReportRow -State 'SKIP' -Label 'TOC' -Detail 'disabled by switch'
} else {
    try {
        Write-LazyLog -Level act -Title 'TOC' -Message 'Scanning README headings and synchronizing the generated table of contents.' -Log
        $readmePath = [System.IO.Path]::Combine($repositoryRoot, 'README.md')
        $null = @(New-MarkdownTOC -Path $readmePath -MinLevel 2 -MaxLevel 4 -AutoUpdate -DryRun:$DryRun *>&1)
        $modeDetail = if ($DryRun) { 'README structure previewed' } else { 'README table of contents synchronized' }
        Write-LazyLog -Level suc -Title 'TOC' -Message $modeDetail -Log
        Add-ReportRow -State 'OK' -Label 'TOC' -Detail $modeDetail
    } catch {
        Write-LazyLog -Level fail -Title 'TOC' -Message $_.Exception.Message -Log
        Add-ReportRow -State 'FAIL' -Label 'TOC' -Detail $_.Exception.Message
        if ($null -eq $failure) { $failure = $_ }
    }
}

if (-not $SyncGitLabMetadata) {
    Write-LazyLog -Level skip -Title 'GITLAB' -Message 'Remote synchronization was not requested.' -Log
    Add-ReportRow -State 'SKIP' -Label 'GITLAB' -Detail 'remote synchronization not requested'
} else {
    try {
        Write-LazyLog -Level act -Title 'GITLAB' -Message 'Reading project metadata and evaluating remote changes.' -Log
        $syncScript = [System.IO.Path]::Combine($scriptsRoot, 'Sync-GitLabRepositoryMetadata.ps1')
        $remoteMessages = @(& $syncScript -DryRun:$DryRun -DeleteMissing:$DeleteMissingLabels -Confirm:$false *>&1)
        $action = if ($DryRun) { 'remote actions inspected' } else { 'remote actions completed' }
        Write-LazyLog -Level suc -Title 'GITLAB' -Message "$($remoteMessages.Count) $action." -Log
        Add-ReportRow -State 'OK' -Label 'GITLAB' -Detail "$($remoteMessages.Count) $action"
    } catch {
        Write-LazyLog -Level fail -Title 'GITLAB' -Message $_.Exception.Message -Log
        Add-ReportRow -State 'FAIL' -Label 'GITLAB' -Detail $_.Exception.Message
        if ($null -eq $failure) { $failure = $_ }
    }
}

$stopwatch.Stop()
$mode = if ($DryRun) { 'DRY RUN' } else { 'APPLY' }
[Console]::WriteLine('')
[Console]::WriteLine((Format-AnsiText -Text 'FINAL REPORT' -Color @(0, 200, 255) -Bold))
[Console]::WriteLine((Format-AnsiText -Text "MODE  $mode" -Color @(145, 155, 175)))

$stateLevels = @{
    OK   = 'suc'
    SKIP = 'skip'
    FAIL = 'fail'
}
foreach ($row in $reportRows) {
    [Console]::WriteLine((Format-LazyLog -Level $stateLevels[$row.State] -Title $row.Label -Message $row.Detail))
}
[Console]::WriteLine((Format-AnsiText -Text ("ELAPSED  {0:N0} ms" -f $stopwatch.Elapsed.TotalMilliseconds) -Color @(145, 155, 175)))

if ($null -ne $failure) {
    throw $failure
}
