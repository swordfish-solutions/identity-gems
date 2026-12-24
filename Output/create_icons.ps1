Add-Type -AssemblyName System.Drawing

$scriptDir = $PSScriptRoot
$srcFile = Join-Path $scriptDir "assets\menu-stone.jpg"

# Load source stone and clean near-white JPEG background noise to pure white (or transparent)
function Get-CleanedStoneBitmap([string]$path, [bool]$transparentBg) {
    $orig = New-Object System.Drawing.Bitmap($path)
    $clean = New-Object System.Drawing.Bitmap($orig.Width, $orig.Height, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    for ($y = 0; $y -lt $orig.Height; $y++) {
        for ($x = 0; $x -lt $orig.Width; $x++) {
            $p = $orig.GetPixel($x, $y)
            # Background pixels are neutral near-white (R,G,B >= 240 and very low chroma difference)
            $maxC = [Math]::Max($p.R, [Math]::Max($p.G, $p.B))
            $minC = [Math]::Min($p.R, [Math]::Min($p.G, $p.B))
            $chroma = $maxC - $minC
            if ($minC -ge 240 -and $chroma -le 10) {
                if ($transparentBg) {
                    $clean.SetPixel($x, $y, [System.Drawing.Color]::FromArgb(0, 255, 255, 255))
                } else {
                    $clean.SetPixel($x, $y, [System.Drawing.Color]::FromArgb(255, 255, 255, 255))
                }
            } else {
                $clean.SetPixel($x, $y, $p)
            }
        }
    }
    $orig.Dispose()
    return $clean
}

function New-FittedIcon(
    [System.Drawing.Bitmap]$stoneBmp,
    [string]$destPath,
    [int]$size,
    [double]$heightRatio,
    [bool]$transparentBg,
    [double]$opticalYOffsetRatio = 0.01
) {
    $bmp = New-Object System.Drawing.Bitmap($size, $size, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
    $g.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality

    if ($transparentBg) {
        $g.Clear([System.Drawing.Color]::Transparent)
    } else {
        $g.Clear([System.Drawing.Color]::White)
    }

    # Fit ENTIRE teardrop proportionally by height (never crop top or bottom!)
    $aspect = $stoneBmp.Width / [double]$stoneBmp.Height
    $destH = [int][Math]::Round($size * $heightRatio)
    $destW = [int][Math]::Round($destH * $aspect)

    $destX = [int][Math]::Round(($size - $destW) / 2.0)
    # Tiny optical downward shift (+1%) balances the pointy top vs rounded bottom of a teardrop
    $destY = [int][Math]::Round((($size - $destH) / 2.0) + ($size * $opticalYOffsetRatio))

    $destRect = New-Object System.Drawing.Rectangle($destX, $destY, $destW, $destH)
    $srcRect = New-Object System.Drawing.Rectangle(0, 0, $stoneBmp.Width, $stoneBmp.Height)

    $g.DrawImage($stoneBmp, $destRect, $srcRect, [System.Drawing.GraphicsUnit]::Pixel)
    $g.Dispose()

    $bmp.Save($destPath, [System.Drawing.Imaging.ImageFormat]::Png)
    $bmp.Dispose()
    Write-Output "Created $destPath (${size}x${size}, stone=${destW}x${destH}, ratio=$heightRatio)"
}

$whiteStone = Get-CleanedStoneBitmap -path $srcFile -transparentBg $false
$transStone = Get-CleanedStoneBitmap -path $srcFile -transparentBg $true

# 1. Standard ("purpose": "any") & iOS icons: 76% height -> full teardrop clearly visible with balanced padding
New-FittedIcon -stoneBmp $whiteStone -destPath (Join-Path $scriptDir "assets\icon-192.png") -size 192 -heightRatio 0.76 -transparentBg $false
New-FittedIcon -stoneBmp $whiteStone -destPath (Join-Path $scriptDir "assets\icon-512.png") -size 512 -heightRatio 0.76 -transparentBg $false
New-FittedIcon -stoneBmp $whiteStone -destPath (Join-Path $scriptDir "assets\apple-touch-icon.png") -size 180 -heightRatio 0.76 -transparentBg $false

# 2. Android Adaptive / Maskable ("purpose": "maskable") icons: 56% height -> fits comfortably inside Android's 66.7% (72dp/108dp) adaptive mask & circle safe zone without ever clipping
New-FittedIcon -stoneBmp $whiteStone -destPath (Join-Path $scriptDir "assets\icon-maskable-192.png") -size 192 -heightRatio 0.56 -transparentBg $false
New-FittedIcon -stoneBmp $whiteStone -destPath (Join-Path $scriptDir "assets\icon-maskable-512.png") -size 512 -heightRatio 0.56 -transparentBg $false

# 3. Browser tab favicon (32x32, transparent background)
New-FittedIcon -stoneBmp $transStone -destPath (Join-Path $scriptDir "assets\favicon-32.png") -size 32 -heightRatio 0.88 -transparentBg $true -opticalYOffsetRatio 0.0

$whiteStone.Dispose()
$transStone.Dispose()
