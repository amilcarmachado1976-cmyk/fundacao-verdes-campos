import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, MapPin, Users } from 'lucide-react';
import RevealOnScroll from '../components/RevealOnScroll';

interface Supporter {
  id: number;
  nome: string;
  provincia: string;
  data: string;
}

const provincias = [
  'Todas',
  'Maputo',
  'Gaza',
  'Inhambane',
  'Sofala',
  'Manica',
  'Tete',
  'Zambézia',
  'Nampula',
  'Cabo Delgado',
  'Niassa'
];

const provinciaColors: Record<string, string> = {
  'Maputo': 'bg-blue-500',
  'Gaza': 'bg-green-500',
  'Inhambane': 'bg-yellow-500',
  'Sofala': 'bg-red-500',
  'Manica': 'bg-purple-500',
  'Tete': 'bg-orange-500',
  'Zambézia': 'bg-emerald-500',
  'Nampula': 'bg-cyan-500',
  'Cabo Delgado': 'bg-indigo-500',
  'Niassa': 'bg-pink-500'
};

// Mock data for supporters
const mockSupporters: Supporter[] = [
  { id: 1, nome: 'Carlos Manuel', provincia: 'Maputo', data: '2025-01-15' },
  { id: 2, nome: 'Ana Fernandes', provincia: 'Sofala', data: '2025-01-14' },
  { id: 3, nome: 'João Paulo', provincia: 'Zambézia', data: '2025-01-14' },
  { id: 4, nome: 'Maria da Conceição', provincia: 'Nampula', data: '2025-01-13' },
  { id: 5, nome: 'Pedro António', provincia: 'Gaza', data: '2025-01-13' },
  { id: 6, nome: 'Lucia Matos', provincia: 'Inhambane', data: '2025-01-12' },
  { id: 7, nome: 'Francisco Junior', provincia: 'Tete', data: '2025-01-12' },
  { id: 8, nome: 'Rosa Mário', provincia: 'Manica', data: '2025-01-11' },
  { id: 9, nome: 'António Carlos', provincia: 'Cabo Delgado', data: '2025-01-11' },
  { id: 10, nome: 'Beatriz Lopes', provincia: 'Niassa', data: '2025-01-10' },
  { id: 11, nome: 'Manuel Fernandes', provincia: 'Maputo', data: '2025-01-10' },
  { id: 12, nome: 'Catarina Silva', provincia: 'Zambézia', data: '2025-01-09' },
  { id: 13, nome: 'José Matias', provincia: 'Sofala', data: '2025-01-09' },
  { id: 14, nome: 'Teresa Paulo', provincia: 'Nampula', data: '2025-01-08' },
  { id: 15, nome: 'Paulo Henrique', provincia: 'Gaza', data: '2025-01-08' },
  { id: 16, nome: 'Isabel Maria', provincia: 'Inhambane', data: '2025-01-07' },
  { id: 17, nome: 'Armando Guebuza', provincia: 'Tete', data: '2025-01-07' },
  { id: 18, nome: 'Filomena dos Santos', provincia: 'Manica', data: '2025-01-06' },
  { id: 19, nome: 'Eduardo Mondlane', provincia: 'Cabo Delgado', data: '2025-01-06' },
  { id: 20, nome: 'Graça Machel', provincia: 'Niassa', data: '2025-01-05' },
];

function getInitials(nome: string): string {
  return nome
    .split(' ')
    .map(n => n[0])
    .join('')
    .substring(0, 2)
    .toUpperCase();
}

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('pt-MZ', { day: '2-digit', month: 'short', year: 'numeric' });
}

