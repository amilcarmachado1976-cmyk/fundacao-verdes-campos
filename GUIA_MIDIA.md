# Guia de Organização - Carregamento de Mídia

## ✅ Estrutura Implementada

### 1. **Músicas** (`/public/musicas/`)
- ✓ Componente: `MusicPlayer.tsx`
- ✓ Arquivo de configuração: `musicas.json`
- ✓ Funcionalidades: Reprodutor, controle de volume, barra de progresso, letras

### 2. **Fotos** (`/public/fotos/`)
- ✓ Componente: `Galeria.tsx`
- ✓ Arquivo de configuração: `fotos.json`
- ✓ Funcionalidades: Galeria com lightbox, filtros por categoria, navegação

### 3. **Vídeos** (`/public/videos/`) - **NOVO**
- ✓ Componente: `Videos.tsx`
- ✓ Arquivo de configuração: `videos.json`
- ✓ Funcionalidades: Player HTML5, miniaturas, filtros, modal fullscreen

---

## 📁 Estrutura de Pastas Recomendada

```
public/
├── musicas/
│   ├── musicas.json          (✓ Existe)
│   ├── verdes-campos.mp3
│   ├── joana.mp3
│   └── ... (adicione seus MP3s aqui)
│
├── fotos/
│   ├── fotos.json           (✓ Existe)
│   ├── galeria/             (Criar se não existir)
│   │   ├── pedro-machado-jovem.jpg
│   │   ├── emopesca.jpg
│   │   └── ...
│   └── documentos/          (Criar se não existir)
│       ├── procuracao.jpg
│       └── ...
│
└── videos/
    ├── videos.json          (✓ Novo - Criado)
    ├── verdes-campos.mp4
    ├── verdes-campos-thumb.jpg
    ├── entrevista-pedro.mp4
    ├── entrevista-thumb.jpg
    └── ... (adicione seus vídeos aqui)
```

---

## 🎵 Instruções por Tipo de Mídia

### **MÚSICAS**
1. **Formato**: MP3 (bitrate: 192-320 kbps)
2. **Local**: `/public/musicas/`
3. **Atualizar**: `musicas.json` com:
   - `id`: número único
   - `title`: nome da música
   - `filename`: nome do arquivo .mp3
   - `duration`: duração (ex: "4:32")
   - `theme`: tema da música
   - `description`: descrição
   - `lyrics`: (opcional) letra da música

**Exemplo**:
```json
{
  "id": 7,
  "title": "Nova Música",
  "filename": "nova-musica.mp3",
  "duration": "3:45",
  "theme": "Tema Social",
  "description": "Descrição da música",
  "lyrics": "Letra aqui..."
}
```

### **FOTOS**
1. **Formato**: JPG ou PNG (1200x800px recomendado)
2. **Local**: 
   - Galeria: `/public/fotos/galeria/`
   - Documentos: `/public/fotos/documentos/`
3. **Atualizar**: `fotos.json` com:
   - `id`: número único
   - `filename`: nome do arquivo
   - `title`: título da foto
   - `description`: descrição
   - `ano`: ano da foto
   - `categoria`: categoria (ex: "biografia", "evento")
   - `tipo`: (opcional) "legal", "pessoal", etc

**Exemplo**:
```json
{
  "id": 6,
  "filename": "foto-2025.jpg",
  "title": "Evento 2025",
  "description": "Descrição do evento",
  "ano": "2025",
  "categoria": "evento",
  "tipo": "evento"
}
```

### **VÍDEOS** ⭐ NOVO
1. **Formato**: MP4 com codec H.264 (1920x1080 recomendado)
2. **Local**: `/public/videos/`
3. **Criar miniaturas**: Uma imagem JPG para cada vídeo (ex: `nome-thumb.jpg`)
4. **Atualizar**: `videos.json` com:
   - `id`: número único
   - `title`: título do vídeo
   - `filename`: nome do arquivo .mp4
   - `thumbnail`: nome da miniatura .jpg
   - `duration`: duração (ex: "4:32")
   - `description`: descrição
   - `theme`: tema do vídeo
   - `ano`: ano da produção
   - `categoria`: categoria (ex: "musica", "documentario", "entrevista")

