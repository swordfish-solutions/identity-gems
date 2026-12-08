Add-Type -AssemblyName System.IO.Compression.FileSystem

$inputDir = Join-Path $PSScriptRoot '..\Input'

# 1. Read Excel
$zip = [System.IO.Compression.ZipFile]::OpenRead((Join-Path $inputDir 'List of statements and gems.xlsx'))
$entrySS = $zip.GetEntry('xl/sharedStrings.xml')
$readerSS = New-Object System.IO.StreamReader($entrySS.Open(), [System.Text.Encoding]::UTF8)
$xmlSS = [xml]$readerSS.ReadToEnd()
$readerSS.Dispose()

$entryS1 = $zip.GetEntry('xl/worksheets/sheet1.xml')
$readerS1 = New-Object System.IO.StreamReader($entryS1.Open(), [System.Text.Encoding]::UTF8)
$xmlS1 = [xml]$readerS1.ReadToEnd()
$readerS1.Dispose()
$zip.Dispose()

$strings = @()
foreach ($si in $xmlSS.sst.si) {
    if ($si.t) { $strings += $si.t }
    elseif ($si.r) {
        $t = ($si.r | ForEach-Object { $_.t }) -join ''
        $strings += $t
    } else { $strings += '' }
}

$rows = $xmlS1.worksheet.sheetData.row
$excelItems = @{}
for ($i = 1; $i -lt $rows.Count; $i++) {
    $r = $rows[$i]
    $vals = @()
    foreach ($c in $r.c) {
        if ($c.t -eq 's') {
            $idx = [int]$c.v
            $vals += $strings[$idx]
        } else {
            $vals += $c.v
        }
    }
    $num = [int]$vals[0]
    $excelItems[$num] = @{
        Statement = $vals[1].Trim()
        Stone = $vals[2].Trim()
    }
}

# Image matching map for 1..73
# All 71 gemstone image files
$imgFiles = Get-ChildItem -Path (Join-Path $inputDir 'Identity Gem images\*.*') | Where-Object { $_.Name -notlike "0 *" }

function Get-GemImage($num, $statement, $stone) {
    # Exact overrides where names differ or duplicate stones
    switch ($num) {
        5  { return "Forgiven to Forgive - Fluorite .png" }
        60 { return "Forgiven to Forgive - Fluorite .png" }
        30 { return "Peacemaker - Moldavite.png" }
        56 { return "Peacemaker - Moldavite.png" }
        38 { return "Ambassador _ Witness - Copper Badge.png" }
        40 { return "Citizen of Heaven - Streets of Gold.png" }
        48 { return "Tested - Silver & Gold.png" }
        62 { return "Obeying _ Submitted - Gold Earring.png" }
        72 { return "Bride - Gold Band.png" }
        32 { return "Precious - Padparadscha.png" }
        45 { return "Faith Filled - Gold Bar.png" }
        64 { return "Yearning for God - Blue Spinel .jpg" }
        50 { return "Strong - Spinel .png" }
        35 { return "Holy Spirit Filled - Blue Opal.png" }
        4  { return "Redeemed _Bought - Red Jade.png" }
        17 { return "New Creation - Green Obsidian .png" }
        22 { return "Child of God _ Heir - Morganite.png" }
        24 { return "Vessel of God_s Goodness - Garnet.png" }
        25 { return "Vessel of Mercy - Rhodalite Garnet .png" }
        34 { return "Purposed - Opal.png" }
        36 { return "Temple - Tanzanite.png" }
        37 { return "Priest - Peridot .png" }
        39 { return "Fragrant Aroma - Mother of Pearl .png" }
        41 { return "Made Rich - Silver Coin .png" }
        43 { return "Trusting - Tourmaline.png" }
        44 { return "Hidden - Hiddenite.png" }
        46 { return "Imitator of Christ - Cubic Zirconia.jpeg" }
        47 { return "Exile - Moonstone.png" }
        61 { return "Repentant - Agate.png" }
        67 { return "Worshipper - Imperial Topaz.png" }
        73 { return "Resurrected Tsavorite Garnet.jpeg" }
        16 { return "Made Alive Green Topaz.jpeg" }
        8  { return "Made Righteous - London Blue Topaz.jpeg" }
        14 { return "Made Holy - Champagne Diamond.png" }
        26 { return "Given Peace - Olive Quartz .png" }
        27 { return "Given Rest - Sky blue topaz.jpeg" }
        12 { return "Delivered - Quartz Crystal.png" }
        18 { return "Dead to Sin - Smoky Quartz.jpg" }
    }

    # Default fallback: match by stone name
    $stoneClean = ($stone -replace "[^a-zA-Z]", "").ToLower()
    foreach ($img in $imgFiles) {
        $baseClean = ($img.BaseName -replace "[^a-zA-Z]", "").ToLower()
        if ($baseClean -like "*$stoneClean*") {
            return $img.Name
        }
    }

    # Fallback match by statement
    $stmtClean = ($statement -replace "[^a-zA-Z]", "").ToLower()
    foreach ($img in $imgFiles) {
        $baseClean = ($img.BaseName -replace "[^a-zA-Z]", "").ToLower()
        if ($baseClean -like "*$stmtClean*") {
            return $img.Name
        }
    }

    return "0 Main menu stone.jpg"
}

