function Update-JSHeader {
    <#
    .SYNOPSIS
        Builds the configured README project header from repository metadata.
    .DESCRIPTION
        Replaces the leading aligned div block in README.md. Project
        identity, package paths, badge presentation, URLs, and colors come from
        repo_config.json. The description comes from repo_meta.json and is also
        consumed by GitLab metadata synchronization.
    .PARAMETER RepositoryRoot
        Repository containing README.md and tools/glmeta.
    .PARAMETER ConfigPath
        Path to repo_config.json. Defaults to the repository-local file.
    .PARAMETER DryRun
        Reports whether the header would change without writing README.md.
    .EXAMPLE
        Update-JSHeader -RepositoryRoot $PWD
    .EXAMPLE
        Update-JSHeader -RepositoryRoot $PWD -DryRun
    #>
    [CmdletBinding(SupportsShouldProcess)]
    param(
        [string]$RepositoryRoot = (Get-Location).Path,
        [string]$ConfigPath,
        [switch]$DryRun
    )

    $ErrorActionPreference = 'Stop'
    $repositoryPath = [System.IO.Path]::GetFullPath($RepositoryRoot)
    $readmePath = [System.IO.Path]::Combine($repositoryPath, 'README.md')
    if (-not [System.IO.File]::Exists($readmePath)) { throw "README not found: $readmePath" }

    if ([string]::IsNullOrWhiteSpace($ConfigPath)) {
        $ConfigPath = [System.IO.Path]::Combine($repositoryPath, 'tools', 'glmeta', 'repo_config.json')
    }
    $configFullPath = [System.IO.Path]::GetFullPath($ConfigPath)
    if (-not [System.IO.File]::Exists($configFullPath)) { throw "Repository configuration not found: $configFullPath" }

    $config = [System.Text.Json.JsonDocument]::Parse([System.IO.File]::ReadAllText($configFullPath))
    try {
        $root = $config.RootElement
        $project = $root.GetProperty('project')
        $header = $root.GetProperty('readmeHeader')
        $gitlab = $root.GetProperty('gitlab')
        $metadataSource = $root.GetProperty('metadataSource').GetString()
        $metadataPath = if ([System.IO.Path]::IsPathRooted($metadataSource)) {
            [System.IO.Path]::GetFullPath($metadataSource)
        } else {
            [System.IO.Path]::GetFullPath([System.IO.Path]::Combine([System.IO.Path]::GetDirectoryName($configFullPath), $metadataSource))
        }
        $metadata = [System.Text.Json.JsonDocument]::Parse([System.IO.File]::ReadAllText($metadataPath))
        try {
            $description = $metadata.RootElement.GetProperty('project').GetProperty('description').GetString()
        } finally {
            $metadata.Dispose()
        }

        $name = $project.GetProperty('displayName').GetString()
        $projectPath = $project.GetProperty('path').GetString()
        $artifactPath = $project.GetProperty('artifactPath').GetString()
        $defaultBranch = $project.GetProperty('defaultBranch').GetString()
        $npmPackage = $project.GetProperty('npmPackage').GetString()
        $jsrPackage = $project.GetProperty('jsrPackage').GetString()
        $bannerUrl = $project.GetProperty('bannerUrl').GetString()
        $documentationUrl = $project.GetProperty('documentationUrl').GetString()
        $baseUri = $gitlab.GetProperty('baseUri').GetString().TrimEnd('/')
        $alignmentElement = [System.Text.Json.JsonElement]::new()
        $alignment = if ($header.TryGetProperty('alignment', [ref]$alignmentElement)) { $alignmentElement.GetString() } else { 'center' }
        if ($alignment -notin @('left', 'center', 'right')) { throw "readmeHeader.alignment must be left, center, or right; received '$alignment'." }
        $badgeStyle = $header.GetProperty('badgeStyle').GetString()
        $badgeColor = $header.GetProperty('badgeColor').GetString().TrimStart('#').ToLowerInvariant()
        $labelColor = $header.GetProperty('labelColor').GetString().TrimStart('#').ToLowerInvariant()
        $logoColor = $header.GetProperty('logoColor').GetString().TrimStart('#').ToLowerInvariant()
        $codecovToken = $header.GetProperty('codecovToken').GetString()
    } finally {
        $config.Dispose()
    }

    if (-not $description.StartsWith("$name is ", [System.StringComparison]::Ordinal)) {
        throw "repo_meta.json project.description must begin with '$name is '."
    }

    $tagLines = & git -C $repositoryPath tag --merged HEAD --list 'v[0-9]*' --sort=-version:refname
    if ($LASTEXITCODE -ne 0) { throw "Unable to read Git tags from '$repositoryPath'." }
    $latestTag = $tagLines | Where-Object { $_ -match '^v\d+\.\d+\.\d+$' } | Select-Object -First 1
    if ([string]::IsNullOrWhiteSpace($latestTag)) { throw 'No stable SemVer tag is reachable from HEAD.' }

    $encodedProjectPath = [Uri]::EscapeDataString($artifactPath)
    $encodedJsrPackage = $jsrPackage.Replace('@', '%40')
    $badgeQuery = "style=$badgeStyle&logo=gitlab&labelColor=%23$labelColor&color=%23$badgeColor&logoColor=%23$logoColor"
    $packageBadgeQuery = "style=$badgeStyle&logo=npm&labelColor=%23$labelColor&color=%23$badgeColor&logoColor=%23$logoColor"
    $jsrBadgeQuery = "style=$badgeStyle&logo=jsr&labelColor=%23$labelColor&color=%23$badgeColor&logoColor=%23$logoColor"
    $jsdelivrBadgeQuery = "style=$badgeStyle&logo=jsdelivr&labelColor=%23$labelColor&color=%23$badgeColor&logoColor=%23$logoColor"
    $descriptionSuffix = $description.Substring($name.Length)

    $generatedHeader = @"
<div align="$alignment">

![$name Banner]($bannerUrl)

[![license](https://img.shields.io/gitlab/license/${projectPath}?$badgeQuery)]($baseUri/$projectPath)
[![gitlab-pipeline](https://img.shields.io/gitlab/pipeline-status/${projectPath}?$badgeQuery)]($baseUri/$projectPath/-/pipelines)
[![codecov](https://codecov.io/gl/$projectPath/branch/$latestTag/graph/badge.svg?token=$codecovToken)](https://codecov.io/gl/$projectPath)
[![documentation](https://img.shields.io/badge/docs-online-${badgeColor}?style=$badgeStyle&logo=gitbook&logoColor=$logoColor)]($documentationUrl)
[![gitlab-issues](https://img.shields.io/gitlab/issues/open/${projectPath}?$badgeQuery)]($baseUri/$projectPath/-/work_items?sort=created_date&state=opened&first_page_size=20)

[![gitlab-release](https://img.shields.io/gitlab/v/release/${projectPath}?$badgeQuery)]($baseUri/$projectPath/-/releases/permalink/latest)
[![gitlab-tag](https://img.shields.io/gitlab/v/tag/${projectPath}?sort=semver&$badgeQuery)]($baseUri/$projectPath/-/tags)

[![npm-version](https://img.shields.io/npm/v/${npmPackage}?$packageBadgeQuery)](https://www.npmjs.com/package/$npmPackage)
[![npm-downloads](https://img.shields.io/npm/dw/${npmPackage}?$packageBadgeQuery)](https://www.npmjs.com/package/$npmPackage)

[![jsr-version](https://img.shields.io/jsr/v/${encodedJsrPackage}?$jsrBadgeQuery)](https://jsr.io/$encodedJsrPackage)
[![jsdelivr-hitsperweek](https://img.shields.io/jsdelivr/npm/hw/${npmPackage}?$jsdelivrBadgeQuery)](https://cdn.jsdelivr.net/package/npm/$npmPackage)

[![runtime-badge]($baseUri/api/v4/projects/$encodedProjectPath/jobs/artifacts/$latestTag/raw/runtime-badge-flat.svg?job=generate-runtime-badge)]($baseUri/api/v4/projects/$encodedProjectPath/jobs/artifacts/$defaultBranch/raw/runtime-badge-flat.svg?job=generate-runtime-badge)

> **$name**$descriptionSuffix

</div>
"@

    $original = [System.IO.File]::ReadAllText($readmePath)
    $lineEnding = if ($original.Contains("`r`n")) { "`r`n" } else { "`n" }
    $generatedHeader = $generatedHeader.Replace("`r`n", "`n").Replace("`n", $lineEnding)
    $pattern = '(?ms)\A<div align="(?:left|center|right)">\r?\n.*?\r?\n</div>'
    if (-not [regex]::IsMatch($original, $pattern)) { throw 'A leading aligned README header was not found.' }
    $content = [regex]::Replace($original, $pattern, [System.Text.RegularExpressions.MatchEvaluator]{ param($match) [void]$match; $generatedHeader.TrimEnd("`r", "`n") }, 1)

    if ($content -eq $original) {
        Write-Output "README header already matches configuration for $latestTag."
        return
    }
    if ($DryRun) {
        Write-Output "Would rebuild README header for $latestTag."
    } elseif ($PSCmdlet.ShouldProcess($readmePath, "Rebuild $alignment-aligned project header for $latestTag")) {
        [System.IO.File]::WriteAllText($readmePath, $content, [System.Text.UTF8Encoding]::new($false))
        Write-Output "Rebuilt README header for $latestTag."
    }
}
