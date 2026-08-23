using namespace System.Text.RegularExpressions

function Get-ConventionalCommitVersion {
    <#
    .SYNOPSIS
        Calculates the next SemVer version from Conventional Commits.
    .DESCRIPTION
        Finds the latest stable SemVer tag reachable from HEAD, scans commits
        since that tag, and applies the highest required bump exactly once.
    #>
    [CmdletBinding()]
    [OutputType([PSCustomObject])]
    param(
        [string[]]$MinorTypes = @('feat'),
        [string[]]$PatchTypes = @('fix', 'perf'),
        [string]$RepositoryRoot = (Get-Location).Path
    )

    $ErrorActionPreference = 'Stop'
    if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
        throw 'Git is required to calculate the repository version.'
    }

    $repositoryPath = [System.IO.Path]::GetFullPath($RepositoryRoot)
    $tagLines = & git -C $repositoryPath tag --merged HEAD --list 'v[0-9]*' --sort=-version:refname
    if ($LASTEXITCODE -ne 0) { throw "Unable to read Git tags from '$repositoryPath'." }

    $lastTag = $null
    foreach ($candidate in $tagLines) {
        if ([Regex]::IsMatch($candidate, '^v\d+\.\d+\.\d+$')) {
            $lastTag = [string]$candidate
            break
        }
    }

    if ($lastTag -and $lastTag -match '^v(\d+)\.(\d+)\.(\d+)$') {
        [int]$major = $Matches[1]
        [int]$minor = $Matches[2]
        [int]$patch = $Matches[3]
        $range = "$lastTag..HEAD"
    } else {
        [int]$major = 0
        [int]$minor = 0
        [int]$patch = 0
        $range = $null
    }

    $logArguments = [System.Collections.Generic.List[string]]::new()
    foreach ($argument in @('-C', $repositoryPath, 'log', '--no-color', '--format=%s%x1f%b%x1e')) {
        $logArguments.Add($argument)
    }
    if ($range) { $logArguments.Add($range) }
    $rawLog = (& git @logArguments) -join "`n"
    if ($LASTEXITCODE -ne 0) { throw "Unable to read Git history from '$repositoryPath'." }

    $minorLookup = [System.Collections.Generic.HashSet[string]]::new($MinorTypes, [System.StringComparer]::OrdinalIgnoreCase)
    $patchLookup = [System.Collections.Generic.HashSet[string]]::new($PatchTypes, [System.StringComparer]::OrdinalIgnoreCase)
    $subjectPattern = '^(?<type>[a-z][a-z0-9-]*)(?:\([^)]*\))?(?<breaking>!)?:\s+\S'
    $footerPattern = '(?im)^BREAKING[ -]CHANGE:\s*\S'
    $bumpType = 'none'
    $commitsScanned = 0

    foreach ($commit in ($rawLog -split [char]0x1e)) {
        if ([string]::IsNullOrWhiteSpace($commit)) { continue }
        $commitsScanned++
        $parts = $commit -split [char]0x1f, 2
        $subject = $parts[0].Trim()
        $body = if ($parts.Count -gt 1) { $parts[1] } else { '' }
        $match = [Regex]::Match($subject, $subjectPattern, [RegexOptions]::IgnoreCase)

        if (($match.Success -and $match.Groups['breaking'].Success) -or [Regex]::IsMatch($body, $footerPattern)) {
            $bumpType = 'major'
            break
        }
        if ($match.Success -and $minorLookup.Contains($match.Groups['type'].Value)) {
            $bumpType = 'minor'
            continue
        }
        if ($bumpType -eq 'none' -and $match.Success -and $patchLookup.Contains($match.Groups['type'].Value)) {
            $bumpType = 'patch'
        }
    }

    switch ($bumpType) {
        'major' { $major++; $minor = 0; $patch = 0 }
        'minor' { $minor++; $patch = 0 }
        'patch' { $patch++ }
    }

    [PSCustomObject]@{
        Version        = "$major.$minor.$patch"
        LastTag        = $lastTag
        CommitsScanned = $commitsScanned
        BumpType       = $bumpType
    }
}
