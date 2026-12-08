Add-Type -AssemblyName System.Drawing

function Create-SquareIcon($srcPath, $destPath, $size) {
    $src = [System.Drawing.Image]::FromFile($srcPath)
    $bmp = New-Object System.Drawing.Bitmap($size, $size)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
    
    # Fill background with clean warm white
    $brush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(248, 249, 250))
    $g.FillRectangle($brush, 0, 0, $size, $size)
    $brush.Dispose()
    
    # Crop / fit center square from source
    $minDim = [Math]::Min($src.Width, $src.Height)
    $srcX = [int](($src.Width - $minDim) / 2)
    $srcY = [int](($src.Height - $minDim) / 2)
    
    # Inset slightly for nice padding
    $pad = [int]($size * 0.05)
    $destDim = $size - (2 * $pad)
    
    $destRect = New-Object System.Drawing.Rectangle($pad, $pad, $destDim, $destDim)
    $srcRect = New-Object System.Drawing.Rectangle($srcX, $srcY, $minDim, $minDim)
    
    $g.DrawImage($src, $destRect, $srcRect, [System.Drawing.GraphicsUnit]::Pixel)
    
    $g.Dispose()
    $src.Dispose()
    
    $bmp.Save($destPath, [System.Drawing.Imaging.ImageFormat]::Png)
    $bmp.Dispose()
    Write-Output "Created $destPath ($size x $size)"
}

Create-SquareIcon "assets\menu-stone.jpg" "assets\icon-192.png" 192
Create-SquareIcon "assets\menu-stone.jpg" "assets\icon-512.png" 512
Create-SquareIcon "assets\menu-stone.jpg" "assets\apple-touch-icon.png" 180
