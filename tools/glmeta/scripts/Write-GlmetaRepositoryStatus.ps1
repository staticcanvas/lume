function Write-GlmetaRepositoryStatus {
    <#
    .SYNOPSIS
        Displays read-only glmeta repository and release state.
    #>
    [CmdletBinding()]
    param(
        [Parameter(Mandatory)][string]$RepositoryRoot,
        [Parameter(Mandatory)][string]$ConfigPath
    )

    $config = Get-GlmetaConfiguration -ConfigPath $ConfigPath
    $version = Get-ConventionalCommitVersion -RepositoryRoot $RepositoryRoot
    $branch = (& git -C $RepositoryRoot branch --show-current).Trim()
    $head = (& git -C $RepositoryRoot rev-parse --short=12 HEAD).Trim()
    $upstream = (& git -C $RepositoryRoot rev-parse --abbrev-ref '@{upstream}' 2>$null)
    $ahead = 0; $behind = 0
    if ($LASTEXITCODE -eq 0) {
        $upstream = $upstream.Trim()
        $counts = (& git -C $RepositoryRoot rev-list --left-right --count 'HEAD...@{upstream}') -split '\s+'
        if ($counts.Count -ge 2) { $ahead = [int]$counts[0]; $behind = [int]$counts[1] }
    }
    $changes = @(& git -C $RepositoryRoot status --short --untracked-files=all)
    $suffix = [string]$config.tagging.snapshotSuffix
    $prefix = [string]$config.tagging.prefix
    $productionTag = "$prefix$($version.Version)"
    $snapshotTag = "$productionTag$suffix"
    $null = & git -C $RepositoryRoot show-ref --verify --quiet "refs/tags/$productionTag"
    $productionExists = $LASTEXITCODE -eq 0
    $null = & git -C $RepositoryRoot show-ref --verify --quiet "refs/tags/$snapshotTag"
    $snapshotExists = $LASTEXITCODE -eq 0
    [Console]::WriteLine((Format-AnsiText -Text 'GLMETA STATUS' -Color @(0, 200, 255) -Bold))
    [Console]::WriteLine("  project     $($config.project.displayName)")
    [Console]::WriteLine("  branch      $branch")
    [Console]::WriteLine("  head        $head")
    [Console]::WriteLine("  upstream    $(if ($upstream) { "$upstream | ahead $ahead | behind $behind" } else { 'not configured' })")
    [Console]::WriteLine("  worktree    $(if ($changes.Count) { "$($changes.Count) changed path(s)" } else { 'clean' })")
    [Console]::WriteLine("  baseline    $(if ($version.LastTag) { $version.LastTag } else { 'none' })")
    [Console]::WriteLine("  version     $($version.Version) ($($version.BumpType))")
    [Console]::WriteLine("  production  $productionTag$(if ($productionExists) { ' | already tagged' })")
    [Console]::WriteLine("  snapshot    $snapshotTag$(if ($snapshotExists) { ' | already tagged' })")
    return [pscustomobject]@{ Version = $version.Version; Branch = $branch; Ahead = $ahead; Behind = $behind; Changes = $changes.Count }
}
