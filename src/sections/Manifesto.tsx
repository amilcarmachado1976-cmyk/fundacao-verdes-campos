import { motion } from 'framer-motion';
import { Quote, ArrowRight, Target, Heart, Lightbulb } from 'lucide-react';
import RevealOnScroll from '../components/RevealOnScroll';

export default function Manifesto() {
  return (
    <section id="manifesto" className="py-20 md:py-32 bg-[#2D5016] relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <RevealOnScroll className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 bg-[#F4C430]/20 text-[#F4C430] text-sm font-semibold rounded-full mb-4">
            Nossa Declaração
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            Manifesto do Doador
          </h2>
          <p className="text-xl text-white/80 italic">
            Onde a Palavra se Faz Obra e o Apoio se Faz Justiça
          </p>
        </RevealOnScroll>

        {/* Quote Decoration */}
        <RevealOnScroll className="mb-12" delay={0.2}>
          <div className="flex justify-center">
            <Quote className="w-16 h-16 text-[#F4C430]/30" />
          </div>
        </RevealOnScroll>

        {/* Content Blocks */}
        <div className="space-y-12">
          {/* Block 1 */}
          <RevealOnScroll delay={0.3}>
            <motion.div 
              className="bg-white/10 backdrop-blur-sm rounded-2xl p-8"
              whileHover={{ scale: 1.01 }}
              transition={{ duration: 0.3 }}
            >
              <h3 className="text-xl font-bold text-[#F4C430] mb-4 flex items-center gap-2">
                <Target className="w-5 h-5" />
                O Nosso Ponto de Partida: A Verdade de Pedro Machado
              </h3>
              <div className="text-white/90 space-y-4 leading-relaxed">
                <p>
                  Não estamos apenas a criar uma fundação; estamos a legalizar um legado que sobreviveu:
                </p>
                <ul className="space-y-2 ml-4">
                  <li className="flex items-start gap-2">
                    <span className="text-[#F4C430] mt-1">•</span>
                    <span>À caça humana em Marromeu</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#F4C430] mt-1">•</span>
                    <span>Ao silêncio forçado da era colonial</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#F4C430] mt-1">•</span>
                    <span>Às balas em Macuse</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#F4C430] mt-1">•</span>
                    <span>Às cabalas políticas que o afastaram injustamente</span>
                  </li>
                </ul>
                <p className="font-semibold text-white">
                  Pedro Afonso Machado não é apenas um compositor; é um sobrevivente que, aos cerca de 25 anos,
                  deu a Moçambique um hino de esperança enquanto trabalhava sem salário para ensinar as nossas crianças.
                </p>
              </div>
            </motion.div>
          </RevealOnScroll>

          {/* Block 2 */}
          <RevealOnScroll delay={0.4}>
            <motion.div 
              className="bg-white/10 backdrop-blur-sm rounded-2xl p-8"
              whileHover={{ scale: 1.01 }}
              transition={{ duration: 0.3 }}
            >
              <h3 className="text-xl font-bold text-[#F4C430] mb-4 flex items-center gap-2">
                <Lightbulb className="w-5 h-5" />
                O Paradoxo que Queremos Quebrar
              </h3>
              <div className="text-white/90 space-y-4 leading-relaxed">
                <p className="font-semibold text-white text-lg">
                  Como é possível que o homem que:
                </p>
                <ul className="space-y-2 ml-4">
                  <li className="flex items-start gap-2">
                    <span className="text-[#F4C430] mt-1">→</span>
                    <span>Trabalhou 2 anos como professor sem salário</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#F4C430] mt-1">→</span>
                    <span>Começou limpando casas de banho na EMOPESCA e chegou a Diretor</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#F4C430] mt-1">→</span>
                    <span>Garantiu a qualidade do camarão da Zambézia para o mundo</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#F4C430] mt-1">→</span>
                    <span>Sobreviveu aos ataques em Macuse para proteger a nossa economia</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#F4C430] mt-1">→</span>
                    <span>Serviu como Magistrado com justiça e integridade</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#F4C430] mt-1">→</span>
                    <span>Compôs "Verdes Campos" — a música que o Presidente Samora Machel usou para nos unir</span>
                  </li>
                </ul>
                <p className="text-xl font-bold text-[#F4C430] text-center py-4">
                  ...ainda lute pelo reconhecimento básico dos seus direitos autorais?
                </p>
              </div>
            </motion.div>
          </RevealOnScroll>

          {/* Block 3 - Actions */}
          <RevealOnScroll delay={0.5}>
            <div className="bg-[#F4C430] rounded-2xl p-8">
              <h3 className="text-xl font-bold text-[#2C2C2C] mb-6 flex items-center gap-2">
                <Heart className="w-5 h-5" />
                A Tua Ação Hoje
              </h3>
              
              <div className="grid md:grid-cols-3 gap-6">
                <motion.div 
                  className="bg-white/90 rounded-xl p-6"
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="w-10 h-10 bg-[#2D5016] rounded-full flex items-center justify-center mb-4">
                    <span className="text-white font-bold">1</span>
                  </div>
                  <h4 className="font-bold text-[#2C2C2C] mb-2">Contribuição Efetiva</h4>
                  <p className="text-sm text-[#5A5A5A] mb-4">
                    Via M-Pesa, e-Mola, mKesh ou Conta Bancária, você não está a dar esmola. 
                    Você está investindo no processo jurídico de legalização da Fundação.
                  </p>
                  <span className="inline-block px-3 py-1 bg-[#F4C430] text-[#2C2C2C] text-xs font-semibold rounded-full">
                    Recompensa: Download exclusivo
                  </span>
                </motion.div>

                <motion.div 
                  className="bg-white/90 rounded-xl p-6"
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="w-10 h-10 bg-[#4A7C2C] rounded-full flex items-center justify-center mb-4">
                    <span className="text-white font-bold">2</span>
                  </div>
                  <h4 className="font-bold text-[#2C2C2C] mb-2">Registro Moral</h4>
                  <p className="text-sm text-[#5A5A5A] mb-4">
                    Se hoje a tua condição financeira não permite doação, o teu Registo no Site 
                    é o teu grito de presença.
                  </p>
                  <span className="inline-block px-3 py-1 bg-[#4A7C2C]/20 text-[#2D5016] text-xs font-semibold rounded-full">
                    Apareça no Muro de Honra
                  </span>
                </motion.div>

                <motion.div 
                  className="bg-white/90 rounded-xl p-6"
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="w-10 h-10 bg-[#C1272D] rounded-full flex items-center justify-center mb-4">
                    <span className="text-white font-bold">3</span>
                  </div>
                  <h4 className="font-bold text-[#2C2C2C] mb-2">Incentivo à Composição</h4>
                  <p className="text-sm text-[#5A5A5A] mb-4">
                    Veja exemplos das novas letras. Aprenda como a música pode ser ferramenta 
                    de desenvolvimento.
                  </p>
                  <span className="inline-block px-3 py-1 bg-[#C1272D]/20 text-[#C1272D] text-xs font-semibold rounded-full">
                    Laboratório de IA Verdes Campos
                  </span>
                </motion.div>
              </div>
            </div>
          </RevealOnScroll>

          {/* Final Quote */}
          <RevealOnScroll delay={0.6}>
            <div className="text-center">
              <blockquote className="text-white text-lg md:text-xl italic leading-relaxed max-w-2xl mx-auto">
                "Apoiado com palavras? Agradecemos, mas a palavra não paga as taxas jurídicas. 
                Apoiado com o coração? Honramos, mas o coração precisa de uma estrutura legal."
              </blockquote>
            </div>
          </RevealOnScroll>

          {/* CTA */}
          <RevealOnScroll className="text-center" delay={0.7}>
            <a
              href="#doar"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#F4C430] text-[#2C2C2C] font-bold rounded-lg transition-all duration-300 hover:bg-white hover:scale-105 hover:shadow-xl group"
            >
              Torne-se Parte da História
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