$bibleRegex = '^(?:[1-3]\s+)?(?:Genesis|Exodus|Leviticus|Numbers|Deuteronomy|Joshua|Judges|Ruth|Samuel|Kings|Chronicles|Ezra|Nehemiah|Esther|Job|Psalms?|Proverbs|Ecclesiastes|Song\s+of\s+(?:Solomon|Songs)|Isaiah|Jeremiah|Lamentations|Ezekiel|Daniel|Hosea|Joel|Amos|Obadiah|Jonah|Micah|Nahum|Habakkuk|Zephaniah|Haggai|Zechariah|Malachi|Matthew|Mark|Luke|John|Acts|Romans|Corinthians|Galatians|Ephesians|Philippians|Colossians|Thessalonians|Timothy|Titus|Philemon|Hebrews|James|Peter|Jude|Revelation)\b'

$docFiles = Get-ChildItem -Path (Join-Path $inputDir 'Identity Gem documents\*.docx') | Sort-Object { [int]($_.Name -split '\.')[0] }

$allGems = @()

foreach ($doc in $docFiles) {
    $num = [int]($doc.Name -split '\.')[0]
    $excelInfo = $excelItems[$num]
    $statement = $excelInfo.Statement
    $stone = $excelInfo.Stone
    $imgFile = Get-GemImage $num $statement $stone

    $zip = [System.IO.Compression.ZipFile]::OpenRead($doc.FullName)
    $entry = $zip.GetEntry('word/document.xml')
    $reader = New-Object System.IO.StreamReader($entry.Open(), [System.Text.Encoding]::UTF8)
    $xml = [xml]$reader.ReadToEnd()
    $reader.Dispose()
    $zip.Dispose()

    $ns = New-Object System.Xml.XmlNamespaceManager($xml.NameTable)
    $ns.AddNamespace('w', 'http://schemas.openxmlformats.org/wordprocessingml/2006/main')
    $paragraphs = $xml.SelectNodes('//w:p', $ns)

    $lines = @()
    foreach ($p in $paragraphs) {
        $text = ($p.SelectNodes('.//w:t', $ns) | ForEach-Object { $_.InnerText }) -join ''
        $text = $text.Replace([string][char]0x00A0, ' ').Replace([string][char]0xFFFD, '').Trim()
        if ($text) {
            $lines += $text
        }
    }

    $docStatement = if ($lines.Count -gt 0) { $lines[0] } else { $statement }
    $docStone = if ($lines.Count -gt 1) { $lines[1] } else { $stone }

    # Clean docStatement: remove leading "I am " for clean display, or keep declaration format
    $declaration = $docStatement
    if (-not ($declaration -match '^(?:I am|I Am)\b')) {
        $declaration = "I am " + $declaration
    }

    $verses = @()
    $currentRef = ""
    $currentText = @()

    for ($i = 2; $i -lt $lines.Count; $i++) {
        $line = $lines[$i]
        if ($line -match $bibleRegex) {
            if ($currentRef) {
                $verses += @{
                    reference = $currentRef
                    text = ($currentText -join "`n`n")
                }
                $currentText = @()
            }
            $currentRef = $line
        } else {
            $currentText += $line
        }
    }
    if ($currentRef) {
        $verses += @{
            reference = $currentRef
            text = ($currentText -join "`n`n")
        }
    }

    $gemObj = [ordered]@{
        id = $num
        number = $num
        statement = $statement
        declaration = $declaration
        stone = $stone
        image = $imgFile
        verseCount = $verses.Count
        verses = $verses
    }

    $allGems += $gemObj
}

Write-Output "Successfully compiled $($allGems.Count) gemstones."
$json = $allGems | ConvertTo-Json -Depth 5
$utf8NoBom = New-Object System.Text.UTF8Encoding($false)
[System.IO.File]::WriteAllText("$PSScriptRoot\gems_data.json", $json, $utf8NoBom)

# Also write as javascript for direct script tag loading (zero-CORS offline safety for file:// URLs!)
$jsContent = "const GEMS_DATA = " + $json + ";`nif (typeof window !== 'undefined') { window.GEMS_DATA = GEMS_DATA; }`nif (typeof globalThis !== 'undefined') { globalThis.GEMS_DATA = GEMS_DATA; }`nif (typeof module !== 'undefined' && module.exports) { module.exports = GEMS_DATA; }"
[System.IO.File]::WriteAllText("$PSScriptRoot\gems_data.js", $jsContent, $utf8NoBom)
Write-Output "Written gems_data.json and gems_data.js successfully."
