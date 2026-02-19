# Cursor Commands - Fundação Verdes Campos

## Snippets Úteis

### Novo Componente
```bash
# Criar arquivo: src/components/MyComponent.tsx
import React from 'react';

interface MyComponentProps {
  // Props here
}

const MyComponent: React.FC<MyComponentProps> = ({}) => {
  return (
    <div className="flex items-center justify-center">
      {/* Component content */}
    </div>
  );
};

export default MyComponent;
```

### Nova Seção
```bash
# Criar arquivo: src/sections/MySection.tsx
import { motion } from 'framer-motion';
import { useRef } from 'react';

const MySection = () => {
  return (
    <section id="my-section" className="py-24 md:py-40 bg-white">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-2 bg-[#F4C430]/10 text-[#7A5C00] text-xs font-bold rounded-full mb-4"
          >
            SECTION TITLE
          </motion.div>
          <h2 className="text-4xl md:text-6xl font-black text-[#1A1A1A]">
            Main Heading
          </h2>
        </div>

        {/* Section content */}
        <div className="grid md:grid-cols-2 gap-12">
          {/* Grid items */}
        </div>
      </div>
    </section>
  );
};

export default MySection;
```

### Card Component
```bash
# Reusable card
<div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
  <div className="w-12 h-12 bg-[#F4C430]/20 rounded-lg flex items-center justify-center mb-4">
    <Icon className="w-6 h-6 text-[#F4C430]" />
  </div>
  <h3 className="text-xl font-bold text-[#1A1A1A] mb-2">Card Title</h3>
  <p className="text-gray-600">Card description</p>
</div>
```

### Timeline Item
```bash
# Para adicionar à Timeline
{
  id: 9,
  title: 'New Phase',
  period: 'Year Range',
  description: 'Detailed description here',
  icon: IconComponent,
  color: 'from-[COLOR]-600 to-[COLOR]-400',
  glow: 'shadow-[COLOR]-500/50',
  accent: 'text-[COLOR]-600',
  image: '/images/journey/filename.png'
}
```

### Motion Components
```bash
# Fade in
<motion.div
  initial={{ opacity: 0 }}
  whileInView={{ opacity: 1 }}
  viewport={{ once: true }}
  transition={{ duration: 0.6 }}
/>

# Slide in
<motion.div
  initial={{ opacity: 0, x: -50 }}
  whileInView={{ opacity: 1, x: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.6 }}
/>

# Scale in
<motion.div
  initial={{ opacity: 0, scale: 0.8 }}
  whileInView={{ opacity: 1, scale: 1 }}
  viewport={{ once: true }}
  transition={{ duration: 0.6 }}
/>

# Stagger children
<motion.div
  variants={{
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  }}
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true }}
>
  {items.map((item) => (
    <motion.div key={item.id} variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}>
      {item.content}
    </motion.div>
  ))}
</motion.div>
```

## Desenvolvimento Local

```bash
# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview do build
npm run preview

# Lint
npm run lint

# Type check
npx tsc --noEmit
```

## Adicionar Mídia

### Música
1. Adicionar arquivo em `/public/musicas/novo-musica.mp3`
2. Atualizar `/public/musicas/musicas.json`:
   ```json
   {
     "id": "novo-musica",
     "title": "Título da Música",
     "artist": "Artista",
     "year": 2024,
     "lyrics": "Letras...",
     "cover": "/musicas/covers/novo-musica.jpg",
     "url": "/musicas/novo-musica.mp3",
     "duration": 180
   }
   ```

### Foto
1. Adicionar imagem em `/public/fotos/galeria/foto.jpg`
2. Atualizar `/public/fotos/fotos.json`:
   ```json
   {
     "id": "foto-id",
     "title": "Título da Foto",
     "category": "galeria",
     "year": 2024,
     "image": "/fotos/galeria/foto.jpg",
     "description": "Descrição"
   }
   ```

### Vídeo
1. Adicionar vídeo em `/public/videos/video.mp4`
2. Atualizar `/public/videos/videos.json`:
   ```json
   {
     "id": "video-id",
     "title": "Título do Vídeo",
     "description": "Descrição",
     "thumbnail": "/videos/thumbs/video.jpg",
     "url": "/videos/video.mp4",
     "duration": 300
   }
   ```

## Debugging

### React DevTools
- Instale a extensão do Chrome/Firefox
- Inspecione componentes em tempo real
- Verifique props e state

### Console
```javascript
// Verificar se a imagem existe
console.log(new Image().src = '/images/journey/arquivo.png');

// Debugar objeto
console.table(timelineItems);

// Performance
console.time('label');
// código
console.timeEnd('label');
```

## Performance Tips

1. **Lazy loading**
   ```tsx
   <img loading="lazy" src="..." alt="..." />
   ```

2. **Code splitting**
   ```tsx
   const HeavyComponent = lazy(() => import('./HeavyComponent'));
   ```

3. **Memoization**
   ```tsx
   const MemoComponent = memo(MyComponent);
   ```

4. **useCallback**
   ```tsx
   const handleClick = useCallback(() => {
     // handler
   }, [dependencies]);
   ```

## Úteis Links

- [Tailwind CSS](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion/)
- [shadcn/ui](https://ui.shadcn.com)
- [Lucide Icons](https://lucide.dev)
- [MDN Web Docs](https://developer.mozilla.org)
