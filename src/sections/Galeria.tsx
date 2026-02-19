import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, X, ChevronLeft, ChevronRight, Image as ImageIcon, FileText } from 'lucide-react';
import RevealOnScroll from '../components/RevealOnScroll';

interface Foto {
  id: number;
  filename: string;
  title: string;
  description: string;
  ano?: string;
  categoria: string;
  tipo?: string;
}

interface FotosData {
  galeria: Foto[];
  documentos: Foto[];
}

export default function Galeria() {
  const [fotos, setFotos] = useState<FotosData>({ galeria: [], documentos: [] });
  const [selectedFoto, setSelectedFoto] = useState<Foto | null>(null);
  const [activeTab, setActiveTab] = useState<'galeria' | 'documentos'>('galeria');
  const [selectedCategoria, setSelectedCategoria] = useState<string>('todas');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setIsLoading(true);
    setError(null);
    fetch('/fotos/fotos.json')
      .then(res => {
        if (!res.ok) throw new Error('Falha ao carregar fotos');
        return res.json();
      })
      .then(setFotos)
      .catch(err => {
        setError('Erro ao carregar galeria de fotos.');
        console.error(err);
      })
      .finally(() => setIsLoading(false));
  }, []);

  const currentFotos = activeTab === 'galeria' ? fotos.galeria : fotos.documentos;
  
  const filteredFotos = selectedCategoria === 'todas' 
    ? currentFotos 
    : currentFotos.filter(f => f.categoria === selectedCategoria);

  const categorias = ['todas', ...new Set(currentFotos.map(f => f.categoria))];

  const navigateFoto = (direction: 'prev' | 'next') => {
    if (!selectedFoto) return;
    const currentIndex = filteredFotos.findIndex(f => f.id === selectedFoto.id);
    const newIndex = direction === 'prev' 
      ? (currentIndex - 1 + filteredFotos.length) % filteredFotos.length
      : (currentIndex + 1) % filteredFotos.length;
    setSelectedFoto(filteredFotos[newIndex]);
  };

  return (
    <section id="galeria" className="py-20 md:py-32 bg-gradient-to-b from-[#F5F5F5] to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <RevealOnScroll className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 bg-[#2D5016]/10 text-[#2D5016] text-sm font-semibold rounded-full mb-4">
            Memória Visual
          </span>
          <h2 className="section-title">Galeria de Fotos</h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            Imagens que contam a história de Pedro Afonso Machado e a trajetória 
            da Fundação Verdes Campos.
          </p>
        </RevealOnScroll>

        {/* Tabs */}
        <RevealOnScroll className="flex justify-center gap-4 mb-8">
          <button
            onClick={() => setActiveTab('galeria')}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all ${
              activeTab === 'galeria'
                ? 'bg-[#2D5016] text-white'
                : 'bg-white text-[#5A5A5A] hover:bg-gray-100'
            }`}
          >
            <ImageIcon className="w-5 h-5" />
            Galeria
          </button>
          <button
            onClick={() => setActiveTab('documentos')}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all ${
              activeTab === 'documentos'
                ? 'bg-[#2D5016] text-white'
                : 'bg-white text-[#5A5A5A] hover:bg-gray-100'
            }`}
          >
            <FileText className="w-5 h-5" />
            Documentos
          </button>
        </RevealOnScroll>

        {/* Category Filter (only for gallery) */}
        {activeTab === 'galeria' && categorias.length > 1 && (
          <RevealOnScroll className="flex flex-wrap justify-center gap-2 mb-8">
            {categorias.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategoria(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium capitalize transition-all ${
                  selectedCategoria === cat
                    ? 'bg-[#F4C430] text-[#2C2C2C]'
                    : 'bg-white text-[#5A5A5A] hover:bg-gray-100 border border-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </RevealOnScroll>
        )}

        {/* Loading State */}
        {isLoading && (
          <div className="text-center py-16">
            <div className="inline-block w-8 h-8 border-4 border-[#2D5016]/20 border-t-[#2D5016] rounded-full animate-spin mb-4" />
            <p className="text-[#5A5A5A]">Carregando galeria...</p>
          </div>
        )}

        {/* Error State */}
        {error && !isLoading && (
          <div className="text-center py-16 text-red-600">
            <Camera className="w-16 h-16 mx-auto mb-4 opacity-30" />
            <p>{error}</p>
          </div>
        )}

        {/* Photos Grid */}
        {!isLoading && !error && (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredFotos.map((foto, index) => (
            <motion.div
              key={foto.id}
              className="group relative aspect-square bg-gray-200 rounded-xl overflow-hidden cursor-pointer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => setSelectedFoto(foto)}
            >
              <img
                src={`/fotos/${activeTab}/${foto.filename}`}
                alt={foto.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = '/images/album-cover.jpg';
                }}
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h4 className="text-white font-semibold text-sm">{foto.title}</h4>
                  {foto.ano && (
                    <span className="text-white/70 text-xs">{foto.ano}</span>
                  )}
                </div>
              </div>

              {/* Placeholder if no image */}
              <div className="absolute inset-0 flex items-center justify-center bg-gray-100 -z-10">
                <Camera className="w-12 h-12 text-gray-300" />
              </div>
            </motion.div>
          ))}
        </div>
        )}

        {/* Empty State */}
        {!isLoading && !error && filteredFotos.length === 0 && (
          <div className="text-center py-16">
            <Camera className="w-16 h-16 mx-auto mb-4 text-gray-300" />
            <h3 className="text-lg font-semibold text-[#2C2C2C] mb-2">
              Nenhuma foto encontrada
            </h3>
            <p className="text-[#5A5A5A] mb-4">
              Adicione fotos na pasta <code className="bg-gray-100 px-2 py-1 rounded">public/fotos/{activeTab}/</code>
            </p>
          </div>
        )}

        {/* Upload Instructions */}
        <RevealOnScroll className="mt-12" delay={0.3}>
          <div className="bg-[#F5F5F5] rounded-2xl p-6">
            <h4 className="font-bold text-[#2C2C2C] mb-4 flex items-center gap-2">
              <Camera className="w-5 h-5 text-[#2D5016]" />
              Como Adicionar Fotos
            </h4>
            <div className="grid md:grid-cols-3 gap-4 text-sm">
              <div className="bg-white rounded-xl p-4">
                <div className="w-8 h-8 bg-[#2D5016] text-white rounded-full flex items-center justify-center font-bold mb-3">1</div>
                <p className="text-[#5A5A5A]">
                  Prepare suas imagens em formato <strong>JPG</strong> ou <strong>PNG</strong> (tamanho recomendado: 1200x800px)
                </p>
              </div>
              <div className="bg-white rounded-xl p-4">
                <div className="w-8 h-8 bg-[#4A7C2C] text-white rounded-full flex items-center justify-center font-bold mb-3">2</div>
                <p className="text-[#5A5A5A]">
                  Coloque na pasta <code className="bg-gray-100 px-1 rounded">public/fotos/galeria/</code> ou <code className="bg-gray-100 px-1 rounded">documentos/</code>
                </p>
              </div>
              <div className="bg-white rounded-xl p-4">
                <div className="w-8 h-8 bg-[#F4C430] text-[#2C2C2C] rounded-full flex items-center justify-center font-bold mb-3">3</div>
                <p className="text-[#5A5A5A]">
                  Atualize <code className="bg-gray-100 px-1 rounded">fotos.json</code> com título, descrição e ano
                </p>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedFoto && (
          <motion.div
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedFoto(null)}
          >
            {/* Close Button */}
            <button
              className="absolute top-4 right-4 w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors z-10"
              onClick={() => setSelectedFoto(null)}
            >
              <X className="w-6 h-6" />
            </button>

            {/* Navigation */}
            <button
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                navigateFoto('prev');
              }}
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                navigateFoto('next');
              }}
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Image */}
            <motion.div
              className="max-w-5xl max-h-[80vh] mx-4"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={`/fotos/${activeTab}/${selectedFoto.filename}`}
                alt={selectedFoto.title}
                className="max-w-full max-h-[70vh] object-contain rounded-lg"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = '/images/album-cover.jpg';
                }}
              />
              
              {/* Caption */}
              <div className="mt-4 text-center text-white">
                <h3 className="text-xl font-bold">{selectedFoto.title}</h3>
                <p className="text-white/70 mt-1">{selectedFoto.description}</p>
                {selectedFoto.ano && (
                  <span className="inline-block mt-2 px-3 py-1 bg-[#F4C430] text-[#2C2C2C] text-sm font-medium rounded-full">
                    {selectedFoto.ano}
                  </span>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
