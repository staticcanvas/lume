<#
.SYNOPSIS
    Reviews, creates, and pushes a repository release tag.
.DESCRIPTION
    Calculates or accepts a SemVer version, creates an annotated production or
    snapshot tag, and pushes only that explicit tag ref. Production tags match
    the repository CI release rules; snapshot tags append the configured suffix
    and are intentionally ignored by those rules.
.PARAMETER RepositoryRoot
    Git repository whose HEAD will be tagged.
.PARAMETER ConfigPath
    glmeta configuration containing tagging defaults.
.PARAMETER Version
    Optional MAJOR.MINOR.PATCH override without the tag prefix.
.PARAMETER Snapshot
    Appends the configured snapshot suffix.
.PARAMETER DryRun
    Prints the complete review without creating or pushing a tag.
.EXAMPLE
    Invoke-RepositoryTag -RepositoryRoot $PWD -ConfigPath ./tools/glmeta/repo_config.json -DryRun
#>
function Invoke-RepositoryTag {
    [CmdletBinding()]
    param(
        [Parameter(Mandatory)][string]$RepositoryRoot,
        [Parameter(Mandatory)][string]$ConfigPath,
        [ValidatePattern('^v?\d+\.\d+\.\d+$')][string]$Version,
        [switch]$Snapshot,
        [switch]$DryRun
    )

    $repositoryPath = [System.IO.Path]::GetFullPath($RepositoryRoot)
    if (-not [System.IO.File]::Exists($ConfigPath)) { throw "glmeta config not found: $ConfigPath" }
    $config = [System.IO.File]::ReadAllText($ConfigPath) | ConvertFrom-Json
    $tagging = $config.tagging
    if ($null -eq $tagging) { throw "The glmeta config does not define a 'tagging' object." }
    $prefix = [string]$tagging.prefix
    $snapshotSuffix = [string]$tagging.snapshotSuffix
    $remote = [string]$tagging.remote
    if ($prefix -notmatch '^[A-Za-z0-9._-]*$') { throw 'tagging.prefix contains unsupported characters.' }
    if ($snapshotSuffix -notmatch '^-[A-Za-z0-9][A-Za-z0-9.-]*$') { throw 'tagging.snapshotSuffix must begin with a hyphen.' }
    if ($remote -notmatch '^[A-Za-z0-9._/-]+$') { throw 'tagging.remote contains unsupported characters.' }

    if ([string]::IsNullOrWhiteSpace($Version)) {
        $calculated = Get-ConventionalCommitVersion -RepositoryRoot $repositoryPath
        $Version = [string]$calculated.Version
    }
    $baseVersion = $Version.TrimStart('v')
    if ($baseVersion -notmatch '^\d+\.\d+\.\d+$') { throw "Tag version must be MAJOR.MINOR.PATCH; received '$Version'." }
    $tagName = "$prefix$baseVersion$(if ($Snapshot) { $snapshotSuffix } else { '' })"

    $head = (& git -C $repositoryPath rev-parse HEAD).Trim()
    if ($LASTEXITCODE -ne 0) { throw 'Unable to resolve repository HEAD.' }
    $shortHead = (& git -C $repositoryPath rev-parse --short=12 HEAD).Trim()
    $subject = (& git -C $repositoryPath log -1 --format=%s).Trim()
    $branch = (& git -C $repositoryPath branch --show-current).Trim()
    if ([string]::IsNullOrWhiteSpace($branch)) { $branch = '(detached HEAD)' }
    $worktree = @(& git -C $repositoryPath status --short --untracked-files=all)
    $remoteUrl = & git -C $repositoryPath remote get-url $remote 2>$null
    if ($LASTEXITCODE -ne 0 -or [string]::IsNullOrWhiteSpace($remoteUrl)) { throw "Git remote '$remote' is not configured." }

    $null = & git -C $repositoryPath show-ref --verify --quiet "refs/tags/$tagName"
    $localTagExists = $LASTEXITCODE -eq 0
    $upstream = & git -C $repositoryPath rev-parse --abbrev-ref '@{upstream}' 2>$null
    $upstreamState = 'not configured'
    $ahead = 0
    $behind = 0
    if ($LASTEXITCODE -eq 0) {
        $upstream = $upstream.Trim()
        $counts = ((& git -C $repositoryPath rev-list --left-right --count 'HEAD...@{upstream}') -split '\s+')
        if ($counts.Count -ge 2) { $ahead = [int]$counts[0]; $behind = [int]$counts[1] }
        $upstreamState = "$upstream | ahead $ahead | behind $behind"
    }

    $manifestVersions = [System.Collections.Generic.List[string]]::new(2)
    foreach ($manifestName in @('package.json', 'jsr.jsonc')) {
        $manifestPath = [System.IO.Path]::Combine($repositoryPath, $manifestName)
        if (-not [System.IO.File]::Exists($manifestPath)) { continue }
        $documentOptions = [System.Text.Json.JsonDocumentOptions]@{ CommentHandling = 'Skip'; AllowTrailingCommas = $true }
        $document = [System.Text.Json.JsonDocument]::Parse([System.IO.File]::ReadAllText($manifestPath), $documentOptions)
        try { $manifestVersions.Add("$manifestName=$($document.RootElement.GetProperty('version').GetString())") } finally { $document.Dispose() }
    }

    $mode = if ($Snapshot) { 'SNAPSHOT  CI ignored' } else { 'PRODUCTION  CI publish and release' }
    [Console]::WriteLine('')
    [Console]::WriteLine((Format-AnsiText -Text 'TAG REVIEW' -Color @(0, 200, 255) -Bold))
    [Console]::WriteLine((Format-AnsiText -Text $tagName -Color @(255, 195, 75) -Bold))
    [Console]::WriteLine("  mode       $mode")
    [Console]::WriteLine("  target     $shortHead  $subject")
    [Console]::WriteLine("  branch     $branch")
    [Console]::WriteLine("  remote     $remote")
    [Console]::WriteLine("  upstream   $upstreamState")
    [Console]::WriteLine("  manifests  $($manifestVersions -join ' | ')")
    [Console]::WriteLine("  worktree   $(if ($worktree.Count) { "$($worktree.Count) changed path(s)" } else { 'clean' })")
    if ($localTagExists) { [Console]::WriteLine((Format-AnsiText -Text '  warning    tag already exists locally' -Color @(255, 90, 105) -Bold)) }
    if ($worktree.Count) { foreach ($change in $worktree) { [Console]::WriteLine("             $change") } }

    if ($DryRun) {
        return [pscustomobject]@{ Tag = $tagName; Snapshot = [bool]$Snapshot; Pushed = $false; Target = $head; Remote = $remote }
    }
    if ([Console]::IsInputRedirected -or [Console]::IsOutputRedirected) { throw 'Tag submission requires an interactive terminal. Use -DryRun for automation previews.' }
    if ($localTagExists) { throw "Tag '$tagName' already exists locally." }
    if ($worktree.Count) { throw 'The worktree must be clean before creating a tag.' }
    if ([string]::IsNullOrWhiteSpace([string]$upstream)) { throw 'The current branch must have an upstream before tagging.' }
    if ($ahead -ne 0 -or $behind -ne 0) { throw "HEAD must match its upstream before tagging; ahead $ahead, behind $behind." }
    $versionMismatches = @($manifestVersions | Where-Object { ($_ -split '=', 2)[1] -ne $baseVersion })
    if ($versionMismatches.Count) { throw "Manifest versions must equal $baseVersion before tagging: $($versionMismatches -join ', ')" }

    $remoteTagOutput = @(& git -C $repositoryPath ls-remote --exit-code --tags $remote "refs/tags/$tagName" 2>&1)
    $remoteTagExitCode = $LASTEXITCODE
    $safeRemoteTagOutput = @($remoteTagOutput | ForEach-Object { ([string]$_) -replace '(?i)(https?://)[^/@\s]+@', '$1***@' })
    if ($remoteTagExitCode -eq 0) { throw "Tag '$tagName' already exists on remote '$remote'." }
    if ($remoteTagExitCode -ne 2) { throw "Unable to verify tag '$tagName' on remote '$remote'. $($safeRemoteTagOutput -join ' ')" }

    $answer = Read-Host "Create and push $mode tag '$tagName'? [y/N]"
    if ($answer -notmatch '^(?i:y|yes)$') {
        return [pscustomobject]@{ Tag = $tagName; Snapshot = [bool]$Snapshot; Pushed = $false; Target = $head; Remote = $remote }
    }
    $message = if ($Snapshot) { "Snapshot $baseVersion" } else { "Release $baseVersion" }
    $tagOutput = @(& git -C $repositoryPath tag --annotate $tagName --message $message)
    if ($LASTEXITCODE -ne 0) { throw "Unable to create tag '$tagName'. $($tagOutput -join ' ')" }
    $pushOutput = @(& git -C $repositoryPath push $remote "refs/tags/$tagName" 2>&1)
    $safePushOutput = @($pushOutput | ForEach-Object { ([string]$_) -replace '(?i)(https?://)[^/@\s]+@', '$1***@' })
    if ($LASTEXITCODE -ne 0) { throw "Tag '$tagName' was created locally but could not be pushed. $($safePushOutput -join ' ')" }
    foreach ($line in $safePushOutput) { [Console]::WriteLine($line) }
    return [pscustomobject]@{ Tag = $tagName; Snapshot = [bool]$Snapshot; Pushed = $true; Target = $head; Remote = $remote }
}
