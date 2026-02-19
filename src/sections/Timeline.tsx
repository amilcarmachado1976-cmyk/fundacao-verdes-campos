import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  TreePine,
  Guitar,
  BookOpen,
  Fish,
  Shield,
  Scale,
  Cog,
  Music
} from 'lucide-react';

// Images are located in /public/images/journey/

const timelineItems = [
  {
    id: 1,
    title: 'Raízes e Tradição',
    period: '1957 - Infância',
    description: 'Nascido em Marromeu, Sofala. Cresceu entre a tradição oral africana e a educação colonial. Filho de Pedro Andissene Machado e Maria Florinda Serrão de Sousa. Fugindo em corridas nos canaviais, sobreviveu as caçadas dos capangas do Magnata da Companhia Cena Suger que caçava crianças para sua sogra canibal.',
    icon: TreePine,
    color: 'from-emerald-600 to-emerald-400',
    glow: 'shadow-emerald-500/50',
    accent: 'text-emerald-600',
    image: '/images/journey/roots.png'
  },
  {
    id: 2,
    title: 'A Descoberta da Voz',
    period: 'Juventude',
    description: 'Aprendeu guitarra com o primo Inácio de Sousa, após recusa dos irmãos que já tocavam em bandas musicais. Participou de concursos musicais promovidos por Graça Serrano e Helena Sunipa em Quelimane, impressionando com sua habilidade de cantar em changane sem ser falante da lingua.',
    icon: Guitar,
    color: 'from-amber-600 to-amber-400',
    glow: 'shadow-amber-500/50',
    accent: 'text-amber-600',
    image: '/images/journey/voice.png'
  },
  {
    id: 3,
    title: 'Formação e Educação',
    period: '1966 - 1989',
    description: 'Iniciou os estudos em 1966 na Escola Primária de Posto Campo já com 9 anos de idade, de 1970 a 1974 fez o ciclo preparatório em Quelimane, de 1975 a 1978 Ensino Secudário na Escola Secudária 25 de Setembro em Quelimane. Foi Professor de Biologia por imposição do regime pós-independência lecionando por 2 anos sem salário. Em 1989 interrompeu a Formação na 10ª Classe por razões familiares, mas o conhecimento e expertize continuaram a ser sua base de formação.',
    icon: BookOpen,
    color: 'from-blue-600 to-blue-400',
    glow: 'shadow-blue-500/50',
    accent: 'text-blue-600',
    image: '/images/journey/education.png'
  },
  {
    id: 4,
    title: 'Serviço ao Estado',
    period: 'Anos 80',
    description: 'De serviços básicos à Direção da EMOPESCA. Uma ascensão meteórica baseada no rigor e competência (desde a limpeza de casas de banho progrediu para Chefe da Secção de Pessoal, Chefe da Secção de Estatistica, Chefe da Secção de Pesca de Pequena Escala, Director do Combinado Pesqueiro do Supinho, Director da EMOPESCA), garantindo o reconhecimento internacional da qualidade do camarão da Zambézia pela neutralização de ilicitudes no sector pesqueiro o que lhe custou atentados a integridade fisica e cabalas.',
    icon: Fish,
    color: 'from-cyan-600 to-cyan-400',
    glow: 'shadow-cyan-500/50',
    accent: 'text-cyan-600',
    image: '/images/journey/service.png'
  },
  {
    id: 5,
    title: 'Sobrevivendo em Macuse',
    period: 'Guerra Civil',
    description: 'Um episódio de coragem: escondido no rio com quatro soldados sobreviveu junto de giboia e cão vadio atrrorizados pelo terrivel ataque surpreza da RENAMO que cercou a região massacrando os recrutas no quartel... coordenou com genialidade a comunicação para aprovação do uso de artilharia B11 e o apoio aéreo que salvou os soldados tendo escapado de um grupo de guerrilheiros tinha a missão de captura-lo para as bases da RENAMO.',
    icon: Shield,
    color: 'from-red-600 to-red-400',
    glow: 'shadow-red-500/50',
    accent: 'text-red-700',
    image: '/images/journey/survival.png'
  },
  {
    id: 6,
    title: 'Magistrado e Integridade',
    period: 'Anos 90',
    description: 'Juiz Eleito e Diretor Municipal em Nacala tanto no Governo Municipal da FRELIMO como da RENAMO. Um pilar de neutralidade política e justiça, servindo ao povo acima de ideologias partidárias, o que também custou-lhe cabalas politicas e administrativas com um afastamento até hoje não esclarecido.',
    icon: Scale,
    color: 'from-purple-600 to-purple-400',
    glow: 'shadow-purple-500/50',
    accent: 'text-purple-600',
    image: '/images/journey/integrity.png'
  },
  {
    id: 7,
    title: 'Empreendedor do Povo',
    period: 'Anos 2000',
    description: 'Comércio, logística e mineração. Criou soluções de transporte e desenvolvimento econômico, focando sempre na soberania e progresso de Moçambique.',
    icon: Cog,
    color: 'from-gray-700 to-gray-500',
    glow: 'shadow-gray-600/50',
    accent: 'text-gray-700',
    image: '/images/journey/entrepreneur.svg'
  },
  {
    id: 8,
    title: 'Pastor e Compositor',
    period: 'Legado Espiritual',
    description: 'Compositor de "Verdes Campos" e outros hinos de desenvolvimento nacional. Aos 23 anos já era o "Génio da Observação", aliando fé e arte para transformar vidas.',
    icon: Music,
    color: 'from-[#F4C430] to-[#E5B800]',
    glow: 'shadow-yellow-400/50',
    accent: 'text-[#B8860B]',
    image: '/images/journey/legacy.svg'
  }
];

