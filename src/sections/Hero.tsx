import { motion } from 'framer-motion';
import { ChevronDown, Play } from 'lucide-react';

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-bg.jpg"
          alt="Campos verdes de Moçambique"
          className="w-full h-full object-cover"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
        {/* Eyebrow */}
        <motion.p
          className="text-[#F4C430] text-sm md:text-base font-semibold tracking-widest uppercase mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Fundação Verdes Campos
        </motion.p>

        {/* Main Title */}
        <motion.h1
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          A Música que Construiu Uma Nação{' '}
          <span className="text-[#F4C430]">Agora Precisa de Você</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          Há 40 anos, um jovem de cerca de 25 anos compôs "Verdes Campos".
          Hoje, precisamos legalizar o seu legado.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <a
            href="#doar"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#F4C430] text-[#2C2C2C] font-bold rounded-lg transition-all duration-300 hover:bg-[#e5b52a] hover:scale-105 hover:shadow-xl"
          >
            Contribua Agora
          </a>
          <a
            href="#timeline"
            className="inline-flex items-center gap-2 px-8 py-4 border-2 border-white text-white font-semibold rounded-lg transition-all duration-300 hover:bg-white/10 hover:scale-105 group"
          >
            <Play className="w-5 h-5 group-hover:scale-110 transition-transform" />
            Conheça a História
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div
          className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <div className="text-center">
            <p className="text-3xl md:text-4xl font-bold text-[#F4C430]">40+</p>
            <p className="text-sm text-white/70 mt-1">Anos de Legado</p>
          </div>
          <div className="text-center">
            <p className="text-3xl md:text-4xl font-bold text-[#F4C430]">6</p>
            <p className="text-sm text-white/70 mt-1">Obras Primas</p>
          </div>
          <div className="text-center">
            <p className="text-3xl md:text-4xl font-bold text-[#F4C430]">11</p>
            <p className="text-sm text-white/70 mt-1">Províncias</p>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        <a
          href="#timeline"
          className="flex flex-col items-center text-white/70 hover:text-white transition-colors"
        >
          <span className="text-xs mb-2">Descer</span>
          <ChevronDown className="w-6 h-6 animate-bounce-slow" />
        </a>
      </motion.div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />
    </section>
  );
}
