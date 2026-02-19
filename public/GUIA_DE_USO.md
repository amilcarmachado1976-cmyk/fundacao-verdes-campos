# Guia de Uso - Fundação Verdes Campos

## Como Carregar Músicas e Fotos

### Estrutura de Pastas

```
public/
├── musicas/
│   ├── musicas.json      ← Metadados das músicas
│   ├── verdes-campos.mp3
│   ├── joana.mp3
│   └── ...
├── fotos/
│   ├── fotos.json        ← Metadados das fotos
│   ├── galeria/
│   │   ├── pedro-machado-jovem.jpg
│   │   └── ...
│   └── documentos/
│       ├── procuracao.jpg
│       └── ...
└── images/
    └── ...               ← Imagens do site
```

---

## CARREGAR MÚSICAS

### Passo 1: Preparar os Arquivos

1. **Formato**: MP3 apenas
2. **Taxa de bits recomendada**: 192-320 kbps
3. **Nome do arquivo**: Use letras minúsculas, sem espaços (use hífen)
   - Exemplo: `verdes-campos.mp3`, `joana-produz.mp3`

### Passo 2: Colocar na Pasta

Copie os arquivos MP3 para:
```
public/musicas/
```

### Passo 3: Atualizar o JSON

Edite o arquivo `public/musicas/musicas.json`:

```json
{
  "tracks": [
    {
      "id": 1,
      "title": "Verdes Campos",
      "filename": "verdes-campos.mp3",
      "duration": "4:32",
      "theme": "Unidade Nacional",
      "description": "A música que o Presidente Samora Machel usou para unir Moçambique",
      "lyrics": "Cole a letra completa aqui..."
    }
  ]
}
```

**Campos obrigatórios:**
- `id`: Número único da música
- `title`: Título da música
- `filename`: Nome exato do arquivo MP3
- `duration`: Duração no formato MM:SS
- `theme`: Tema da música (ex: "Unidade Nacional")
- `description`: Breve descrição

**Campos opcionais:**
- `lyrics`: Letra completa da música

---

## CARREGAR FOTOS

### Passo 1: Preparar as Imagens

1. **Formatos aceitos**: JPG, JPEG, PNG
2. **Tamanho recomendado**: 1200x800 pixels (mínimo 800x600)
3. **Tamanho máximo**: 5MB por arquivo
4. **Nome do arquivo**: Use letras minúsculas, sem espaços
   - Exemplo: `pedro-machado-jovem.jpg`, `emopesca-1985.jpg`

### Passo 2: Escolher a Pasta

**Para fotos da biografia/galeria:**
```
public/fotos/galeria/
```

**Para documentos oficiais:**
```
public/fotos/documentos/
```

### Passo 3: Atualizar o JSON

Edite o arquivo `public/fotos/fotos.json`:

```json
{
  "galeria": [
    {
      "id": 1,
      "filename": "pedro-machado-jovem.jpg",
      "title": "Pedro Machado na Juventude",
      "description": "Período em que compôs Verdes Campos",
      "ano": "1980",
      "categoria": "biografia"
    }
  ],
  "documentos": [
    {
      "id": 1,
      "filename": "procuracao.jpg",
      "title": "Procuração Registrada",
      "description": "Documento registrado em 09/11/2021",
      "tipo": "legal"
    }
  ]
}
```

**Campos obrigatórios:**
- `id`: Número único da foto
- `filename`: Nome exato do arquivo
- `title`: Título da foto
- `description`: Descrição da foto

**Campos opcionais:**
- `ano`: Ano da foto (ex: "1980")
- `categoria`: Categoria para filtrar (ex: "biografia", "historia")
- `tipo`: Tipo de documento (ex: "legal", "certidao")

---

## EXEMPLOS PRÁTICOS

### Exemplo 1: Adicionar uma Nova Música

1. Tenha o arquivo `minha-nova-musica.mp3` pronto
2. Copie para `public/musicas/minha-nova-musica.mp3`
3. Abra `public/musicas/musicas.json`
4. Adicione um novo objeto no array `tracks`:

```json
{
  "id": 7,
  "title": "Minha Nova Música",
  "filename": "minha-nova-musica.mp3",
  "duration": "3:45",
  "theme": "Esperança",
  "description": "Nova composição de Pedro Machado",
  "lyrics": "Primeira linha da música...\nSegunda linha..."
}
```

### Exemplo 2: Adicionar uma Nova Foto

1. Tenha o arquivo `foto-historica.jpg` pronto
2. Copie para `public/fotos/galeria/foto-historica.jpg`
3. Abra `public/fotos/fotos.json`
4. Adicione um novo objeto no array `galeria`:

```json
{
  "id": 6,
  "filename": "foto-historica.jpg",
  "title": "Momento Histórico",
  "description": "Pedro Machado em evento importante",
  "ano": "1990",
  "categoria": "historia"
}
```

---

## DICAS IMPORTANTES

### Para Músicas:
- ✅ Use MP3 com boa qualidade (192kbps+)
- ✅ Nomeie os arquivos de forma clara
- ✅ Inclua a letra quando possível
- ✅ Verifique se a duração está correta
- ❌ Não use espaços nos nomes de arquivo
- ❌ Não use caracteres especiais (ç, ã, é, etc.)

### Para Fotos:
- ✅ Otimize as imagens antes de subir (use tinyjpg.com)
- ✅ Use dimensões adequadas (1200x800 é ideal)
- ✅ Inclua o ano quando souber
- ✅ Escreva descrições informativas
- ❌ Não suba imagens muito grandes (>5MB)
- ❌ Não use espaços nos nomes de arquivo

---

## SOLUÇÃO DE PROBLEMAS

### A música não aparece no player:
1. Verifique se o arquivo está na pasta `public/musicas/`
2. Confira se o nome no JSON está EXATAMENTE igual ao arquivo
3. Verifique se o formato é MP3

### A foto não aparece na galeria:
1. Verifique se o arquivo está na pasta correta (`galeria/` ou `documentos/`)
2. Confira se o nome no JSON está EXATAMENTE igual ao arquivo
3. Verifique se o formato é JPG, JPEG ou PNG

### Erro no JSON:
1. Use uma ferramenta online para validar JSON (jsonlint.com)
2. Verifique se todas as aspas estão fechadas
3. Confira se há vírgulas entre os objetos

---

## FERRAMENTAS RECOMENDADAS

### Para converter áudio:
- **Online**: Online-Convert.com, CloudConvert
- **Desktop**: Audacity (gratuito)

### Para otimizar imagens:
- **Online**: TinyJPG.com, Squoosh.app
- **Desktop**: ImageOptim (Mac), Caesium (Windows)

### Para editar JSON:
- **Online**: JSONLint.com, JSONFormatter.org
- **Desktop**: VS Code, Notepad++

---

## SUPORTE

Em caso de dúvidas, entre em contacto:
- Email: contacto@verdescampos.org
- Telefone: +258 84 123 4567