export default function MuroHonra() {
  const [selectedProvincia, setSelectedProvincia] = useState('Todas');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredSupporters = mockSupporters.filter(supporter => {
    const matchesProvincia = selectedProvincia === 'Todas' || supporter.provincia === selectedProvincia;
    const matchesSearch = supporter.nome.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesProvincia && matchesSearch;
  });

  const supportersByProvincia = mockSupporters.reduce((acc, supporter) => {
    acc[supporter.provincia] = (acc[supporter.provincia] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return (
    <section className="py-20 md:py-32 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <RevealOnScroll className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 bg-[#2D5016]/10 text-[#2D5016] text-sm font-semibold rounded-full mb-4">
            Comunidade de Apoiadores
          </span>
          <h2 className="section-title">Muro de Honra</h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            Defensores da Cultura Moçambicana. Cada nome representa uma voz 
            que se une para preservar o legado de Pedro Afonso Machado.
          </p>
        </RevealOnScroll>

        {/* Stats */}
        <RevealOnScroll className="mb-10" delay={0.2}>
          <div className="flex flex-wrap justify-center gap-4">
            <div className="flex items-center gap-2 px-4 py-2 bg-[#F5F5F5] rounded-full">
              <Users className="w-4 h-4 text-[#2D5016]" />
              <span className="text-sm font-medium text-[#2C2C2C]">
                {mockSupporters.length} apoiadores
              </span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-[#F5F5F5] rounded-full">
              <MapPin className="w-4 h-4 text-[#4A7C2C]" />
              <span className="text-sm font-medium text-[#2C2C2C]">
                {Object.keys(supportersByProvincia).length} províncias
              </span>
            </div>
          </div>
        </RevealOnScroll>

        {/* Filters */}
        <RevealOnScroll className="mb-8" delay={0.3}>
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#5A5A5A]" />
              <input
                type="text"
                placeholder="Pesquisar apoiador..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#2D5016] focus:border-transparent transition-all"
              />
            </div>

            {/* Province Filter */}
            <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
              {provincias.map((prov) => (
                <button
                  key={prov}
                  onClick={() => setSelectedProvincia(prov)}
                  className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                    selectedProvincia === prov
                      ? 'bg-[#2D5016] text-white'
                      : 'bg-[#F5F5F5] text-[#5A5A5A] hover:bg-gray-200'
                  }`}
                >
                  {prov}
                </button>
              ))}
            </div>
          </div>
        </RevealOnScroll>

        {/* Supporters Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredSupporters.map((supporter, index) => (
            <motion.div
              key={supporter.id}
              className="bg-white rounded-xl p-4 border border-gray-100 hover:shadow-lg hover:border-[#F4C430]/30 transition-all duration-300 group"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -4 }}
            >
              <div className="flex items-center gap-3">
                {/* Avatar */}
                <div className={`w-12 h-12 ${provinciaColors[supporter.provincia] || 'bg-gray-400'} rounded-full flex items-center justify-center flex-shrink-0`}>
                  <span className="text-white font-bold text-sm">
                    {getInitials(supporter.nome)}
                  </span>
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <h4 className="font-semibold text-[#2C2C2C] truncate group-hover:text-[#2D5016] transition-colors">
                    {supporter.nome}
                  </h4>
                  <div className="flex items-center gap-2">
                    <span className={`inline-block w-2 h-2 rounded-full ${provinciaColors[supporter.provincia]}`} />
                    <span className="text-xs text-[#5A5A5A]">{supporter.provincia}</span>
                  </div>
                </div>
              </div>

              <div className="mt-3 pt-3 border-t border-gray-100">
                <p className="text-xs text-[#5A5A5A]">
                  Registrou em {formatDate(supporter.data)}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Empty State */}
        {filteredSupporters.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-[#2C2C2C] mb-2">
              Nenhum apoiador encontrado
            </h3>
            <p className="text-[#5A5A5A]">
              Tente ajustar os filtros ou pesquisar por outro nome.
            </p>
          </div>
        )}

        {/* CTA */}
        <RevealOnScroll className="text-center mt-12" delay={0.4}>
          <p className="text-[#5A5A5A] mb-4">
            Quer ver o seu nome neste muro?
          </p>
          <a
            href="#doar"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#2D5016] text-white font-semibold rounded-lg hover:bg-[#4A7C2C] transition-all duration-300 hover:scale-105"
          >
            <Users className="w-5 h-5" />
            Juntar-se aos Defensores
          </a>
        </RevealOnScroll>
      </div>
    </section>
  );
}
