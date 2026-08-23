# -------------------------------------------------------------
# FUNCTION BLOCK: New-MarkdownTOC
# .............................................................
function New-MarkdownTOC {
    <#
    .SYNOPSIS
        Generates a Table of Contents (TOC) for a Markdown file, with Auto-Update and ASCII Preview capabilities.

    .PARAMETER Path
        Path to the readme.md file.

    .PARAMETER AutoUpdate
        If set, locates a header named "Table of Contents" in the file and overwrites the content
        between it and the next header.

    .PARAMETER Preview
        Displays a visual ASCII tree of the TOC in the console.
        Acts as a "Dry Run" - prevents file updates or string output.

    .PARAMETER Collapsible
        If set, wraps the output in a <details> block.
    #>
    param (
        [Parameter(Mandatory)]
        [string]$Path,

        [int]$MinLevel = 2,

        [int]$MaxLevel = 6,

        [switch]$Collapsible,

        [switch]$AutoUpdate,

        [switch]$Preview
    )

    $fullPath = Resolve-Path $Path
    if (-not (Test-Path $fullPath)) { Write-Error "File not found: $Path"; return }

    $content = Get-Content -Path $fullPath -Raw

    # --- HEADER PARSING ---
    # Regex for standard Markdown (## Header) and HTML (<h2...>Header</h2>)
    $mdRegex   = '(?m)^(#+)\s+(.*)$'
    $htmlRegex = '(?is)<h([1-6])[^>]*>(.*?)</h\1>'

    $headers = @()

    # Capture Markdown Headers
    $mdMatches = [regex]::Matches($content, $mdRegex)
    foreach ($m in $mdMatches) {
        $headers += [PSCustomObject]@{
            Index = $m.Index
            Level = $m.Groups[1].Value.Length
            Text  = $m.Groups[2].Value.Trim()
        }
    }

    # Capture HTML Headers
    $htmlMatches = [regex]::Matches($content, $htmlRegex)
    foreach ($m in $htmlMatches) {
        $headers += [PSCustomObject]@{
            Index = $m.Index
            Level = [int]$m.Groups[1].Value
            Text  = $m.Groups[2].Value.Trim()
        }
    }

    # Sort headers by position
    $headers = $headers | Sort-Object Index

    $tocLines = @()
    $previewLines = @()

    foreach ($h in $headers) {
        # Skip headers outside range or the "Table of Contents" header itself
        if ($h.Level -lt $MinLevel -or $h.Level -gt $MaxLevel -or $h.Text -match "^Table of Contents$") { continue }

        # --- CLEANUP ---
        $cleanText = $h.Text -replace '<[^>]+>', '' -replace '\s+', ' '
        $cleanText = $cleanText.Trim()

        if ([string]::IsNullOrWhiteSpace($cleanText)) { continue }

        # --- SLUG GENERATION (For Markdown) ---
        $slug = $cleanText.ToLower() -replace '[^a-z0-9\s-]', '' -replace '\s+', '-'
        $indent = "  " * ($h.Level - $MinLevel)
        $tocLines += "$indent- [$cleanText](#$slug)"

        # --- PREVIEW GENERATION (For ASCII Art) ---
        if ($Preview) {
            # Calculate ASCII tree structure
            $asciiIndent = "   " * ($h.Level - $MinLevel)
            $marker = if ($h.Level -eq $MinLevel) { "o " } else { "|__ " }

            # Add colored components to a list for custom Write-Host logic later
            $previewLines += [PSCustomObject]@{
                Indent = $asciiIndent
                Marker = $marker
                Text   = $cleanText
                Level  = $h.Level
            }
        }
    }

    # --- PREVIEW MODE ---
    if ($Preview) {
        Write-Host "`n--- TOC PREVIEW (Dry Run) ---" -ForegroundColor Cyan
        foreach ($line in $previewLines) {
            Write-Host $line.Indent -NoNewline
            Write-Host $line.Marker -NoNewline -ForegroundColor DarkGray

            # Color code the text based on level for readability
            $color = switch ($line.Level) {
                2 { 'White' }
                3 { 'Yellow' }
                DEFAULT { 'Gray' }
            }
            Write-Host $line.Text -ForegroundColor $color
        }
        Write-Host "-----------------------------" -ForegroundColor Cyan
        Write-Host "File NOT updated. Remove -Preview to apply changes." -ForegroundColor DarkGray
        return # Stop execution here
    }

    # --- OUTPUT GENERATION ---
    $finalTOC = $tocLines -join "`n"

    if ($Collapsible) {
        $finalTOC = @"
<details>
<summary><strong>📚Table of Contents</strong></summary>

$finalTOC

</details>
"@
    }

    # --- AUTO UPDATE LOGIC ---
    if ($AutoUpdate) {
        $pattern = '(?ms)(^#+\s+Table of Contents\s*(\r?\n)+)(.*?)(?=^#+\s+|\Z)'

        if ($content -match $pattern) {
            # Create Backup
            Copy-Item $fullPath -Destination "$fullPath.bak" -Force

            # Perform Replacement
            $newContent = $content -replace $pattern, ('${1}' + "$finalTOC`n`n")

            Set-Content -Path $fullPath -Value $newContent -Encoding UTF8
            Write-Host "Updated $Path successfully." -ForegroundColor Green
        }
        else {
            Write-Warning "Could not find '## Table of Contents'. No changes made."
        }
    }
    else {
        return $finalTOC
    }
}