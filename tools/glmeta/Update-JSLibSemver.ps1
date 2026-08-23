# -------------------------------------------------------------
# FUNCTION BLOCK: Update-JSLibSemver
# .............................................................
function Update-JSLibSemver {
    <#
    .SYNOPSIS
        Updates the version string in package.json and jsr.jsonc using Regex.
    .ALIAS
        jssmv
    .EXAMPLE
        jssmv -Increment Minor
    .DEPENDANCIES
        get-GitAutoVersion
    #>
    [CmdletBinding()]
    [Alias("jssmv")]
    param(
        [Parameter(Position=0)]
        [ValidateSet("Patch", "Minor", "Major")]
        [string]$Increment = "Patch"
    )

    process {
        $logname = "$(csole -s 'JavaScript Library Version Updater' -c black -bg cyan -format underline,bold)"
        $files = @("package.json", "jsr.jsonc")
        $newVersion = (get-GitAutoVersion).version
        $regexPattern = '"version":\s*"[^"]+"'
        $replacement  = '"version": "{0}"' -f $newVersion

        # 4. Update Files via Regex
        foreach ($file in $files) {
            if (Test-Path $file) {
                $fileContent = Get-Content -Path $file -Raw

                # Perform the replacement
                $newContent = $fileContent -replace $regexPattern, $replacement

                # Save file remove newlines at the end and write
                $newContent | Set-Content -Path $file -Encoding UTF8 -NoNewline
                [console]::write("$logname > Updated $file to $newVersion`n")
            } else {
                Write-Warning "Skipped $file (Not found)`n"
            }
        }
    }
}