import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, Download, Lock, Music2, Clock, Volume2, VolumeX } from 'lucide-react';
import RevealOnScroll from '../components/RevealOnScroll';

interface Track {
  id: number;
  title: string;
  filename: string;
  duration: string;
  theme: string;
  description: string;
  lyrics?: string;
}

// Carregar músicas do JSON
const loadTracks = async (): Promise<Track[]> => {
  try {
    const response = await fetch('/musicas/musicas.json');
    const data = await response.json();
    return data.tracks;
  } catch (error) {
    console.error('Erro ao carregar músicas:', error);
    return [];
  }
};

export default function MusicPlayer() {
  const [tracks, setTracks] = useState<Track[]>([]);
  const [currentTrack, setCurrentTrack] = useState<Track | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.7);
  const [isMuted, setIsMuted] = useState(false);
  const [hasDonated] = useState(false);
  const [showLyrics, setShowLyrics] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Carregar músicas ao montar
  useEffect(() => {
    setIsLoading(true);
    setError(null);
    loadTracks()
      .then(setTracks)
      .catch(err => {
        setError('Erro ao carregar músicas. Verifique se o arquivo musicas.json existe.');
        console.error(err);
      })
      .finally(() => setIsLoading(false));
  }, []);

  // Atualizar progresso do áudio
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateProgress = () => {
      setProgress(audio.currentTime);
      setDuration(audio.duration || 0);
    };

    const handleEnded = () => {
      setIsPlaying(false);
      setProgress(0);
    };

    audio.addEventListener('timeupdate', updateProgress);
    audio.addEventListener('loadedmetadata', updateProgress);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', updateProgress);
      audio.removeEventListener('loadedmetadata', updateProgress);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [currentTrack]);

  const handlePlay = async (track: Track) => {
    if (currentTrack?.id === track.id) {
      if (isPlaying) {
        audioRef.current?.pause();
        setIsPlaying(false);
      } else {
        await audioRef.current?.play();
        setIsPlaying(true);
      }
    } else {
      setCurrentTrack(track);
      setIsPlaying(true);
      setProgress(0);
      
      // Criar novo elemento de áudio
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = `/musicas/${track.filename}`;
        audioRef.current.volume = isMuted ? 0 : volume;
        try {
          await audioRef.current.play();
        } catch (error) {
          console.error('Erro ao tocar:', error);
          setIsPlaying(false);
        }
      }
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = Number(e.target.value);
    if (audioRef.current) {
      audioRef.current.currentTime = newTime;
      setProgress(newTime);
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = Number(e.target.value);
    setVolume(newVolume);
    if (audioRef.current) {
      audioRef.current.volume = newVolume;
    }
    setIsMuted(newVolume === 0);
  };

  const toggleMute = () => {
    if (audioRef.current) {
      if (isMuted) {
        audioRef.current.volume = volume;
        setIsMuted(false);
      } else {
        audioRef.current.volume = 0;
        setIsMuted(true);
      }
    }
  };

  const formatTime = (seconds: number) => {
    if (isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <section id="musicas" className="py-20 md:py-32 bg-white">
      {/* Elemento de áudio escondido */}
      <audio ref={audioRef} preload="metadata" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <RevealOnScroll className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 bg-[#4A7C2C]/20 text-[#2D5016] text-sm font-semibold rounded-full mb-4">
            Repositório Musical
          </span>
          <h2 className="section-title">Música com Utilidade Social</h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            Cada canção é um manual de desenvolvimento nacional. 
            As letras não eram apenas música, eram "relatórios sociais" em forma de canção.
          </p>
        </RevealOnScroll>

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Track List */}
          <RevealOnScroll className="lg:col-span-3" direction="left">
            <div className="bg-[#F5F5F5] rounded-2xl p-6">
              <h3 className="text-lg font-bold text-[#2C2C2C] mb-6 flex items-center gap-2">
                <Music2 className="w-5 h-5 text-[#2D5016]" />
                Lista de Faixas
                <span className="ml-auto text-sm font-normal text-[#5A5A5A]">
                  {tracks.length} músicas
                </span>
              </h3>
              
              {isLoading ? (
                <div className="text-center py-12 text-[#5A5A5A]">
                  <div className="inline-block w-8 h-8 border-4 border-[#2D5016]/20 border-t-[#2D5016] rounded-full animate-spin mb-4" />
                  <p>Carregando músicas...</p>
                </div>
              ) : error ? (
                <div className="text-center py-12 text-red-600">
                  <Music2 className="w-12 h-12 mx-auto mb-4 opacity-30" />
                  <p>{error}</p>
                </div>
              ) : tracks.length === 0 ? (
                <div className="text-center py-12 text-[#5A5A5A]">
                  <Music2 className="w-12 h-12 mx-auto mb-4 opacity-30" />
                  <p>Nenhuma música carregada ainda.</p>
                  <p className="text-sm mt-2">
                    Adicione arquivos MP3 na pasta <code className="bg-gray-200 px-2 py-1 rounded">public/musicas/</code>
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {tracks.map((track, index) => (
                    <motion.div
                      key={track.id}
                      className={`group relative bg-white rounded-xl p-4 cursor-pointer transition-all duration-300 ${
                        currentTrack?.id === track.id
                          ? 'ring-2 ring-[#F4C430] shadow-lg'
                          : 'hover:shadow-md'
                      }`}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      onClick={() => handlePlay(track)}
                    >
                      <div className="flex items-center gap-4">
                        {/* Play Button */}
                        <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                          currentTrack?.id === track.id && isPlaying
                            ? 'bg-[#F4C430]'
                            : 'bg-[#2D5016] group-hover:bg-[#4A7C2C]'
                        }`}>
                          {currentTrack?.id === track.id && isPlaying ? (
                            <Pause className="w-4 h-4 text-[#2C2C2C]" />
                          ) : (
                            <Play className="w-4 h-4 text-white ml-0.5" />
                          )}
                        </div>

                        {/* Track Info */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <h4 className="font-semibold text-[#2C2C2C] truncate">
                              {track.title}
                            </h4>
                            <span className="flex-shrink-0 px-2 py-0.5 text-xs bg-[#F4C430]/20 text-[#2D5016] rounded-full">
                              {track.theme}
                            </span>
                          </div>
                          <p className="text-sm text-[#5A5A5A] truncate">
                            {track.description}
                          </p>
                        </div>

                        {/* Duration */}
                        <div className="flex items-center gap-1 text-sm text-[#5A5A5A]">
                          <Clock className="w-4 h-4" />
                          {currentTrack?.id === track.id && duration > 0
                            ? formatTime(duration)
                            : track.duration}
                        </div>
                      </div>

                      {/* Progress Bar (when playing) */}
                      {currentTrack?.id === track.id && (
                        <div className="mt-3">
                          <input
                            type="range"
                            min={0}
                            max={duration || 1}
                            value={progress}
                            onChange={handleSeek}
                            className="w-full h-1 bg-gray-200 rounded-full appearance-none cursor-pointer accent-[#F4C430]"
                            onClick={(e) => e.stopPropagation()}
                          />
                          <div className="flex justify-between text-xs text-[#5A5A5A] mt-1">
                            <span>{formatTime(progress)}</span>
                            <span>{formatTime(duration)}</span>
                          </div>
                        </div>
                      )}
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </RevealOnScroll>

          {/* Player Visualization */}
          <RevealOnScroll className="lg:col-span-2" direction="right">
            <div className="bg-gradient-to-br from-[#2D5016] to-[#4A7C2C] rounded-2xl p-8 text-white sticky top-24">
              {/* Vinyl Record Animation */}
              <div className="relative w-48 h-48 mx-auto mb-8">
                <motion.div
                  className="w-full h-full rounded-full bg-black shadow-2xl flex items-center justify-center"
                  animate={isPlaying ? { rotate: 360 } : { rotate: 0 }}
                  transition={isPlaying ? { duration: 3, repeat: Infinity, ease: 'linear' } : {}}
                >
                  {/* Record Grooves */}
                  <div className="absolute inset-2 rounded-full border border-gray-800" />
                  <div className="absolute inset-4 rounded-full border border-gray-800" />
                  <div className="absolute inset-6 rounded-full border border-gray-800" />
                  <div className="absolute inset-8 rounded-full border border-gray-800" />
                  
                  {/* Label */}
                  <div className="w-20 h-20 rounded-full bg-[#F4C430] flex items-center justify-center">
                    <div className="w-3 h-3 rounded-full bg-black" />
                  </div>
                </motion.div>

                {/* Album Cover Overlay */}
                <AnimatePresence>
                  {currentTrack && (
                    <motion.div
                      className="absolute inset-0 rounded-full overflow-hidden"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                    >
                      <img
                        src="/images/album-cover.jpg"
                        alt="Album Cover"
                        className="w-full h-full object-cover"
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Track Info */}
              <div className="text-center mb-6">
                <AnimatePresence mode="wait">
                  {currentTrack ? (
                    <motion.div
                      key={currentTrack.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                    >
                      <h4 className="text-xl font-bold mb-1">{currentTrack.title}</h4>
                      <p className="text-white/70">{currentTrack.theme}</p>
                    </motion.div>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                    >
                      <h4 className="text-xl font-bold mb-1">Selecione uma faixa</h4>
                      <p className="text-white/70">Clique para reproduzir</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Volume Control */}
              {currentTrack && (
                <div className="flex items-center gap-3 mb-4">
                  <button onClick={toggleMute} className="text-white/70 hover:text-white">
                    {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                  </button>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.1}
                    value={isMuted ? 0 : volume}
                    onChange={handleVolumeChange}
                    className="flex-1 h-1 bg-white/30 rounded-full appearance-none cursor-pointer accent-white"
                  />
                </div>
              )}

              {/* Lyrics Toggle */}
              {currentTrack?.lyrics && (
                <button
                  onClick={() => setShowLyrics(!showLyrics)}
                  className="w-full mb-4 py-2 text-sm text-white/70 hover:text-white border border-white/30 rounded-lg hover:bg-white/10 transition-colors"
                >
                  {showLyrics ? 'Ocultar' : 'Ver'} Letra
                </button>
              )}

              {/* Lyrics */}
              <AnimatePresence>
                {showLyrics && currentTrack?.lyrics && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="bg-white/10 rounded-xl p-4 mb-4 max-h-40 overflow-y-auto">
                      <p className="text-sm text-white/80 whitespace-pre-line italic">
                        {currentTrack.lyrics}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Download CTA */}
              <div className="bg-white/10 rounded-xl p-4">
                <div className="flex items-center gap-3 mb-3">
                  {hasDonated ? (
                    <Download className="w-5 h-5 text-[#F4C430]" />
                  ) : (
                    <Lock className="w-5 h-5 text-white/50" />
                  )}
                  <span className="font-semibold">
                    {hasDonated ? 'Download Disponível' : 'Download Bloqueado'}
                  </span>
                </div>
                <p className="text-sm text-white/70 mb-4">
                  {hasDonated
                    ? 'Obrigado pela sua contribuição! O álbum completo está disponível para download.'
                    : 'Contribua para desbloquear o download completo do álbum e apoiar a legalização da fundação.'}
                </p>
                <a
                  href="#doar"
                  className={`w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg font-semibold transition-all duration-300 ${
                    hasDonated
                      ? 'bg-[#F4C430] text-[#2C2C2C] hover:bg-[#e5b52a]'
                      : 'bg-white/20 text-white hover:bg-white/30'
                  }`}
                >
                  {hasDonated ? (
                    <>
                      <Download className="w-4 h-4" />
                      Baixar Álbum
                    </>
                  ) : (
                    'Contribuir para Desbloquear'
                  )}
                </a>
              </div>
            </div>
          </RevealOnScroll>
        </div>

        {/* Upload Instructions */}
        <RevealOnScroll className="mt-12" delay={0.3}>
          <div className="bg-[#F5F5F5] rounded-2xl p-6">
            <h4 className="font-bold text-[#2C2C2C] mb-4 flex items-center gap-2">
              <Music2 className="w-5 h-5 text-[#2D5016]" />
              Como Adicionar Músicas
            </h4>
            <div className="grid md:grid-cols-3 gap-4 text-sm">
              <div className="bg-white rounded-xl p-4">
                <div className="w-8 h-8 bg-[#2D5016] text-white rounded-full flex items-center justify-center font-bold mb-3">1</div>
                <p className="text-[#5A5A5A]">
                  Converta suas músicas para formato <strong>MP3</strong> (taxa de bits recomendada: 192-320 kbps)
                </p>
              </div>
              <div className="bg-white rounded-xl p-4">
                <div className="w-8 h-8 bg-[#4A7C2C] text-white rounded-full flex items-center justify-center font-bold mb-3">2</div>
                <p className="text-[#5A5A5A]">
                  Coloque os arquivos na pasta <code className="bg-gray-100 px-1 rounded">public/musicas/</code>
                </p>
              </div>
              <div className="bg-white rounded-xl p-4">
                <div className="w-8 h-8 bg-[#F4C430] text-[#2C2C2C] rounded-full flex items-center justify-center font-bold mb-3">3</div>
                <p className="text-[#5A5A5A]">
                  Atualize o arquivo <code className="bg-gray-100 px-1 rounded">musicas.json</code> com os metadados
                </p>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
