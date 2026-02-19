# Script para gerar miniaturas JPG e videos MP4 - Versão melhorada e mais robusta
$ErrorActionPreference = 'Continue'
$root = Split-Path -Parent $MyInvocation.MyCommand.Definition
$projectRoot = Resolve-Path (Join-Path $root "..")
$musicasJson = Join-Path $projectRoot "public\musicas\musicas.json"
$coversDir = Join-Path $projectRoot "public\images\covers"
$videosOut = Join-Path $projectRoot "public\videos"

# Caminhos do Chocolatey (instalação padrão)
$magickPath = "C:\Program Files\ImageMagick-7.1.2-Q16-HDRI\magick.exe"
$ffmpegPath = "C:\ProgramData\chocolatey\bin\ffmpeg.exe"

if (-not (Test-Path $magickPath)) {
    Write-Error "ImageMagick nao encontrado em: $magickPath"
    exit 1
}

if (-not (Test-Path $ffmpegPath)) {
    Write-Error "FFmpeg nao encontrado em: $ffmpegPath"
    exit 1
}

Write-Host "Lendo musicas de $musicasJson"
$json = Get-Content $musicasJson -Raw | ConvertFrom-Json

foreach ($track in $json.tracks) {
    $title = $track.title
    $audioFile = Join-Path (Join-Path $projectRoot "public\musicas") $track.filename
    
    if (-not (Test-Path $audioFile)) {
        Write-Warning "Audio nao encontrado: $audioFile"
        continue
    }

    # Mapa de títulos para nomes de SVG correspondentes
    $titleToSvg = @{
        "Esperança Perdida (Versão Original)" = "esperanca-perdida-versao-original.svg"
        "Esperança Perdida (Versão SUNO - Voz)" = "esperanca-perdida-versao-suno.svg"
        "Hino ao Biriba" = "hino-ao-biriba.svg"
        "Joana" = "joana.svg"
        "Joana (Versão SUNO)" = "joana-versao-suno.svg"
        "Macany" = "macany.svg"
        "Mulher da Rua (Versão SUNO)" = "mulher-da-rua-versao-suno.svg"
        "O Desafio que Vem de Novo (Versão SUNO)" = "o-desafio-que-vem-de-novo-versao-suno.svg"
        "Pescador" = "pescador.svg"
    }

    # Obter nome do SVG do mapa, ou gerar slug como fallback
    $svgName = if ($titleToSvg.ContainsKey($title)) { $titleToSvg[$title] } else { (($title -replace "[^0-9A-Za-z]+","-").ToLower().Trim('-')) + ".svg" }
    $slug = $svgName -replace "\.svg$", ""
    
    $svgPath = Join-Path $coversDir $svgName
    $jpgPath = Join-Path $coversDir "$slug.jpg"
    $videoPath = Join-Path $videosOut "$slug.mp4"

    if (-not (Test-Path $svgPath)) {
        Write-Warning "SVG nao encontrado: $svgPath"
        continue
    }

    Write-Host "Convertendo: $svgPath -> $jpgPath"
    & $magickPath convert "$svgPath" -background white -flatten -resize 1280x720 "$jpgPath"

    if (Test-Path $jpgPath) {
        Write-Host "Gerando video: $videoPath"
        & $ffmpegPath -y -loop 1 -i "$jpgPath" -i "$audioFile" -c:v libx264 -c:a aac -b:a 192k -shortest -pix_fmt yuv420p "$videoPath"
    }
}

Write-Host "Concluido!"
