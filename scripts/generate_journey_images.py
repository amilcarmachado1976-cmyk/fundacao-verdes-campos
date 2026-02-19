"""
Script para gerar imagens da Jornada de Pedro Machado
Cria imagens com gradientes temáticos e texto descritivo
"""

from PIL import Image, ImageDraw, ImageFont
import os
from pathlib import Path

# Criar diretório se não existir
journey_dir = Path("public/images/journey")
journey_dir.mkdir(parents=True, exist_ok=True)

# Dados das imagens
journey_images = [
    {
        "filename": "roots.png",
        "title": "Raízes e Tradição",
        "colors": ["#2D5016", "#4A7C2E", "#1A1A1A"],
        "emoji": "🌳"
    },
    {
        "filename": "voice.png",
        "title": "A Descoberta da Voz",
        "colors": ["#F4C430", "#B8860B", "#1A1A1A"],
        "emoji": "🎸"
    },
    {
        "filename": "education.png",
        "title": "Formação e Educação",
        "colors": ["#3B82F6", "#1E3A8A", "#1A1A1A"],
        "emoji": "📚"
    },
    {
        "filename": "service.png",
        "title": "Serviço ao Estado",
        "colors": ["#06B6D4", "#0E7490", "#1A1A1A"],
        "emoji": "🐟"
    },
    {
        "filename": "survival.png",
        "title": "Sobrevivendo em Macuse",
        "colors": ["#DC2626", "#991B1B", "#1A1A1A"],
        "emoji": "🛡️"
    },
    {
        "filename": "integrity.png",
        "title": "Magistrado e Integridade",
        "colors": ["#9333EA", "#6D28D9", "#1A1A1A"],
        "emoji": "⚖️"
    },
    {
        "filename": "entrepreneur.png",
        "title": "Empreendedor do Povo",
        "colors": ["#7C3AED", "#5B21B6", "#1A1A1A"],
        "emoji": "⚙️"
    },
    {
        "filename": "legacy.png",
        "title": "Pastor e Compositor",
        "colors": ["#F59E0B", "#B45309", "#1A1A1A"],
        "emoji": "🎵"
    }
]

def hex_to_rgb(hex_color):
    """Converter hex para RGB"""
    hex_color = hex_color.lstrip('#')
    return tuple(int(hex_color[i:i+2], 16) for i in (0, 2, 4))

def create_gradient(width, height, color1, color2):
    """Criar imagem com gradiente"""
    rgb1 = hex_to_rgb(color1)
    rgb2 = hex_to_rgb(color2)
    
    image = Image.new('RGB', (width, height))
    pixels = image.load()
    
    for y in range(height):
        # Interpolação linear entre as cores
        ratio = y / height
        r = int(rgb1[0] * (1 - ratio) + rgb2[0] * ratio)
        g = int(rgb1[1] * (1 - ratio) + rgb2[1] * ratio)
        b = int(rgb1[2] * (1 - ratio) + rgb2[2] * ratio)
        
        for x in range(width):
            pixels[x, y] = (r, g, b)
    
    return image

def generate_journey_image(filename, title, colors, emoji):
    """Gerar imagem da jornada"""
    width, height = 1920, 1080
    
    # Criar gradiente
    img = create_gradient(width, height, colors[0], colors[1])
    draw = ImageDraw.Draw(img, 'RGBA')
    
    # Adicionar sobreposição semitransparente
    overlay_color = hex_to_rgb(colors[2]) + (180,)
    draw.rectangle([0, 0, width, height], fill=overlay_color)
    
    # Tentar usar fonte do sistema, fallback para padrão
    try:
        title_font = ImageFont.truetype("C:\\Windows\\Fonts\\arial.ttf", 80)
        emoji_font = ImageFont.truetype("C:\\Windows\\Fonts\\arial.ttf", 120)
    except:
        title_font = ImageFont.load_default()
        emoji_font = ImageFont.load_default()
    
    # Desenhar emoji
    emoji_bbox = draw.textbbox((0, 0), emoji, font=emoji_font)
    emoji_width = emoji_bbox[2] - emoji_bbox[0]
    emoji_x = (width - emoji_width) // 2
    emoji_y = 200
    draw.text((emoji_x, emoji_y), emoji, font=emoji_font, fill=(255, 255, 255, 220))
    
    # Desenhar título
    title_bbox = draw.textbbox((0, 0), title, font=title_font)
    title_width = title_bbox[2] - title_bbox[0]
    title_x = (width - title_width) // 2
    title_y = 500
    draw.text((title_x, title_y), title, font=title_font, fill=(255, 255, 255, 240))
    
    # Salvar imagem
    output_path = journey_dir / filename
    img.save(str(output_path), 'PNG', optimize=True)
    print(f"✅ {filename} criado com sucesso!")

# Gerar todas as imagens
print("🎨 Gerando imagens da jornada...\n")
for item in journey_images:
    generate_journey_image(
        item["filename"],
        item["title"],
        item["colors"],
        item["emoji"]
    )

print(f"\n✅ Todas as {len(journey_images)} imagens foram geradas em: {journey_dir}")
