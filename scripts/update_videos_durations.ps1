# Atualiza public/videos/videos.json com as durações reais dos arquivos MP4
# Requer: ffprobe (vem com FFmpeg) no PATH

$projectRoot = Resolve-Path (Join-Path (Split-Path -Parent $MyInvocation.MyCommand.Definition) "..")
$videosDir = Join-Path $projectRoot "public\videos"
$videosJsonPath = Join-Path $videosDir "videos.json"

if (-not (Test-Path $videosJsonPath)) {
    Write-Error "Arquivo videos.json não encontrado em $videosJsonPath"
    exit 1
}

# Função para formatar segundos em M:SS ou H:MM:SS
function Format-Time([double]$seconds) {
    if ([double]::IsNaN($seconds) -or $seconds -le 0) { return "0:00" }
    $ts = [TimeSpan]::FromSeconds([math]::Round($seconds))
    if ($ts.Hours -gt 0) { return "{0}:{1:D2}:{2:D2}" -f $ts.Hours, $ts.Minutes, $ts.Seconds }
    else { return "{0}:{1:D2}" -f $ts.Minutes, $ts.Seconds }
}

# Ler JSON
$json = Get-Content $videosJsonPath -Raw | ConvertFrom-Json

foreach ($item in $json.videos) {
    $mp4Path = Join-Path $videosDir $item.filename
    if (-not (Test-Path $mp4Path)) {
        Write-Warning "Arquivo não encontrado: $mp4Path - pulando"
        continue
    }

    # Usar ffprobe para obter duração em segundos
    $ffprobeArgs = "-v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 `"$mp4Path`""
    $durationStr = & ffprobe $ffprobeArgs 2>$null
    if ($LASTEXITCODE -ne 0 -or -not $durationStr) {
        Write-Warning "ffprobe falhou para $mp4Path"
        continue
    }
    $durationSec = [double]::Parse($durationStr.Trim(), [globalization.cultureinfo]::InvariantCulture)
    $formatted = Format-Time $durationSec
    Write-Host "Atualizando $($item.filename) → $formatted"
    $item.duration = $formatted
}

# Salvar JSON atualizado (pretty)
$json | ConvertTo-Json -Depth 4 | Set-Content $videosJsonPath -Encoding UTF8
Write-Host "Atualização concluída de $videosJsonPath"