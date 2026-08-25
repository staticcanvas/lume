<#
.SYNOPSIS
    Bootstraps and runs the repository-local glmeta checkout.
.DESCRIPTION
    Clones glmeta into the consuming repository when it is absent, validates
    the checkout and runner, then forwards every supplied argument to
    glmeta/run.ps1 with the consuming repository root explicitly selected.
.EXAMPLE
    ./glm.ps1 menu
.EXAMPLE
    ./glm.ps1 prep-release -DryRun
.NOTES
    Set GLMETA_REPOSITORY_URL to override the default clone source.
#>
Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

$repositoryRoot = [System.IO.Path]::GetFullPath($PSScriptRoot)
$glmetaRoot = [System.IO.Path]::Combine($repositoryRoot, 'glmeta')
$runnerPath = [System.IO.Path]::Combine($glmetaRoot, 'run.ps1')
$repositoryUrl = [System.Environment]::GetEnvironmentVariable('GLMETA_REPOSITORY_URL')
if ([string]::IsNullOrWhiteSpace($repositoryUrl)) {
    $repositoryUrl = 'https://gitlab.com/staticcanvas/glmeta.git'
}

if (-not [System.IO.Directory]::Exists($glmetaRoot)) {
    if (-not (Get-Command git -ErrorAction SilentlyContinue)) { throw 'Git is required to install glmeta.' }
    [Console]::WriteLine("Installing glmeta from $repositoryUrl")
    $cloneOutput = @(& git clone --depth 1 -- $repositoryUrl $glmetaRoot 2>&1)
    if ($LASTEXITCODE -ne 0) {
        throw "Unable to clone glmeta from '$repositoryUrl'. $($cloneOutput -join ' ')"
    }
}

$gitDirectory = [System.IO.Path]::Combine($glmetaRoot, '.git')
if (-not [System.IO.Directory]::Exists($gitDirectory)) {
    throw "The glmeta directory exists but is not a Git checkout: $glmetaRoot"
}
if (-not [System.IO.File]::Exists($runnerPath)) {
    throw "The glmeta checkout does not contain run.ps1: $runnerPath"
}

& $runnerPath -RepositoryRoot $repositoryRoot @args
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