function TimelineItem({ item, index }: { item: typeof timelineItems[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const Icon = item.icon;
  const isLeft = index % 2 === 0;

  return (
    <motion.div
      ref={ref}
      className={`relative flex items-center gap-6 md:gap-12 ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
        } flex-col`}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Content Card with Glassmorphism */}
      <div className={`flex-1 w-full ${isLeft ? 'md:text-right' : 'md:text-left'} text-center`}>
        <div className="group relative bg-white/70 backdrop-blur-md rounded-3xl p-6 md:p-8 border border-white/40 shadow-[0_8px_32px_rgba(0,0,0,0.06)] hover:shadow-[0_20px_48px_rgba(0,0,0,0.12)] transition-all duration-500 overflow-hidden">
          {/* Subtle Background Accent */}
          <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-[0.03] transition-opacity duration-500 rounded-3xl`} />

          {/* Milestone Image */}
          <div className="relative w-full h-48 mb-6 overflow-hidden rounded-2xl border border-gray-100/50 bg-[#F0F4E8]">
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#2D5016]/20 to-transparent pointer-events-none" />
          </div>

          <div className={`inline-flex items-center px-4 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase mb-4 ${item.accent} bg-gray-50/80 border border-gray-100`}>
            {item.period}
          </div>

          <h3 className="text-2xl font-black text-[#1A1A1A] mb-3 tracking-tight group-hover:translate-x-1 transition-transform duration-300">
            {item.title}
          </h3>

          <p className="text-[#4A4A4A] text-[15px] leading-relaxed font-medium">
            {item.description}
          </p>
        </div>
      </div>


      {/* Icon with Advanced Glow and Gradient */}
      <div className="relative z-10 flex-shrink-0 flex items-center justify-center">
        {/* Connection Line Circle Background */}
        <div className="absolute w-24 h-24 bg-white/50 rounded-full blur-2xl -z-10 group-hover:scale-125 transition-transform duration-500" />

        <motion.div
          className={`w-16 h-16 bg-gradient-to-br ${item.color} rounded-2xl flex items-center justify-center shadow-2xl ${item.glow} group-hover:rotate-6 transition-all duration-500 rotate-0`}
          whileHover={{
            scale: 1.15,
            borderRadius: "30%"
          }}
        >
          <Icon className="w-7 h-7 text-white" />
        </motion.div>
      </div>

      {/* Spacer for desktop layout alignment */}
      <div className="flex-1 hidden md:block" />
    </motion.div>
  );
}

export default function Timeline() {
  const lineRef = useRef<HTMLDivElement>(null);
  const lineInView = useInView(lineRef, { once: true });

  return (
    <section id="timeline" className="py-24 md:py-40 bg-[#FAFAFA] overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-5 py-2 bg-[#F4C430]/10 text-[#7A5C00] text-xs font-black tracking-widest rounded-full mb-6 border border-[#F4C430]/20"
          >
            LEGADO & RESILIÊNCIA
          </motion.div>
          <h2 className="text-4xl md:text-6xl font-black text-[#1A1A1A] mb-6 tracking-tighter">
            Jornada de <span className="text-[#2D5016]">Resiliência</span>
          </h2>
          <p className="text-lg text-[#5A5A5A] max-w-2xl mx-auto font-medium leading-relaxed">
            Acompanhe a trajetória de Pedro Afonso Machado: de professor a magistrado,
            de herói de guerra a guia espiritual. Um exemplo de força para Moçambique.
          </p>
        </div>

        {/* Timeline Content */}
        <div className="relative">
          {/* Animated Central Line (Desktop) */}
          <div className="absolute left-1/2 top-0 bottom-0 w-[3px] -translate-x-1/2 hidden md:block overflow-hidden bg-gray-200/50 rounded-full">
            <motion.div
              ref={lineRef}
              className="w-full h-full bg-gradient-to-b from-[#2D5016] via-[#F4C430] to-[#2D5016]"
              initial={{ y: "-100%" }}
              animate={lineInView ? { y: "0%" } : {}}
              transition={{ duration: 1.5, ease: 'easeInOut' }}
            />
          </div>

          {/* Simple Central Line (Mobile) */}
          <div className="absolute left-8 top-0 bottom-0 w-[2px] md:hidden bg-gray-200/50 rounded-full" />

          {/* Timeline Items */}
          <div className="space-y-20 md:space-y-32">
            {timelineItems.map((item, index) => (
              <TimelineItem key={item.id} item={item} index={index} />
            ))}
          </div>
        </div>

        {/* Final Quote Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-32 md:mt-48 relative overflow-hidden bg-[#1A1A1A] rounded-[3rem] p-12 md:p-20 text-center shadow-2xl"
        >
          {/* Background Decoration */}
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-[#F4C430]/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-[#2D5016]/20 rounded-full blur-3xl" />

          <blockquote className="relative z-10 max-w-4xl mx-auto">
            <p className="text-2xl md:text-4xl font-bold text-white italic leading-tight mb-8">
              "Como um jovem de cerca de 25 anos foi capaz de escrever tantas obras
              de tamanha dimensão para processos de Desenvolvimento Social?"
            </p>
            <footer className="inline-flex items-center gap-4">
              <div className="h-px w-8 bg-[#F4C430]" />
              <span className="text-[#F4C430] font-black tracking-widest uppercase text-sm">
                O "Génio da Observação"
              </span>
              <div className="h-px w-8 bg-[#F4C430]" />
            </footer>
          </blockquote>
        </motion.div>
      </div>
    </section>
  );
}
