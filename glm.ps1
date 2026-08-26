<#
.SYNOPSIS
    Compatibility launcher for Rivet.
.DESCRIPTION
    Forwards all arguments to rivet.ps1. New automation should invoke
    rivet.ps1 directly.
#>
Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

$launcherPath = [System.IO.Path]::Combine($PSScriptRoot, 'rivet.ps1')
if (-not [System.IO.File]::Exists($launcherPath)) { throw "Rivet launcher not found: $launcherPath" }
[Console]::Error.WriteLine('glm.ps1 is deprecated; use ./rivet.ps1.')
& $launcherPath @args
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
