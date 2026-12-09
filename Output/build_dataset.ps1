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
    $stmt = $vals[1].Trim()
    # Fix known statement quirks for clean "I am" + Concept Name display
    if ($stmt -eq 'Resiliant') { $stmt = 'Resilient' }
    if ($stmt -match '^I am\s+(.+)$') { $stmt = $Matches[1].Trim() }
    $stoneVal = $vals[2].Trim()
    if ($num -eq 30) { $stoneVal = 'Grandidierite' }
    $excelItems[$num] = @{
        Statement = $stmt
        Stone = $stoneVal
    }
}

# Image matching map for 1..73
$imgFiles = Get-ChildItem -Path (Join-Path $inputDir 'Identity Gem images\*.*') | Where-Object { $_.Name -notlike "0 *" }

function Get-GemImage($num, $statement, $stone) {
    switch ($num) {
        5  { return "Forgiven to Forgive - Fluorite .png" }
        60 { return "Forgiven to Forgive - Fluorite .png" }
        30 { return "Known & Seen by God - Grandidierite.jpg" }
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

    $stoneClean = ($stone -replace "[^a-zA-Z]", "").ToLower()
    foreach ($img in $imgFiles) {
        $baseClean = ($img.BaseName -replace "[^a-zA-Z]", "").ToLower()
        if ($baseClean -like "*$stoneClean*") {
            return $img.Name
        }
    }

    $stmtClean = ($statement -replace "[^a-zA-Z]", "").ToLower()
    foreach ($img in $imgFiles) {
        $baseClean = ($img.BaseName -replace "[^a-zA-Z]", "").ToLower()
        if ($baseClean -like "*$stmtClean*") {
            return $img.Name
        }
    }

    return "0 Main menu stone.jpg"
}

function Normalize-BookRef($refStr) {
    $r = $refStr.Trim()
    # Normalize Roman numeral book prefixes
    $r = $r -replace '^III\s+', '3 '
    $r = $r -replace '^II\s+', '2 '
    $r = $r -replace '^I\s+(?=Samuel|Kings|Chronicles|Corinthians|Thessalonians|Timothy|Peter|John)', '1 '
    # Normalize common typos / abbreviations in source docs
    $r = $r -replace '^Jeremiah(\d)', 'Jeremiah $1'
    $r = $r -replace '^Ephesian\b', 'Ephesians'
    $r = $r -replace '^Ezekial\b', 'Ezekiel'
    $r = $r -replace '^Habakuk\b', 'Habakkuk'
    $r = $r -replace '^Revelations\b', 'Revelation'
    $r = $r -replace '^Matt\b(?!hew)', 'Matthew'
    $r = $r -replace '^Psalms\b', 'Psalm'
    # Clean extra spaces around colon/dash
    $r = $r -replace ':\s+', ':'
    $r = $r -replace '\s{2,}', ' '
    return $r.Trim()
}

function Clean-ScriptureText($t) {
    if (-not $t) { return "" }
    # Remove ESV copy-paste footnote markers like [a], [c], [d], [e]
    $t = $t -replace '\[[a-z]\]', ''
    # Collapse excessive spaces inside a line (keep newlines)
    $t = ($t -split "`n" | ForEach-Object { ($_ -replace '[ \t]{2,}', ' ').Trim() }) -join "`n"
    return $t.Trim()
}

# Comprehensive Bible reference regex (requires chapter number!)
$bookPattern = '(?:(?:[1-3]|I{1,3})\s+)?(?:Genesis|Exodus|Leviticus|Numbers|Deuteronomy|Joshua|Judges|Ruth|Samuel|Kings|Chronicles|Ezra|Nehemiah|Esther|Job|Psalms?|Proverbs?|Ecclesiastes|Song\s+of\s+(?:Solomon|Songs)|Isaiah|Jeremiah|Lamentations|Ezekiel|Ezekial|Daniel|Hosea|Joel|Amos|Obadiah|Jonah|Micah|Nahum|Habak+uk|Zephaniah|Haggai|Zechariah|Malachi|Matthew|Matt|Mark|Luke|John|Acts|Romans|Corinthians|Galatians|Ephesians?|Philippians|Colossians|Thessalonians|Timothy|Titus|Philemon|Hebrews|James|Peter|Jude|Revelations?)'

# Match Book + Chapter (+ optional :verses, multi-chapter ranges, verse letter a/b, parenthetical cross-ref)
$refRegex = "^(?<ref>$bookPattern\s*\d+(?:\s*:\s*\d+[ab]?(?:\s*[-–—]\s*\d+(?:\s*:\s*\d+)?[ab]?)?(?:\s*,\s*\d+(?:\s*[-–—]\s*\d+)?)*)?(?:\s*[-–—]\s*\d+\s*:\s*\d+(?:\s*[-–—]\s*\d+)?)?(?:\s*\([^)]+\))?)(?<rest>.*)$"

# Known section headers inside documents (so they don't get glued to end of previous verse)
$sectionHeaders = @{
    'Belt of Truth' = 'Belt of Truth'
    'Breastplate of Righteousness' = 'Breastplate of Righteousness'
    'Shoes of the Gospel of Peace' = 'Shoes of the Gospel of Peace'
    'Sheild of Faith' = 'Shield of Faith'
    'Shield of Faith' = 'Shield of Faith'
    'Helmet of Salvation' = 'Helmet of Salvation'
    'Sword of the Spirit' = 'Sword of the Spirit'
    'HEBREWS verses about Jesus being our High Priest…' = 'Hebrews Verses About Jesus Being Our High Priest'
    'HEBREWS verses about Jesus being our High Priest...' = 'Hebrews Verses About Jesus Being Our High Priest'
}

# Known short descriptive passage titles that appear on the same line as a reference (text follows on next line)
function Is-ShortPassageTitle($rest, $hasNextVerseLine) {
    if (-not $hasNextVerseLine) { return $false }
    if ($rest.Length -gt 65) { return $false }
    # If it ends with ? or ! or contains quotes or verse numbers or semicolons, it's verse text
    if ($rest -match '[?!;“”"‘’]' -or $rest -match '\b\d+\b') {
        # Exception: John 17:13 in "The Hight Priestly Prayer - John 17:13"
        if ($rest -match 'Priestly Prayer') { return $true }
        return $false
    }
    # If it starts with typical scripture sentence starters & is a full clause, treat as verse text
    if ($rest -match '^(?:For|And|But|Now|Then|When|Therefore|Since|Every|This|Behold|Blessed|Finally|Submit|Indeed|Truly|Though|Because|If|As|In|By|Do|Let|So|O|He|She|They|We|You|I)\s') {
        return $false
    }
    return $true
}

$docFiles = Get-ChildItem -Path (Join-Path $inputDir 'Identity Gem documents\*.docx') | Sort-Object { [int]($_.Name -split '\.')[0] }

$allGems = @()

foreach ($doc in $docFiles) {
    $num = [int]($doc.Name -split '\.')[0]
    $excelInfo = $excelItems[$num]
    $statement = $excelInfo.Statement
    $stone = $excelInfo.Stone
    $imgFile = Get-GemImage $num $statement $stone
    $ext = [System.IO.Path]::GetExtension($imgFile)
    $imagePath = "assets/gems/gem-$num$ext"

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
        $sb = New-Object System.Text.StringBuilder
        foreach ($node in $p.SelectNodes('.//w:t | .//w:br | .//w:tab', $ns)) {
            if ($node.LocalName -eq 'br') { [void]$sb.Append("`n") }
            elseif ($node.LocalName -eq 'tab') { [void]$sb.Append(" ") }
            else { [void]$sb.Append($node.InnerText) }
        }
        $raw = $sb.ToString().Replace([string][char]0x00A0, ' ').Replace([string][char]0xFFFD, '')
        if ($raw -match '(.+\.)(1 Corinthians 6:14)$') {
            $raw = $Matches[1] + "`n" + $Matches[2]
        }
        foreach ($part in ($raw -split "`n")) {
            $t = $part.Trim()
            if ($t) { $lines += $t }
        }
    }

    $docStatement = if ($lines.Count -gt 0) { $lines[0] } else { $statement }
    $declaration = $docStatement.Trim()
    # Fix known declaration quirks
    if ($num -eq 54) { $declaration = "I am Bearing Fruit / Blooming / Growing" }
    elseif ($num -eq 62) { $declaration = "I am Obeying / Submitting" }
    elseif (-not ($declaration -match '^(?:I am|I Am)\b')) {
        $declaration = "I am " + $declaration
    }

    $verses = @()
    $currentRef = ""
    $currentSection = ""
    $pendingSection = ""
    $currentText = @()

    for ($i = 2; $i -lt $lines.Count; $i++) {
        $line = $lines[$i]

        # Check known section header lines
        if ($sectionHeaders.ContainsKey($line)) {
            $pendingSection = $sectionHeaders[$line]
            continue
        }

        # Special case: Doc 48 "JOB… all of it."
        if ($line -match '^JOB[….]+') {
            if ($currentRef) {
                $vObj = [ordered]@{
                    reference = $currentRef
                    text = (Clean-ScriptureText ($currentText -join "`n"))
                }
                if ($currentSection) { $vObj['section'] = $currentSection }
                $verses += $vObj
                $currentText = @()
                $currentSection = ""
            }
            $currentRef = "Job"
            $currentText = @("All of it — read the Book of Job.")
            if ($pendingSection) { $currentSection = $pendingSection; $pendingSection = "" }
            continue
        }

        if ($line -match $refRegex) {
            # Save previous verse
            if ($currentRef) {
                $vObj = [ordered]@{
                    reference = $currentRef
                    text = (Clean-ScriptureText ($currentText -join "`n"))
                }
                if ($currentSection) { $vObj['section'] = $currentSection }
                $verses += $vObj
                $currentText = @()
                $currentSection = ""
            }

            $rawRef = Normalize-BookRef $Matches['ref']
            $rest = $Matches['rest'].Trim()

            # Check if next line is non-reference text (i.e. verse body)
            $hasNextVerseLine = ($i + 1 -lt $lines.Count) -and (-not ($lines[$i+1] -match $refRegex)) -and (-not $sectionHeaders.ContainsKey($lines[$i+1])) -and (-not ($lines[$i+1] -match '^JOB[….]+'))

            if ($rest) {
                # Special cleanup for John 17:13 title in Doc 71
                if ($rest -match 'Hight? Priestly Prayer\s*-\s*John 17:13') {
                    $currentRef = "John 17:13 — The High Priestly Prayer"
                } elseif (Is-ShortPassageTitle $rest $hasNextVerseLine) {
                    $currentRef = "$rawRef — $rest"
                } else {
                    # Inline verse text on the SAME line as reference!
                    $currentRef = $rawRef
                    $currentText += $rest
                }
            } else {
                $currentRef = $rawRef
            }

            if ($pendingSection) {
                $currentSection = $pendingSection
                $pendingSection = ""
            }
        } else {
            if ($currentRef) {
                $currentText += $line
            }
        }
    }

    if ($currentRef) {
        $vObj = [ordered]@{
            reference = $currentRef
            text = (Clean-ScriptureText ($currentText -join "`n"))
        }
        if ($currentSection) { $vObj['section'] = $currentSection }
        $verses += $vObj
    }

    $gemObj = [ordered]@{
        id = $num
        number = $num
        statement = $statement
        declaration = $declaration
        stone = $stone
        image = $imgFile
        imagePath = $imagePath
        verseCount = $verses.Count
        verses = $verses
    }

    $allGems += $gemObj
}

Write-Output "Successfully compiled $($allGems.Count) gemstones."
$json = $allGems | ConvertTo-Json -Depth 5
$utf8NoBom = New-Object System.Text.UTF8Encoding($false)
[System.IO.File]::WriteAllText("$PSScriptRoot\gems_data.json", $json, $utf8NoBom)

$jsContent = "const GEMS_DATA = " + $json + ";`nif (typeof window !== 'undefined') { window.GEMS_DATA = GEMS_DATA; }`nif (typeof globalThis !== 'undefined') { globalThis.GEMS_DATA = GEMS_DATA; }`nif (typeof module !== 'undefined' && module.exports) { module.exports = GEMS_DATA; }`n"
[System.IO.File]::WriteAllText("$PSScriptRoot\gems_data.js", $jsContent, $utf8NoBom)
Write-Output "Written gems_data.json and gems_data.js successfully."
