[CmdletBinding()]
param (
    [Parameter(Mandatory = $true)]
    [string]$ProjectId,
    [string]$PackageName = $env:CI_PROJECT_NAME,
    [string]$ProjectName = $env:CI_PROJECT_NAME,
    [string]$Namespace = $env:CI_PROJECT_NAMESPACE,
    [string]$ApiUrl = $(if ($env:CI_API_V4_URL) { $env:CI_API_V4_URL } else { 'https://gitlab.com/api/v4' }),
    [Parameter(Mandatory = $true)]
    [string]$ApiToken,
    [string]$OutputPath = 'docs/data/releases.json'
)

$ErrorActionPreference = 'Stop'
$ApiUrl = $ApiUrl.TrimEnd('/')
$projectPath = "$Namespace/$ProjectName"
$publicProjectUrl = "https://gitlab.com/$projectPath"
. "$PSScriptRoot/Request-GenericPackage.ps1"

function Invoke-GitLabPage {
    param([Parameter(Mandatory = $true)][string]$Path)

    $results = [System.Collections.Generic.List[object]]::new()
    $page = 1
    do {
        $separator = if ($Path.Contains('?')) { '&' } else { '?' }
        $uri = "$ApiUrl$Path${separator}per_page=100&page=$page"
        $pageResponse = Invoke-RestMethod -Uri $uri -Method Get -Headers @{ 'JOB-TOKEN' = $ApiToken }
        $pageResultCount = 0
        foreach ($pageResult in $pageResponse) {
            $results.Add($pageResult)
            $pageResultCount++
        }
        $page++
    } while ($pageResultCount -eq 100)

    foreach ($result in $results) {
        Write-Output $result
    }
}

function Get-AssetKind {
    param([string]$FileName)

    if ($FileName -like '*.tar.gz') { return 'tar.gz' }
    if ($FileName -like '*.zip') { return 'zip' }
    if ($FileName -like '*.map') { return 'source map' }
    if ($FileName -like '*.css') { return 'stylesheet' }
    if ($FileName -like '*.js') { return 'JavaScript' }
    return 'file'
}

function Get-OptionalPropertyValue {
    param(
        [AllowNull()]
        [object]$InputObject,
        [Parameter(Mandatory = $true)]
        [string]$Name
    )

    if ($null -eq $InputObject) { return $null }

    $property = $InputObject.PSObject.Properties[$Name]
    if ($null -eq $property) { return $null }

    return $property.Value
}

Write-Host "Fetching GitLab releases, tags, and generic packages for $projectPath..."
$releases = @(Invoke-GitLabPage -Path "/projects/$ProjectId/releases")
$tags = @(Invoke-GitLabPage -Path "/projects/$ProjectId/repository/tags")
$packages = @(Invoke-GitLabPage -Path "/projects/$ProjectId/packages?package_name=$PackageName&package_type=generic")

$versions = @{}
foreach ($tag in $tags) {
    $tagName = [string](Get-OptionalPropertyValue -InputObject $tag -Name 'name')
    $version = ($tagName -replace '^v', '') -replace '-release$', ''
    if ($versions.ContainsKey($version) -and $tagName -notmatch '-release$') { continue }
    $tagCommit = Get-OptionalPropertyValue -InputObject $tag -Name 'commit'
    $tagReleasedAt = Get-OptionalPropertyValue -InputObject $tagCommit -Name 'created_at'
    $versions[$version] = [pscustomobject][ordered]@{
        version = $version
        tag = $tagName
        released_at = $tagReleasedAt
        release_url = "$publicProjectUrl/-/releases/$tagName"
        assets = @()
    }
}

foreach ($release in $releases) {
    $tagName = [string](Get-OptionalPropertyValue -InputObject $release -Name 'tag_name')
    $version = ($tagName -replace '^v', '') -replace '-release$', ''
    $releaseDate = Get-OptionalPropertyValue -InputObject $release -Name 'released_at'
    if (-not $releaseDate) {
        $releaseDate = Get-OptionalPropertyValue -InputObject $release -Name 'created_at'
    }
    if (-not $versions.ContainsKey($version)) {
        $versions[$version] = [pscustomobject][ordered]@{
            version = $version
            tag = $tagName
            released_at = $releaseDate
            release_url = "$publicProjectUrl/-/releases/$tagName"
            assets = @()
        }
    }
    $versionRecord = $versions[$version]
    if ($releaseDate) { $versionRecord.released_at = $releaseDate }
    $releaseAssets = Get-OptionalPropertyValue -InputObject $release -Name 'assets'
    $releaseLinks = Get-OptionalPropertyValue -InputObject $releaseAssets -Name 'links'
    foreach ($link in @($releaseLinks)) {
        $versionRecord.assets += [ordered]@{
            name = $link.name
            kind = 'release asset'
            url = $link.url
            size = $null
            checksum = $null
        }
    }
}

foreach ($package in $packages) {
    $version = [string]$package.version
    $packageFiles = @(Request-GenericPackage -ProjectId $ProjectId -PackageName $PackageName -PackageVersion $version -NameSpace $Namespace -projectName $ProjectName -ApiUrl $ApiUrl -ApiKey $ApiToken -ci)
    if (-not $versions.ContainsKey($version)) {
        $versions[$version] = [pscustomobject][ordered]@{
            version = $version
            tag = "v$version"
            released_at = $package.created_at
            release_url = "$publicProjectUrl/-/releases/v$version"
            assets = @()
        }
    }
    $versionRecord = $versions[$version]
    foreach ($file in $packageFiles) {
        $versionRecord.assets += [ordered]@{
            name = $file.file_name
            kind = Get-AssetKind -FileName $file.file_name
            url = $file.download_url
            size = $file.size
            checksum = $file.file_sha256
        }
    }
}

$output = [ordered]@{
    generated_at = (Get-Date).ToUniversalTime().ToString('o')
    project = $projectPath
    versions = @($versions.Values | Sort-Object released_at -Descending | ForEach-Object {
        $_.assets = @($_.assets | Sort-Object name -Unique)
        $_
    })
}

$parent = Split-Path -Parent $OutputPath
if ($parent) { New-Item -ItemType Directory -Force -Path $parent | Out-Null }
$output | ConvertTo-Json -Depth 8 | Out-File -FilePath $OutputPath -Encoding utf8
Write-Host "Wrote $($output.versions.Count) release versions to $OutputPath"
