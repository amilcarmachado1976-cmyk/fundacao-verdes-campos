$projectRoot = "C:\Users\user\PROJECTOS_WEB\fundacao-verdes-campos-main"
$ffmpeg = "C:\ProgramData\chocolatey\bin\ffmpeg.exe"

$videos = @(
    @{jpg="joana.jpg"; mp3="JOANA.mpeg"; mp4="joana.mp4"},
    @{jpg="joana-versao-suno.jpg"; mp3="JOANA_versão SUNO.mpeg"; mp4="joana-versao-suno.mp4"},
    @{jpg="macany.jpg"; mp3="MACANY.mpeg"; mp4="macany.mp4"},
    @{jpg="mulher-da-rua-versao-suno.jpg"; mp3="MULHER DA RUA-Pedro MACHADO-Versão SUNO.mpeg"; mp4="mulher-da-rua-versao-suno.mp4"},
    @{jpg="o-desafio-que-vem-de-novo-versao-suno.jpg"; mp3="O DESAFIO QUE VEM DE NOVO-Versão SUNO.mpeg"; mp4="o-desafio-que-vem-de-novo-versao-suno.mp4"},
    @{jpg="pescador.jpg"; mp3="PESCADOR.mpeg"; mp4="pescador.mp4"}
)

foreach ($v in $videos) {
    $jpgPath = Join-Path $projectRoot "public\images\covers\$($v.jpg)"
    $mp3Path = Join-Path $projectRoot "public\musicas\$($v.mp3)"
    $mp4Path = Join-Path $projectRoot "public\videos\$($v.mp4)"
    
    if (Test-Path $mp4Path) {
        Write-Host "✓ $($v.mp4) já existe"
        continue
    }
    
    Write-Host "Gerando $($v.mp4)..."
    & $ffmpeg -y -loop 1 -i $jpgPath -i $mp3Path -c:v libx264 -c:a aac -b:a 192k -shortest -pix_fmt yuv420p $mp4Path 2>&1 | Select-String "muxing overhead" | Out-Null
    
    if (Test-Path $mp4Path) {
        Write-Host "✓ Completo!"
    } else {
        Write-Host "✗ Erro!"
    }
}

Write-Host ""
Write-Host "Resumo final:"
Get-ChildItem (Join-Path $projectRoot "public\videos") -Filter "*.mp4" | Measure-Object | Select-Object -ExpandProperty Count | ForEach-Object { Write-Host "Total MP4s: $_" }