**Exemplo**:
```json
{
  "id": 6,
  "title": "Novo Documentário",
  "filename": "novo-doc.mp4",
  "thumbnail": "novo-doc-thumb.jpg",
  "duration": "42:15",
  "description": "Descrição do documentário",
  "theme": "Impacto Social",
  "ano": "2025",
  "categoria": "documentario"
}
```

---

## 🔧 Recomendações de Ferramentas

### Para Converter/Processar Vídeos:
- **FFmpeg** (gratuito, linha de comando)
  ```bash
  # Converter para MP4 otimizado
  ffmpeg -i video.avi -c:v libx264 -preset medium -crf 23 -c:a aac -b:a 192k output.mp4
  
  # Gerar miniatura
  ffmpeg -i video.mp4 -ss 00:00:10 -vframes 1 -vf "scale=1280:720" thumb.jpg
  ```

### Para Comprimir/Otimizar Imagens:
- **ImageMagick** (gratuito)
  ```bash
  # Redimensionar para 1200x800
  convert input.jpg -resize 1200x800^ -gravity center -extent 1200x800 output.jpg
  ```

- **Online**: TinyPNG, Squoosh, ImageOptim

### Para Converter Áudio:
- **FFmpeg**
  ```bash
  ffmpeg -i musica.wav -b:a 192k musica.mp3
  ```

---

## 📋 Checklist de Implementação

- [x] Estrutura de vídeos criada (`/public/videos/videos.json`)
- [x] Componente Videos.tsx implementado
- [x] Integração no App.tsx
- [x] Loading states adicionados em MusicPlayer e Galeria
- [x] Error handling melhorado
- [ ] **TODO**: Adicionar suas músicas em `/public/musicas/`
- [ ] **TODO**: Organizar fotos em `/public/fotos/galeria/` e `/public/fotos/documentos/`
- [ ] **TODO**: Adicionar vídeos em `/public/videos/`
- [ ] **TODO**: Atualizar os arquivos JSON com seus metadados
- [ ] **TODO**: Criar miniaturas para vídeos

---

## 🎨 Customizações Adicionais Recomendadas

### 1. **Adicionar Link na Navegação**
Edite `Navigation.tsx` para incluir link para vídeos:
```tsx
{ label: 'Vídeos', href: '#videos' }
```

### 2. **Criar Seção de Recomendados**
Você pode criar um hook customizado para mostrar conteúdo recomendado:
```tsx
const featured = videos.filter(v => v.destaque === true);
```

### 3. **Adicionar Estatísticas**
No Dashboard, mostrar total de conteúdo:
```tsx
Total de Conteúdo:
- X Músicas
- Y Fotos
- Z Vídeos
```

### 4. **Otimização de Performance**
Para muitos vídeos, considere:
- Lazy loading
- Paginação
- Backend para streaming (no futuro)

---

## ⚠️ Dicas Importantes

1. **Nomes de Arquivo**: Use nomes descritivos, sem acentos ou espaços
   - ✓ Certo: `verdes-campos.mp3`
   - ✗ Errado: `Verdes Campos -.mp3`

2. **JSON válido**: Use ferramenta online (jsonlint.com) para validar
3. **Caminhos**: Sempre use `/` no JSON (forward slash), mesmo no Windows
4. **Fallback**: O componente já tem imagem padrão se arquivo não existir
5. **Performance**: Comprima vídeos antes de fazer upload

---

## 🚀 Próximos Passos

1. Organize suas músicas conforme a pasta `/public/musicas/`
2. Organize suas fotos em `galeria/` e `documentos/`
3. Converta seus vídeos para MP4 e crie miniaturas
4. Atualize os arquivos `.json` com os metadados
5. Teste cada seção no navegador (http://localhost:5173)

---

**Criado em**: Fevereiro 2, 2026  
**Status**: Pronto para uso
