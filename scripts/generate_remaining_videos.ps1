# Script simples para gerar videos faltantes
$projectRoot = "C:\Users\user\PROJECTOS_WEB\fundacao-verdes-campos-main"
$ffmpegPath = "C:\ProgramData\chocolatey\bin\ffmpeg.exe"
$magickPath = "C:\Program Files\ImageMagick-7.1.2-Q16-HDRI\magick.exe"

$tracks = @(
    @{title="Joana"; svg="joana.svg"; audio="JOANA.mpeg"},
    @{title="Joana (Versão SUNO)"; svg="joana-versao-suno.svg"; audio="JOANA-VOZ do SUNO.mpeg"},
    @{title="Macany"; svg="macany.svg"; audio="MACANY.mpeg"},
    @{title="Mulher da Rua (Versão SUNO)"; svg="mulher-da-rua-versao-suno.svg"; audio="MULHER DA RUA-VOZ do SUNO.mpeg"},
    @{title="O Desafio que Vem de Novo (Versão SUNO)"; svg="o-desafio-que-vem-de-novo-versao-suno.svg"; audio="O DESAFIO que vem de novo-VOZ do SUNO.mpeg"},
    @{title="Pescador"; svg="pescador.svg"; audio="PESCADOR.mpeg"}
)

foreach ($track in $tracks) {
    $svgFile = Join-Path $projectRoot "public\images\covers\$($track.svg)"
    $jpgFile = $svgFile -replace "\.svg$", ".jpg"
    $audioFile = Join-Path $projectRoot "public\musicas\$($track.audio)"
    $mp4File = Join-Path $projectRoot "public\videos\$($track.title -replace '[^0-9A-Za-z]+', '-').mp4"
    
    # Usar slug do SVG ao invés de title para evitar problemas
    $slug = $track.svg -replace "\.svg$", ""
    $mp4File = Join-Path $projectRoot "public\videos\$slug.mp4"
    
    if (Test-Path $mp4File) {
        Write-Host "✓ Ja existe: $($track.title)"
        continue
    }
    
    if (-not (Test-Path $audioFile)) {
        Write-Host "✗ Audio nao encontrado: $audioFile"
        continue
    }
    
    Write-Host "Processando: $($track.title)"
    
    # Converter SVG para JPG
    if (-not (Test-Path $jpgFile)) {
        Write-Host "  Convertendo SVG para JPG..."
        & $magickPath convert "$svgFile" -background white -flatten -resize 1280x720 "$jpgFile" 2>&1 | Out-Null
    }
    
    # Gerar MP4
    Write-Host "  Gerando MP4..."
    & $ffmpegPath -y -loop 1 -i "$jpgFile" -i "$audioFile" -c:v libx264 -c:a aac -b:a 192k -shortest -pix_fmt yuv420p "$mp4File" 2>&1 | Out-Null
    
    if (Test-Path $mp4File) {
        Write-Host "  ✓ Concluído!"
    } else {
        Write-Host "  ✗ Erro ao gerar MP4"
    }
}

Write-Host ""
Write-Host "Conclusão: Listando todos os MP4s gerados:"
Get-ChildItem "$projectRoot\public\videos" -Filter "*.mp4" | Select-Object Name
