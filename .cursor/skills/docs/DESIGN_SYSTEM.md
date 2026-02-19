# Design System - Fundação Verdes Campos

## Paleta de Cores

### Cores Primárias
| Cor | Hex | Uso |
|-----|-----|-----|
| Verde Escuro | #2D5016 | Titles, Accents |
| Verde Claro | #4A7C2E | Secondary accents |
| Ouro | #F4C430 | Highlights, Labels |
| Ouro Escuro | #B8860B | Hover states |

### Cores Neutras
| Cor | Hex | Uso |
|-----|-----|-----|
| Preto Soft | #1A1A1A | Text, H1-H3 |
| Cinza Escuro | #2C2C2C | Footer, Dark sections |
| Cinza Médio | #555555 | Body text |
| Cinza Claro | #FAFAFA | Backgrounds, Sections |
| Branco | #FFFFFF | Cards, Clean areas |

### Cores de Status
| Cor | Hex | Uso |
|-----|-----|-----|
| Sucesso | #10B981 | Success messages |
| Aviso | #F59E0B | Warnings |
| Erro | #EF4444 | Errors |
| Info | #3B82F6 | Information |

## Tipografia

### Fontes
- **Primária**: Sistema padrão (sans-serif)
- **Alternativa**: Serif para títulos elegantes

### Escala
```
H1:  text-6xl   (48px)  - Títulos principais
H2:  text-5xl   (42px)  - Subtítulos seção
H3:  text-4xl   (36px)  - Títulos subsection
H4:  text-3xl   (30px)  - Subtítulos menores
H5:  text-2xl   (24px)  - Cabeçalhos
Body: text-lg   (18px)  - Parágrafo principal
Small: text-base (16px) - Parágrafo secundário
Caption: text-sm (14px) - Labels, captions
```

### Pesos
- **Black**: 900 - Títulos impactantes
- **Bold**: 700 - Subtítulos, destaque
- **Semibold**: 600 - Ênfase em body
- **Normal**: 400 - Parágrafo
- **Light**: 300 - Textos secundários

## Componentes

### Buttons
```tsx
// Primary
<button className="px-8 py-3 bg-[#2D5016] text-white font-bold rounded-lg hover:bg-[#1f3810]">
  Primary
</button>

// Secondary
<button className="px-8 py-3 border-2 border-[#2D5016] text-[#2D5016] font-bold rounded-lg hover:bg-[#2D5016]/10">
  Secondary
</button>

// Ghost
<button className="px-8 py-3 text-[#2D5016] font-bold hover:bg-[#2D5016]/10">
  Ghost
</button>
```

### Cards
```tsx
<div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
  <h3 className="text-2xl font-bold text-[#1A1A1A] mb-4">Title</h3>
  <p className="text-gray-600">Content</p>
</div>
```

### Timeline Items
```tsx
<div className="relative pl-8 pb-12">
  {/* Icon circle */}
  <div className="absolute -left-4 top-2 w-8 h-8 bg-[#F4C430] rounded-full" />
  
  {/* Content */}
  <h3 className="text-2xl font-bold text-[#2D5016]">Title</h3>
  <p className="text-gray-600 mt-2">Description</p>
</div>
```

### Badges
```tsx
<span className="inline-block px-4 py-2 bg-[#F4C430]/10 text-[#7A5C00] text-xs font-black rounded-full border border-[#F4C430]/20">
  Label
</span>
```

## Efeitos e Animações

### Gradientes
```css
/* Verde to Emerald */
from-emerald-600 to-emerald-400

/* Amber/Gold */
from-amber-600 to-amber-400

/* Blue */
from-blue-600 to-blue-400

/* Custom Gold */
from-[#F4C430] to-[#E5B800]
```

### Sombras
```css
/* Soft */
shadow-lg

/* Com cor */
shadow-emerald-500/50
shadow-amber-500/50
shadow-purple-500/50
```

### Transições
```tsx
{/* Fade in on scroll */}
<motion.div
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.6 }}
>
  Content
</motion.div>

{/* Stagger children */}
<motion.div
  variants={{
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }}
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true }}
>
  {/* Children */}
</motion.div>
```

## Layout

### Container
```tsx
<div className="max-w-6xl mx-auto px-6 lg:px-8">
  {/* Content */}
</div>
```

### Section Padding
- Desktop: `py-24 md:py-40`
- Mobile: `py-16 md:py-24`

### Spacing
- xs: 4px
- sm: 8px
- md: 16px
- lg: 24px
- xl: 32px
- 2xl: 48px

## Imagens

### Ratio
- Hero: 16:9 (1920x1080)
- Gallery: 4:3 (1024x768)
- Cards: 1:1 (square)
- Timeline: 16:9 (1920x1080)

### Otimização
- Formato: WebP (com fallback JPG)
- Max size: 500KB (comprimido)
- Lazy load: `loading="lazy"`

## Responsividade

### Breakpoints
| Breakpoint | Min Width |
|-----------|-----------|
| Mobile | 0px (default) |
| sm | 640px |
| md | 768px |
| lg | 1024px |
| xl | 1280px |

### Padrão
```tsx
{/* Mobile first approach */}
<div className="px-4 text-base md:px-8 md:text-lg lg:px-12 lg:text-xl">
  Responsive content
</div>
```
