<#
.SYNOPSIS
    Kompres gambar di folder Obsidian menjadi WebP berukuran sangat kecil
    dan otomatis memperbarui tautan gambar di file Markdown (.md).

.EXAMPLE
    .\kompres-gambar.ps1
    Menjalankan dengan pengaturan default (folder: Image, quality: 40, max width: 960).

.EXAMPLE
    .\kompres-gambar.ps1 -Folder "Image" -Quality 35 -MaxWidth 854 -KeepOriginal
    Kompres dengan kualitas 35, lebar maks 854px, dan simpan file asli.

.EXAMPLE
    .\kompres-gambar.ps1 -DryRun
    Simulasi tanpa mengubah atau menghapus file apa pun.
#>
[CmdletBinding()]
param(
    [string]$Folder = "",
    [ValidateRange(1, 100)]
    [int]$Quality = 40,
    [ValidateRange(100, 10000)]
    [int]$MaxWidth = 960,
    [switch]$KeepOriginal,
    [switch]$SkipMarkdownUpdate,
    [switch]$Overwrite,
    [switch]$DryRun,
    [switch]$Interactive
)

$ErrorActionPreference = "Stop"

# Folder root vault = lokasi script ini berada
$VaultRoot = $PSScriptRoot
if ([string]::IsNullOrWhiteSpace($VaultRoot)) {
    $VaultRoot = (Get-Location).Path
}

# Mode interaktif jika dijalankan dari file .bat atau dengan -Interactive
if ($Interactive) {
    Write-Host "==============================================" -ForegroundColor Cyan
    Write-Host "   KOMPRESOR GAMBAR -> WEBP (OBSIDIAN VAULT)  " -ForegroundColor Cyan
    Write-Host "==============================================" -ForegroundColor Cyan
    Write-Host ""

    $inFolder = Read-Host "Folder gambar [default: Image]"
    if ([string]::IsNullOrWhiteSpace($inFolder)) { $Folder = "Image" } else { $Folder = $inFolder.Trim('"').Trim() }

    $inQuality = Read-Host "Kualitas WebP 1-100 (makin kecil makin ringan) [default: $Quality]"
    if (-not [string]::IsNullOrWhiteSpace($inQuality)) {
        $parsedQ = 0
        if ([int]::TryParse($inQuality, [ref]$parsedQ) -and $parsedQ -ge 1 -and $parsedQ -le 100) {
            $Quality = $parsedQ
        } else {
            Write-Host "Input tidak valid, pakai default: $Quality" -ForegroundColor Yellow
        }
    }

    $inWidth = Read-Host "Lebar maksimal dalam pixel [default: $MaxWidth]"
    if (-not [string]::IsNullOrWhiteSpace($inWidth)) {
        $parsedW = 0
        if ([int]::TryParse($inWidth, [ref]$parsedW) -and $parsedW -ge 100 -and $parsedW -le 10000) {
            $MaxWidth = $parsedW
        } else {
            Write-Host "Input tidak valid, pakai default: $MaxWidth" -ForegroundColor Yellow
        }
    }

    $inKeep = Read-Host "Simpan file asli setelah dikompres? (y/N) [default: N]"
    if ($inKeep -match '^[yY]') { $KeepOriginal = $true }

    Write-Host ""
}

if ([string]::IsNullOrWhiteSpace($Folder)) {
    $Folder = "Image"
}

# Cek ketersediaan ffmpeg (dan ffprobe opsional)
$ffmpeg = Get-Command ffmpeg -ErrorAction SilentlyContinue
if (-not $ffmpeg) {
    Write-Host "ERROR: ffmpeg tidak ditemukan di PATH." -ForegroundColor Red
    Write-Host "Install terlebih dahulu (contoh: winget install Gyan.FFmpeg) lalu jalankan ulang." -ForegroundColor Yellow
    exit 1
}
$ffprobe = Get-Command ffprobe -ErrorAction SilentlyContinue

# Tentukan path folder gambar (relatif ke vault atau absolut)
if ([System.IO.Path]::IsPathRooted($Folder)) {
    $TargetDir = $Folder
} else {
    $TargetDir = Join-Path $VaultRoot $Folder
}

if (-not (Test-Path $TargetDir -PathType Container)) {
    Write-Host "ERROR: Folder tidak ditemukan: $TargetDir" -ForegroundColor Red
    exit 1
}

$Extensions = @(".png", ".jpg", ".jpeg", ".bmp", ".tiff", ".tif")
$Images = Get-ChildItem -Path $TargetDir -File | Where-Object {
    $Extensions -contains $_.Extension.ToLowerInvariant()
} | Sort-Object Name

if ($Images.Count -eq 0) {
    Write-Host "Tidak ada file gambar (PNG/JPG/BMP/TIFF) yang perlu dikompres di: $TargetDir" -ForegroundColor Yellow
    exit 0
}

Write-Host "Folder   : $TargetDir"
Write-Host "Jumlah   : $($Images.Count) gambar"
Write-Host "Setting  : WebP, quality=$Quality, maxWidth=${MaxWidth}px, compression_level=6"
if ($DryRun) {
    Write-Host "Mode     : DRY RUN (tidak ada file yang diubah)" -ForegroundColor Yellow
}
Write-Host ""

$utf8NoBom = New-Object System.Text.UTF8Encoding($false)
$ConvertedMap = @()
$Results = @()

