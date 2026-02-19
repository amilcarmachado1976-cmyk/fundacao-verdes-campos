import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Heart, Facebook, MessageCircle } from 'lucide-react';
import RevealOnScroll from '../components/RevealOnScroll';

const provincias = [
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

export default function RegistroMoral() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    nome: '',
    provincia: '',
    contacto: '',
    mensagem: '',
    aparecerMuro: true,
    newsletter: false
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleShare = (platform: string) => {
    const url = window.location.href;
    const text = 'Apoio a Fundação Verdes Campos e o legado de Pedro Afonso Machado!';
    
    if (platform === 'facebook') {
      window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, '_blank');
    } else if (platform === 'whatsapp') {
      window.open(`https://wa.me/?text=${encodeURIComponent(text + ' ' + url)}`, '_blank');
    }
  };

  return (
    <section className="py-20 md:py-32 bg-gradient-to-br from-[#2D5016]/5 via-white to-[#F4C430]/5">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <RevealOnScroll className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 bg-[#4A7C2C]/20 text-[#2D5016] text-sm font-semibold rounded-full mb-4">
            Sua Voz Importa
          </span>
          <h2 className="section-title">Registro Moral</h2>
          <p className="section-subtitle max-w-xl mx-auto">
            Se não podes contribuir financeiramente, o teu apoio moral é igualmente valioso. 
            Pedro Machado aprendeu no "pessoal menor" da EMOPESCA que cada pessoa conta.
          </p>
        </RevealOnScroll>

        {/* Form Card */}
        <RevealOnScroll delay={0.2}>
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.div
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, x: -50 }}
                  className="p-8 md:p-10"
                >
                  <div className="flex items-center gap-3 mb-8">
                    <div className="w-12 h-12 bg-[#F4C430]/20 rounded-full flex items-center justify-center">
                      <Heart className="w-6 h-6 text-[#F4C430]" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-[#2C2C2C]">Junte-se à Base Moral</h3>
                      <p className="text-sm text-[#5A5A5A]">Seu apoio fortalece a nossa causa</p>
                    </div>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Nome */}
                    <div>
                      <label className="block text-sm font-medium text-[#2C2C2C] mb-2">
                        Nome Completo <span className="text-[#C1272D]">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.nome}
                        onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                        placeholder="Seu nome completo"
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#2D5016] focus:border-transparent transition-all"
                      />
                    </div>

                    {/* Província */}
                    <div>
                      <label className="block text-sm font-medium text-[#2C2C2C] mb-2">
                        Província <span className="text-[#C1272D]">*</span>
                      </label>
                      <select
                        required
                        value={formData.provincia}
                        onChange={(e) => setFormData({ ...formData, provincia: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#2D5016] focus:border-transparent transition-all appearance-none bg-white"
                      >
                        <option value="">Selecione sua província</option>
                        {provincias.map((prov) => (
                          <option key={prov} value={prov}>{prov}</option>
                        ))}
                      </select>
                    </div>

                    {/* Contacto */}
                    <div>
                      <label className="block text-sm font-medium text-[#2C2C2C] mb-2">
                        Email ou WhatsApp <span className="text-[#C1272D]">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.contacto}
                        onChange={(e) => setFormData({ ...formData, contacto: e.target.value })}
                        placeholder="seu@email.com ou +258 84 123 4567"
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#2D5016] focus:border-transparent transition-all"
                      />
                    </div>

                    {/* Mensagem */}
                    <div>
                      <label className="block text-sm font-medium text-[#2C2C2C] mb-2">
                        Por que apoia a Fundação Verdes Campos? <span className="text-[#5A5A5A] font-normal">(opcional)</span>
                      </label>
                      <textarea
                        value={formData.mensagem}
                        onChange={(e) => setFormData({ ...formData, mensagem: e.target.value })}
                        placeholder="Compartilhe sua motivação..."
                        rows={3}
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#2D5016] focus:border-transparent transition-all resize-none"
                      />
                    </div>

                    {/* Checkboxes */}
                    <div className="space-y-3">
                      <label className="flex items-start gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={formData.aparecerMuro}
                          onChange={(e) => setFormData({ ...formData, aparecerMuro: e.target.checked })}
                          className="w-5 h-5 mt-0.5 rounded border-gray-300 text-[#2D5016] focus:ring-[#2D5016]"
                        />
                        <span className="text-sm text-[#5A5A5A]">
                          Quero aparecer no Muro de Honra como defensor da cultura moçambicana
                        </span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={formData.newsletter}
                          onChange={(e) => setFormData({ ...formData, newsletter: e.target.checked })}
                          className="w-5 h-5 mt-0.5 rounded border-gray-300 text-[#2D5016] focus:ring-[#2D5016]"
                        />
                        <span className="text-sm text-[#5A5A5A]">
                          Desejo receber atualizações sobre o progresso da fundação
                        </span>
                      </label>
                    </div>

                    {/* Submit */}
                    <button
                      type="submit"
                      className="w-full py-4 bg-[#2D5016] text-white font-bold rounded-xl hover:bg-[#4A7C2C] transition-all duration-300 hover:scale-[1.02] hover:shadow-lg flex items-center justify-center gap-2"
                    >
                      <Heart className="w-5 h-5" />
                      Registrar Meu Apoio
                    </button>
                  </form>
                </motion.div>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="p-8 md:p-10 text-center"
                >
                  <motion.div
                    className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: 'spring' }}
                  >
                    <Check className="w-10 h-10 text-green-600" />
                  </motion.div>

                  <h3 className="text-2xl font-bold text-[#2C2C2C] mb-4">
                    Obrigado por se juntar à nossa base moral!
                  </h3>

                  <div className="bg-[#F5F5F5] rounded-xl p-6 mb-6">
                    <p className="text-[#5A5A5A] leading-relaxed">
                      Em Nacala, Pedro Machado aprendeu que a justiça se faz com o povo presente. 
                      O seu registro diz ao mundo: <strong className="text-[#2D5016]">"Eu apoio a Verdes Campos"</strong>. 
                      Você agora é um guardião deste legado.
                    </p>
                  </div>

                  <p className="text-sm text-[#5A5A5A] mb-4">
                    Partilhe a nossa causa com seus amigos:
                  </p>

                  <div className="flex justify-center gap-3">
                    <button
                      onClick={() => handleShare('facebook')}
                      className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      <Facebook className="w-4 h-4" />
                      Facebook
                    </button>
                    <button
                      onClick={() => handleShare('whatsapp')}
                      className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      WhatsApp
                    </button>
                  </div>

                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        nome: '',
                        provincia: '',
                        contacto: '',
                        mensagem: '',
                        aparecerMuro: true,
                        newsletter: false
                      });
                    }}
                    className="mt-6 text-[#2D5016] font-medium hover:underline"
                  >
                    Registrar outro apoio
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </RevealOnScroll>

        {/* Quote */}
        <RevealOnScroll className="mt-12 text-center" delay={0.4}>
          <blockquote className="max-w-lg mx-auto">
            <p className="text-lg italic text-[#5A5A5A] mb-3">
              "Pedro Machado aprendeu no 'pessoal menor' que cada pessoa conta. 
              O seu nome prova que esta causa tem um povo por trás."
            </p>
            <footer className="text-[#2D5016] font-semibold">
              — Voz da Fundação
            </footer>
          </blockquote>
        </RevealOnScroll>
      </div>
    </section>
  );
}
