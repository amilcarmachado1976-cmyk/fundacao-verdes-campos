$projectRoot = "C:\Users\user\PROJECTOS_WEB\fundacao-verdes-campos-main"
$magick = "C:\Program Files\ImageMagick-7.1.2-Q16-HDRI\magick.exe"

$svgs = @("joana", "joana-versao-suno", "macany", "mulher-da-rua-versao-suno", "o-desafio-que-vem-de-novo-versao-suno", "pescador")

foreach ($svg in $svgs) {
    $svgPath = Join-Path $projectRoot "public\images\covers\$svg.svg"
    $jpgPath = Join-Path $projectRoot "public\images\covers\$svg.jpg"
    
    if (Test-Path $jpgPath) {
        Write-Host "✓ $svg.jpg já existe"
        continue
    }
    
    Write-Host "Convertendo $svg.svg..."
    & $magick convert "$svgPath" -background white -flatten -resize 1280x720 "$jpgPath"
    
    if (Test-Path $jpgPath) {
        Write-Host "✓ OK!"
    } else {
        Write-Host "✗ Erro!"
    }
}
