function Update-JSLibSemver {
    <#
    .SYNOPSIS
        Synchronizes package.json and jsr.jsonc to one SemVer version.
    #>
    [CmdletBinding(SupportsShouldProcess)]
    param(
        [ValidatePattern('^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$')]
        [string]$Version,
        [string]$RepositoryRoot = (Get-Location).Path,
        [switch]$DryRun
    )

    $ErrorActionPreference = 'Stop'
    $repositoryPath = [System.IO.Path]::GetFullPath($RepositoryRoot)
    if ([string]::IsNullOrWhiteSpace($Version)) {
        $versionInfo = Get-ConventionalCommitVersion -RepositoryRoot $repositoryPath
        $Version = $versionInfo.Version
    }

    foreach ($relativePath in @('package.json', 'jsr.jsonc')) {
        $path = [System.IO.Path]::Combine($repositoryPath, $relativePath)
        if (-not [System.IO.File]::Exists($path)) { throw "Required version file not found: $path" }
        $content = [System.IO.File]::ReadAllText($path)
        $pattern = '(?m)^(\s*"version"\s*:\s*)"[^"]+"'
        $versionMatches = [regex]::Matches($content, $pattern)
        if ($versionMatches.Count -ne 1) { throw "Expected one top-level version field in '$relativePath'; found $($versionMatches.Count)." }
        $updated = [regex]::Replace($content, $pattern, "`$1`"$Version`"", 1)
        if ($updated -eq $content) {
            Write-Output "$relativePath already uses $Version"
            continue
        }
        if ($DryRun) {
            Write-Output "Would update $relativePath to $Version"
        } elseif ($PSCmdlet.ShouldProcess($path, "Set version to $Version")) {
            [System.IO.File]::WriteAllText($path, $updated, [System.Text.UTF8Encoding]::new($false))
            Write-Output "Updated $relativePath to $Version"
        }
    }
}
