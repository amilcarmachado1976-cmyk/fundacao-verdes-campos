import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Target, Users, MapPin } from 'lucide-react';
import AnimatedCounter from '../components/AnimatedCounter';
import RevealOnScroll from '../components/RevealOnScroll';

export default function Termometro() {
  const thermometerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(thermometerRef, { once: true, margin: '-100px' });

  const meta = 500000;
  const arrecadado = 127450;
  const percentual = Math.round((arrecadado / meta) * 100);
  const apoiadores = 234;
  const provincias = 11;

  // Generate bricks for visualization
  const totalBricks = 50;
  const filledBricks = Math.round((percentual / 100) * totalBricks);

  return (
    <section className="py-20 md:py-32 bg-gradient-to-b from-[#F5F5F5] to-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <RevealOnScroll className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 bg-[#C1272D]/10 text-[#C1272D] text-sm font-semibold rounded-full mb-4">
            Transparência Total
          </span>
          <h2 className="section-title">Termômetro da Justiça</h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            Cada contribuição é um tijolo na construção desta fundação. 
            Acompanhe em tempo real o progresso da legalização.
          </p>
        </RevealOnScroll>

        {/* Thermometer Visualization */}
        <RevealOnScroll className="mb-16" delay={0.2}>
          <div ref={thermometerRef} className="bg-white rounded-3xl shadow-xl p-8 md:p-12">
            <div className="flex flex-col md:flex-row items-center gap-8">
              {/* Thermometer Graphic */}
              <div className="relative w-full md:w-32">
                <div className="h-64 md:h-80 bg-gray-200 rounded-full overflow-hidden relative">
                  {/* Fill */}
                  <motion.div
                    className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#2D5016] via-[#4A7C2C] to-[#F4C430] rounded-b-full"
                    initial={{ height: 0 }}
                    animate={isInView ? { height: `${percentual}%` } : {}}
                    transition={{ duration: 1.5, ease: 'easeOut' }}
                  />
                  
                  {/* Bulb */}
                  <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-20 h-20 bg-[#C1272D] rounded-full flex items-center justify-center shadow-lg">
                    <span className="text-white font-bold text-lg">{percentual}%</span>
                  </div>
                </div>
              </div>

              {/* Progress Info */}
              <div className="flex-1 text-center md:text-left">
                <div className="mb-8">
                  <p className="text-sm text-[#5A5A5A] mb-2">Meta para Legalização</p>
                  <p className="text-4xl md:text-5xl font-bold text-[#2D5016]">
                    <AnimatedCounter end={meta} prefix="" suffix=" MT" />
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-6 mb-8">
                  <div className="bg-[#F5F5F5] rounded-xl p-4">
                    <p className="text-sm text-[#5A5A5A] mb-1">Arrecadado</p>
                    <p className="text-2xl md:text-3xl font-bold text-[#4A7C2C]">
                      <AnimatedCounter end={arrecadado} prefix="" suffix=" MT" />
                    </p>
                  </div>
                  <div className="bg-[#F5F5F5] rounded-xl p-4">
                    <p className="text-sm text-[#5A5A5A] mb-1">Faltam</p>
                    <p className="text-2xl md:text-3xl font-bold text-[#C1272D]">
                      <AnimatedCounter end={meta - arrecadado} prefix="" suffix=" MT" />
                    </p>
                  </div>
                </div>

                {/* Brick Wall Visualization */}
                <div>
                  <p className="text-sm text-[#5A5A5A] mb-3">
                    Cada tijolo representa 10.000 MT
                  </p>
                  <div className="flex flex-wrap gap-1 justify-center md:justify-start">
                    {Array.from({ length: totalBricks }).map((_, i) => (
                      <motion.div
                        key={i}
                        className={`w-6 h-4 rounded-sm ${
                          i < filledBricks
                            ? 'bg-gradient-to-r from-[#2D5016] to-[#4A7C2C]'
                            : 'bg-gray-200'
                        }`}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={isInView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ delay: i * 0.03, duration: 0.3 }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </RevealOnScroll>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          <RevealOnScroll delay={0.3}>
            <motion.div 
              className="bg-white rounded-2xl p-6 shadow-lg text-center hover:shadow-xl transition-shadow"
              whileHover={{ y: -4 }}
            >
              <div className="w-14 h-14 bg-[#F4C430]/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="w-7 h-7 text-[#F4C430]" />
              </div>
              <p className="text-4xl font-bold text-[#2D5016] mb-2">
                <AnimatedCounter end={percentual} suffix="%" />
              </p>
              <p className="text-[#5A5A5A]">Da meta alcançada</p>
            </motion.div>
          </RevealOnScroll>

          <RevealOnScroll delay={0.4}>
            <motion.div 
              className="bg-white rounded-2xl p-6 shadow-lg text-center hover:shadow-xl transition-shadow"
              whileHover={{ y: -4 }}
            >
              <div className="w-14 h-14 bg-[#4A7C2C]/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-7 h-7 text-[#4A7C2C]" />
              </div>
              <p className="text-4xl font-bold text-[#2D5016] mb-2">
                <AnimatedCounter end={apoiadores} />
              </p>
              <p className="text-[#5A5A5A]">Apoiadores registrados</p>
            </motion.div>
          </RevealOnScroll>

          <RevealOnScroll delay={0.5}>
            <motion.div 
              className="bg-white rounded-2xl p-6 shadow-lg text-center hover:shadow-xl transition-shadow"
              whileHover={{ y: -4 }}
            >
              <div className="w-14 h-14 bg-[#2D5016]/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-7 h-7 text-[#2D5016]" />
              </div>
              <p className="text-4xl font-bold text-[#2D5016] mb-2">
                <AnimatedCounter end={provincias} />
              </p>
              <p className="text-[#5A5A5A]">Províncias representadas</p>
            </motion.div>
          </RevealOnScroll>
        </div>

        {/* CTA */}
        <RevealOnScroll className="text-center mt-12" delay={0.6}>
          <a
            href="#doar"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#F4C430] text-[#2C2C2C] font-bold rounded-lg transition-all duration-300 hover:bg-[#e5b52a] hover:scale-105 hover:shadow-xl"
          >
            Seja um Tijolo nesta Fundação
          </a>
        </RevealOnScroll>
      </div>
    </section>
  );
}
