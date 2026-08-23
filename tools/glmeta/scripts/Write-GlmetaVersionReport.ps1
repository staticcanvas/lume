function Write-GlmetaVersionReport {
    <#
    .SYNOPSIS
        Explains the repository's next version calculation.
    #>
    [CmdletBinding()]
    param([Parameter(Mandatory)][string]$RepositoryRoot)

    $result = Get-ConventionalCommitVersion -RepositoryRoot $RepositoryRoot
    $range = if ($result.LastTag) { "$($result.LastTag)..HEAD" } else { 'complete history' }
    [Console]::WriteLine((Format-AnsiText -Text 'VERSION REPORT' -Color @(0, 200, 255) -Bold))
    [Console]::WriteLine("  baseline   $(if ($result.LastTag) { $result.LastTag } else { '0.0.0' })")
    [Console]::WriteLine("  range      $range")
    [Console]::WriteLine("  commits    $($result.CommitsScanned)")
    [Console]::WriteLine("  bump       $($result.BumpType)")
    [Console]::WriteLine("  result     $($result.Version)")

    $subjects = if ($result.LastTag) { @(& git -C $RepositoryRoot log --no-merges '--format=%s' "$($result.LastTag)..HEAD") } else { @(& git -C $RepositoryRoot log --no-merges '--format=%s') }
    [Console]::WriteLine((Format-AnsiText -Text 'BUMP INPUTS' -Color @(210, 120, 255) -Bold))
    foreach ($subject in $subjects) {
        $parsed = ConvertFrom-ConventionalCommit -Subject $subject
        $effect = if ($parsed.Breaking) { 'major' } elseif ($parsed.Type -eq 'feat') { 'minor' } elseif ($parsed.Type -in @('fix', 'perf')) { 'patch' } else { 'none' }
        [Console]::WriteLine("  $effect`t$subject")
    }
    return $result
}