foreach ($img in $Images) {
    $outPath = Join-Path $img.DirectoryName ($img.BaseName + ".webp")
    $origBytes = $img.Length

    if ((Test-Path $outPath) -and -not $Overwrite) {
        Write-Host "LEWATI: $($img.BaseName).webp sudah ada (gunakan -Overwrite untuk menimpa)." -ForegroundColor Yellow
        continue
    }

    if ($DryRun) {
        Write-Host "[DRY RUN] $($img.Name) -> $($img.BaseName).webp"
        $Results += [PSCustomObject]@{
            File      = $img.Name
            BeforeKB  = [math]::Round($origBytes / 1024, 1)
            AfterKB   = 0
            SavedPct  = 0
            Resolusi  = "dry-run"
        }
        continue
    }

    # Hindari overwrite parsial jika ffmpeg gagal: encode ke file sementara dulu
    $tempOut = Join-Path $img.DirectoryName ("." + $img.BaseName + ".tmp.webp")
    if (Test-Path $tempOut) { Remove-Item -Path $tempOut -Force }

    $scaleFilter = "scale='min($MaxWidth,iw)':-1:flags=lanczos"
    & $ffmpeg.Source -y -v error -i $img.FullName -vf $scaleFilter -c:v libwebp -quality $Quality -compression_level 6 $tempOut

    if ($LASTEXITCODE -ne 0 -or -not (Test-Path $tempOut) -or (Get-Item $tempOut).Length -eq 0) {
        if (Test-Path $tempOut) { Remove-Item -Path $tempOut -Force }
        Write-Host "GAGAL: $($img.Name)" -ForegroundColor Red
        continue
    }

    Move-Item -Path $tempOut -Destination $outPath -Force
    $newBytes = (Get-Item $outPath).Length

    $dims = "-"
    if ($ffprobe) {
        $probeOut = & $ffprobe.Source -v error -select_streams v:0 -show_entries stream=width,height -of csv=p=0 $outPath 2>$null
        if ($probeOut) { $dims = ($probeOut -replace ",", "x").Trim() }
    }

    if (-not $KeepOriginal) {
        Remove-Item -Path $img.FullName -Force
    }

    $savedPct = if ($origBytes -gt 0) {
        [math]::Round((1 - ($newBytes / $origBytes)) * 100, 1)
    } else { 0 }

    $ConvertedMap += [PSCustomObject]@{
        OldName = $img.Name
        NewName = ($img.BaseName + ".webp")
    }

    $Results += [PSCustomObject]@{
        File     = ($img.BaseName + ".webp")
        BeforeKB = [math]::Round($origBytes / 1024, 1)
        AfterKB  = [math]::Round($newBytes / 1024, 1)
        SavedPct = $savedPct
        Resolusi = $dims
    }
}

if ($Results.Count -eq 0) {
    Write-Host "Tidak ada gambar yang diproses." -ForegroundColor Yellow
    exit 0
}

Write-Host "Hasil kompresi:" -ForegroundColor Green
$Results | Format-Table -AutoSize

if (-not $DryRun) {
    $totalBefore = [math]::Round(($Results | Measure-Object BeforeKB -Sum).Sum, 1)
    $totalAfter  = [math]::Round(($Results | Measure-Object AfterKB -Sum).Sum, 1)
    $totalSaved  = if ($totalBefore -gt 0) { [math]::Round((1 - ($totalAfter / $totalBefore)) * 100, 1) } else { 0 }
    Write-Host "TOTAL: $totalBefore KB -> $totalAfter KB (hemat $totalSaved%)" -ForegroundColor Cyan

    # Perbarui tautan di file Markdown (.md) dalam vault
    if (-not $SkipMarkdownUpdate -and $ConvertedMap.Count -gt 0) {
        $mdFiles = Get-ChildItem -Path $VaultRoot -Recurse -File -Filter "*.md"
        $updatedFiles = 0
        $updatedLinks = 0

        foreach ($md in $mdFiles) {
            $content = [System.IO.File]::ReadAllText($md.FullName, $utf8NoBom)
            $newContent = $content
            $fileCount = 0

            foreach ($pair in $ConvertedMap) {
                $escapedOld = [regex]::Escape($pair.OldName)
                # Cocokkan nama file di akhir wikilink ![[...nama.png]] / ![[...nama.png|size]] atau markdown ![](...nama.png)
                $pattern = "(?<=[\[\(\/\\]|^)" + $escapedOld + "(?=[\]\)\|])"
                $matchesFound = [regex]::Matches($newContent, $pattern, [System.Text.RegularExpressions.RegexOptions]::IgnoreCase)
                if ($matchesFound.Count -gt 0) {
                    $newContent = [regex]::Replace($newContent, $pattern, $pair.NewName, [System.Text.RegularExpressions.RegexOptions]::IgnoreCase)
                    $fileCount += $matchesFound.Count
                }
            }

            if ($fileCount -gt 0 -and $newContent -ne $content) {
                [System.IO.File]::WriteAllText($md.FullName, $newContent, $utf8NoBom)
                $updatedFiles++
                $updatedLinks += $fileCount
            }
        }

        Write-Host "Tautan Markdown diperbarui: $updatedLinks tautan di $updatedFiles file .md." -ForegroundColor Green
    }
}
