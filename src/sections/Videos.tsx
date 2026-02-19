import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Play, 
  X, 
  ChevronLeft, 
  ChevronRight, 
  Video as VideoIcon, 
  Clock,
  Filter
} from 'lucide-react';
import RevealOnScroll from '../components/RevealOnScroll';

interface Video {
  id: number;
  title: string;
  filename: string;
  thumbnail: string;
  duration: string;
  description: string;
  theme: string;
  ano?: string;
  categoria: string;
}

const loadVideos = async (): Promise<Video[]> => {
  try {
    const response = await fetch('/videos/videos.json');
    if (!response.ok) throw new Error('Falha ao carregar vídeos');
    const data = await response.json();
    return data.videos || [];
  } catch (error) {
    console.error('Erro ao carregar vídeos:', error);
    return [];
  }
};

export default function Videos() {
  const [videos, setVideos] = useState<Video[]>([]);
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);
  const [selectedCategoria, setSelectedCategoria] = useState<string>('todas');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Carregar vídeos ao montar
  useEffect(() => {
    setIsLoading(true);
    setError(null);
    loadVideos()
      .then(setVideos)
      .catch(err => {
        setError('Erro ao carregar vídeos. Verifique se o arquivo videos.json existe.');
        console.error(err);
      })
      .finally(() => setIsLoading(false));
  }, []);

  const filteredVideos = selectedCategoria === 'todas'
    ? videos
    : videos.filter(v => v.categoria === selectedCategoria);

  const categorias = ['todas', ...new Set(videos.map(v => v.categoria))];

  const navigateVideo = (direction: 'prev' | 'next') => {
    if (!selectedVideo) return;
    const currentIndex = filteredVideos.findIndex(v => v.id === selectedVideo.id);
    const newIndex = direction === 'prev'
      ? (currentIndex - 1 + filteredVideos.length) % filteredVideos.length
      : (currentIndex + 1) % filteredVideos.length;
    setSelectedVideo(filteredVideos[newIndex]);
  };

  return (
    <section id="videos" className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <RevealOnScroll className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 bg-[#2D5016]/10 text-[#2D5016] text-sm font-semibold rounded-full mb-4">
            Conteúdo Audiovisual
          </span>
          <h2 className="section-title">Vídeos e Documentários</h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            Assista a documentários, performances e testemunhos que contam a história 
            de Pedro Afonso Machado e a missão da Fundação Verdes Campos.
          </p>
        </RevealOnScroll>

        {/* Category Filter */}
        {categorias.length > 1 && !isLoading && !error && (
          <RevealOnScroll className="flex flex-wrap justify-center gap-2 mb-8">
            {categorias.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategoria(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium capitalize transition-all flex items-center gap-2 ${
                  selectedCategoria === cat
                    ? 'bg-[#F4C430] text-[#2C2C2C]'
                    : 'bg-white text-[#5A5A5A] hover:bg-gray-100 border border-gray-200'
                }`}
              >
                <Filter className="w-4 h-4" />
                {cat}
              </button>
            ))}
          </RevealOnScroll>
        )}

        {/* Loading State */}
        {isLoading && (
          <div className="text-center py-16">
            <div className="inline-block w-8 h-8 border-4 border-[#2D5016]/20 border-t-[#2D5016] rounded-full animate-spin mb-4" />
            <p className="text-[#5A5A5A]">Carregando vídeos...</p>
          </div>
        )}

        {/* Error State */}
        {error && !isLoading && (
          <div className="text-center py-16 text-red-600">
            <VideoIcon className="w-16 h-16 mx-auto mb-4 opacity-30" />
            <p>{error}</p>
          </div>
        )}

        {/* Videos Grid */}
        {!isLoading && !error && (
          <>
            {filteredVideos.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                {filteredVideos.map((video, index) => (
                  <motion.div
                    key={video.id}
                    className="group relative overflow-hidden rounded-xl cursor-pointer bg-gray-900"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    onClick={() => setSelectedVideo(video)}
                  >
                    {/* Thumbnail */}
                    <div className="relative aspect-video bg-gray-800 overflow-hidden">
                      <img
                        src={`/videos/${video.thumbnail}`}
                        alt={video.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = '/images/album-cover.jpg';
                        }}
                      />

                      {/* Play Button Overlay */}
                      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors flex items-center justify-center">
                        <div className="w-16 h-16 rounded-full bg-[#F4C430] flex items-center justify-center transform transition-transform group-hover:scale-110">
                          <Play className="w-7 h-7 text-[#2C2C2C] ml-1" />
                        </div>
                      </div>

                      {/* Duration Badge */}
                      <div className="absolute bottom-3 right-3 px-3 py-1 bg-black/70 rounded-full text-white text-xs font-semibold flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {video.duration}
                      </div>
                    </div>

                    {/* Video Info */}
                    <div className="p-4 bg-gradient-to-b from-gray-900 to-black">
                      <div className="flex items-start gap-2 mb-2">
                        <h3 className="font-semibold text-white text-sm line-clamp-2 flex-1">
                          {video.title}
                        </h3>
                      </div>
                      <span className="inline-block px-2 py-1 text-xs bg-[#F4C430]/20 text-[#F4C430] rounded-full mb-2">
                        {video.categoria}
                      </span>
                      <p className="text-xs text-gray-400 line-clamp-2">
                        {video.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <VideoIcon className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                <h3 className="text-lg font-semibold text-[#2C2C2C] mb-2">
                  Nenhum vídeo encontrado
                </h3>
                <p className="text-[#5A5A5A]">
                  Adicione vídeos na pasta <code className="bg-gray-100 px-2 py-1 rounded">public/videos/</code>
                </p>
              </div>
            )}
          </>
        )}

        {/* Upload Instructions */}
        {!isLoading && !error && videos.length === 0 && (
          <RevealOnScroll className="mt-12" delay={0.3}>
            <div className="bg-[#F5F5F5] rounded-2xl p-6">
              <h4 className="font-bold text-[#2C2C2C] mb-4 flex items-center gap-2">
                <VideoIcon className="w-5 h-5 text-[#2D5016]" />
                Como Adicionar Vídeos
              </h4>
              <div className="grid md:grid-cols-3 gap-4 text-sm">
                <div className="bg-white rounded-xl p-4">
                  <div className="w-8 h-8 bg-[#2D5016] text-white rounded-full flex items-center justify-center font-bold mb-3">1</div>
                  <p className="text-[#5A5A5A]">
                    Converta seus vídeos para formato <strong>MP4</strong> com codec H.264 (resolução recomendada: 1920x1080)
                  </p>
                </div>
                <div className="bg-white rounded-xl p-4">
                  <div className="w-8 h-8 bg-[#4A7C2C] text-white rounded-full flex items-center justify-center font-bold mb-3">2</div>
                  <p className="text-[#5A5A5A]">
                    Coloque os arquivos e miniaturas na pasta <code className="bg-gray-100 px-1 rounded">public/videos/</code>
                  </p>
                </div>
                <div className="bg-white rounded-xl p-4">
                  <div className="w-8 h-8 bg-[#F4C430] text-[#2C2C2C] rounded-full flex items-center justify-center font-bold mb-3">3</div>
                  <p className="text-[#5A5A5A]">
                    Atualize o arquivo <code className="bg-gray-100 px-1 rounded">videos.json</code> com metadados
                  </p>
                </div>
              </div>
            </div>
          </RevealOnScroll>
        )}
      </div>

      {/* Video Player Modal */}
      <AnimatePresence>
        {selectedVideo && (
          <motion.div
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedVideo(null)}
          >
            {/* Close Button */}
            <button
              className="absolute top-4 right-4 w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors z-10"
              onClick={() => setSelectedVideo(null)}
            >
              <X className="w-6 h-6" />
            </button>

            {/* Navigation */}
            <button
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                navigateVideo('prev');
              }}
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                navigateVideo('next');
              }}
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Video Container */}
            <motion.div
              className="max-w-6xl w-full mx-4 max-h-[90vh]"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="aspect-video bg-black rounded-lg overflow-hidden mb-4 shadow-2xl">
                <video
                  ref={videoRef}
                  controls
                  className="w-full h-full"
                  key={selectedVideo.id}
                >
                  <source src={`/videos/${selectedVideo.filename}`} type="video/mp4" />
                  Seu navegador não suporta reprodução de vídeo.
                </video>
              </div>

              {/* Video Info */}
              <div className="text-center text-white">
                <h3 className="text-2xl font-bold mb-2">{selectedVideo.title}</h3>
                <div className="flex items-center justify-center gap-4 mb-3 flex-wrap">
                  <span className="px-3 py-1 bg-[#F4C430]/20 text-[#F4C430] rounded-full text-sm font-medium">
                    {selectedVideo.categoria}
                  </span>
                  <span className="px-3 py-1 bg-white/10 rounded-full text-sm">
                    {selectedVideo.theme}
                  </span>
                  {selectedVideo.ano && (
                    <span className="px-3 py-1 bg-white/10 rounded-full text-sm">
                      {selectedVideo.ano}
                    </span>
                  )}
                </div>
                <p className="text-white/70 mb-4 max-w-2xl mx-auto">
                  {selectedVideo.description}
                </p>
                <div className="flex items-center justify-center gap-2 text-sm text-white/60">
                  <Clock className="w-4 h-4" />
                  {selectedVideo.duration}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
