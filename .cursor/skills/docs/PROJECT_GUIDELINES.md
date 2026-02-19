# Project Guidelines - Fundação Verdes Campos

## Convenções de Código

### TypeScript
```typescript
// ✅ CORRETO
interface TimelineItem {
  id: number;
  title: string;
  description: string;
  period: string;
  icon: React.ComponentType;
  color: string;
  image: string;
}

// ❌ ERRADO
type TimelineItem = {
  id: any;
  title: any;
};
```

### React Components
```typescript
// ✅ CORRETO - Function Component with Props
interface ButtonProps {
  label: string;
  onClick: () => void;
  variant?: 'primary' | 'secondary';
}

const Button: React.FC<ButtonProps> = ({ label, onClick, variant = 'primary' }) => {
  return (
    <button onClick={onClick} className={`btn-${variant}`}>
      {label}
    </button>
  );
};

export default Button;
```

### Tailwind CSS
- Use classes direto no JSX
- Breakpoints: `sm:`, `md:`, `lg:`, `xl:`
- Colors: Theme colors definidos em `tailwind.config.js`
- Não usar `@apply` em componentes (usar direto no JSX)

### Estrutura de Arquivos
```
src/
├── components/       # Componentes reutilizáveis
├── sections/         # Seções da página principal
├── hooks/            # Custom React hooks
├── lib/              # Funções utilitárias
├── App.tsx           # Componente raiz
└── main.tsx          # Entry point
```

## Padrões de Design

### Cores Temáticas
```javascript
// Paleta principal
- Verde primário: #2D5016
- Ouro: #F4C430 / #B8860B
- Cinza neutro: #1A1A1A, #2C2C2C
- Fundo claro: #FAFAFA
```

### Tipografia
- H1 (Títulos): `text-6xl md:text-6xl font-black`
- H2 (Subtítulos): `text-4xl md:text-5xl font-bold`
- Body: `text-base md:text-lg font-normal`
- Caption: `text-xs md:text-sm`

### Animações
- Use Framer Motion para transições
- `initial`, `whileInView`, `viewport={{ once: true }}`
- Duração padrão: 0.3-0.5s

## Convenções de Commit

```
feat: Add timeline images for journey
fix: Correct music player loading state
style: Update Hero component typography
docs: Add image generation guidelines
```

## Pastas de Conteúdo

### Música
- Local: `/public/musicas/`
- Formato: MP3 (192-320 kbps)
- Metadata: `/public/musicas/musicas.json`

### Fotos
- Local: `/public/fotos/`
- Formato: JPG/PNG (otimizado)
- Metadata: `/public/fotos/fotos.json`

### Vídeos
- Local: `/public/videos/`
- Formato: MP4 (H.264)
- Metadata: `/public/videos/videos.json`

### Imagens de Jornada
- Local: `/public/images/journey/`
- Resolução: 1920x1080px (landscape)
- Nomes: `roots.png`, `voice.png`, `education.png`, etc.

## Performance

1. **Lazy Loading**: Use `loading="lazy"` em imagens
2. **Code Splitting**: Sections são componentes separados
3. **Image Optimization**: Comprima com TinyPNG antes de adicionar
4. **Bundle Size**: Monitore com Vite build

## Acessibilidade (a11y)

- Use atributos `alt` em todas as imagens
- Contraste de cores: mínimo WCAG AA
- Text-to-speech: Teste com screen readers
- Keyboard navigation: Todos os botões devem ser acessíveis
