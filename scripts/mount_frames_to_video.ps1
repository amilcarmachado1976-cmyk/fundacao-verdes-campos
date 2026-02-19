# Script para montar frames PNG em vídeo MP4
# Uso: powershell -ExecutionPolicy Bypass -File .\scripts\mount_frames_to_video.ps1
# Prerequisitos: FFmpeg instalado via Chocolatey

param(
    [string]$TrackName = "pescador",
    [string]$FramesFolder = "public\videos\$TrackName-frames",
    [int]$FrameRate = 30
)

$ErrorActionPreference = 'Continue'
$root = Split-Path -Parent $MyInvocation.MyCommand.Definition
$projectRoot = Resolve-Path (Join-Path $root "..")

# Caminhos
$framesDir = Join-Path $projectRoot $FramesFolder
$audioFile = Join-Path $projectRoot "public\musicas" | Get-ChildItem -Filter "*$TrackName*" | Select-Object -ExpandProperty FullName | Select-Object -First 1
$videoOut = Join-Path $projectRoot "public\videos\$TrackName.mp4"

# FFmpeg do Chocolatey
$ffmpegPath = "C:\ProgramData\chocolatey\bin\ffmpeg.exe"

# Validações
if (-not (Test-Path $ffmpegPath)) {
    Write-Error "FFmpeg não encontrado em: $ffmpegPath"
    Write-Host "Instale com: choco install ffmpeg"
    exit 1
}

if (-not (Test-Path $framesDir)) {
    Write-Error "Pasta de frames não encontrada: $framesDir"
    Write-Host "Crie a pasta e coloque os frames PNG lá:"
    Write-Host "  Criar: $framesDir"
    Write-Host "  Nomeação: frame_0000.png, frame_0001.png, etc."
    exit 1
}

$frameCount = (Get-ChildItem $framesDir -Filter "*.png" | Measure-Object).Count
if ($frameCount -eq 0) {
    Write-Error "Nenhum arquivo PNG encontrado em: $framesDir"
    Write-Host "Coloque os frames com nomes sequenciais:"
    Write-Host "  frame_0000.png"
    Write-Host "  frame_0001.png"
    Write-Host "  ... etc"
    exit 1
}

if (-not (Test-Path $audioFile)) {
    Write-Error "Arquivo de áudio não encontrado para: $TrackName"
    Write-Host "Procurando em: $(Join-Path $projectRoot "public\musicas")"
    Get-ChildItem (Join-Path $projectRoot "public\musicas") -Filter "*.mpeg" | ForEach-Object { Write-Host "  Disponível: $($_.Name)" }
    exit 1
}

Write-Host ""
Write-Host "═══════════════════════════════════════════════════════"
Write-Host "MONTAGEM DE VÍDEO A PARTIR DE FRAMES PNG"
Write-Host "═══════════════════════════════════════════════════════"
Write-Host "Track:        $TrackName"
Write-Host "Frames:       $frameCount encontrados em $framesDir"
Write-Host "Frame Rate:   $FrameRate fps"
Write-Host "Audio:        $(Split-Path -Leaf $audioFile)"
Write-Host "Output:       $videoOut"
Write-Host "═══════════════════════════════════════════════════════"
Write-Host ""

# Calcular duração esperada
$expectedDuration = [math]::Round($frameCount / $FrameRate, 2)
Write-Host "ℹ  Duração esperada: $expectedDuration segundos"
Write-Host ""

# Comando FFmpeg para montar frames + áudio
$ffmpegArgs = @(
    "-framerate", $FrameRate.ToString(),
    "-i", (Join-Path $framesDir "frame_%04d.png"),  # Espera frame_0000.png, frame_0001.png, etc.
    "-i", $audioFile,
    "-c:v", "libx264",
    "-c:a", "aac",
    "-b:a", "192k",
    "-shortest",
    "-pix_fmt", "yuv420p",
    "-y",
    $videoOut
)

Write-Host "► Iniciando montagem... (isto pode levar alguns minutos)"
Write-Host ""

try {
    & $ffmpegPath $ffmpegArgs 2>&1
    
    if (Test-Path $videoOut) {
        $videoSize = [math]::Round((Get-Item $videoOut).Length / 1MB, 2)
        Write-Host ""
        Write-Host "✅ Vídeo criado com sucesso!"
        Write-Host "   Arquivo: $videoOut"
        Write-Host "   Tamanho: $videoSize MB"
        Write-Host ""
        
        # Extrair duração real
        $ffprobe = "C:\ProgramData\chocolatey\bin\ffprobe.exe"
        if (Test-Path $ffprobe) {
            $duration = & $ffprobe -v error -show_entries format=duration -of "default=noprint_wrappers=1:nokey=1" $videoOut 2>$null
            if ($duration) {
                $minutes = [int]($duration / 60)
                $seconds = [int]($duration % 60)
                Write-Host "   Duração real: $($minutes):$("{0:D2}" -f $seconds)"
            }
        }
        Write-Host ""
        Write-Host "Próximo passo: Atualizar 'public/videos/videos.json' com a duração se necessário"
        Write-Host ""
    } else {
        Write-Error "Falha ao criar vídeo. Verifique os logs acima."
        exit 1
    }
} catch {
    Write-Error "Erro durante a execução do FFmpeg: $_"
    exit 1
}
