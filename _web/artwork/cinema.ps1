# PowerShell 7 and FFmpeg with libwebp are sufficient. Run from the web root
#   pwsh -File ./artwork/cinema.ps1
# Without arguments, this traces both image sizes from scratch. Other heights,
# for example -Height 700, produce a preview in .qa without replacing the art.
param([int]$Height=0)
$ErrorActionPreference='Stop'
Add-Type -Path "$PSScriptRoot/cinema.cs" -CompilerOptions '/optimize'
$web=Split-Path $PSScriptRoot
$temp=Join-Path (Split-Path (Split-Path $web)) '.qa'
New-Item -ItemType Directory -Force $temp | Out-Null
$heights=if($Height){@($Height)}else{@(1000,2560)}
foreach ($h in $heights) {
    $dims="$([int](2.1*$h))x$h"
    $file="$temp/cinema-$h.rgb"
    [CinemaPlate]::Render($h,$file)
    if ($h -eq 1000 -or $h -eq 2560) {
        $suffix=if($h -eq 1000){'-small'}else{''}
        ffmpeg -hide_banner -loglevel error -y -f rawvideo -pixel_format rgb24 -video_size $dims -i $file -frames:v 1 -vcodec libwebp -quality 92 -compression_level 6 "$web/src/editions/cinema-art$suffix.webp"
        if ($LASTEXITCODE) { throw 'WebP encode failed' }
    }
    ffmpeg -hide_banner -loglevel error -y -f rawvideo -pixel_format rgb24 -video_size $dims -i $file -frames:v 1 "$temp/cinema-$h.png"
    if ($LASTEXITCODE) { throw 'Preview encode failed' }
}
