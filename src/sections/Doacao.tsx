import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Smartphone,
  Building2,
  Copy,
  Check,
  QrCode,
  CreditCard,
  Wallet,
  Banknote
} from 'lucide-react';
import RevealOnScroll from '../components/RevealOnScroll';
import { paymentService } from '../services/api';
import { toast } from 'sonner';

type PaymentMethod = 'mpesa' | 'emola' | 'mkesh' | 'banco';

interface PaymentInfo {
  id: PaymentMethod;
  name: string;
  icon: React.ElementType;
  color: string;
  number: string;
  instructions: string[];
}

const paymentMethods: PaymentInfo[] = [
  {
    id: 'mpesa',
    name: 'M-Pesa',
    icon: Smartphone,
    color: 'bg-red-600',
    number: '84 123 4567',
    instructions: [
      'Discar *150#',
      'Selecionar Opção 2 (Transferir)',
      'Inserir número: 84 123 4567',
      'Inserir valor',
      'Confirmar com PIN'
    ]
  },
  {
    id: 'emola',
    name: 'e-Mola',
    icon: Wallet,
    color: 'bg-blue-600',
    number: '86 765 4321',
    instructions: [
      'Discar *154#',
      'Selecionar Opção 1 (Transferir)',
      'Inserir número: 86 765 4321',
      'Inserir valor',
      'Confirmar com PIN'
    ]
  },
  {
    id: 'mkesh',
    name: 'mKesh',
    icon: CreditCard,
    color: 'bg-orange-600',
    number: '82 987 6543',
    instructions: [
      'Discar *123#',
      'Selecionar Opção 3 (Transferir)',
      'Inserir número: 82 987 6543',
      'Inserir valor',
      'Confirmar com PIN'
    ]
  },
  {
    id: 'banco',
    name: 'Transferência Bancária',
    icon: Building2,
    color: 'bg-emerald-700',
    number: 'MZ59 0003 1234 5678 9012 34',
    instructions: [
      'Banco: Millennium BIM',
      'Nome: Fundação Verdes Campos',
      'IBAN: MZ59 0003 1234 5678 9012 34',
      'NUIT: 123456789'
    ]
  }
];

const suggestedAmounts = [100, 500, 1000, 5000];

export default function Doacao() {
  const [activeMethod, setActiveMethod] = useState<PaymentMethod>('mpesa');
  const [selectedAmount, setSelectedAmount] = useState<number | null>(1000);
  const [customAmount, setCustomAmount] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [donorName, setDonorName] = useState('');
  const [donorEmail, setDonorEmail] = useState('');
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const activePayment = paymentMethods.find(m => m.id === activeMethod)!;
  const Icon = activePayment.icon;

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (finalAmount <= 0) return;

    setLoading(true);
    try {
      if (activeMethod === 'banco') {
        // For bank transfer, we just show instructions and success (manual validation)
        setShowSuccess(true);
      } else {
        // For mobile money, call the backend
        const response = await paymentService.initiate({
          amount: finalAmount,
          provider: activeMethod,
          phoneNumber,
          description: `Doação de ${donorName} (${activeMethod})`,
          // userId if logged in (to be implemented later)
        });

        if (response.data) {
          toast.success('Solicitação de pagamento enviada! Verifique o seu telemóvel.');
          setShowSuccess(true);
        }
      }
    } catch (error: any) {
      console.error('Payment Error:', error);
      toast.error(error.response?.data?.message || 'Erro ao processar pagamento. Tente novamente.');
    } finally {
      setLoading(false);
      setTimeout(() => setShowSuccess(false), 8000);
    }
  };

  const finalAmount = selectedAmount || Number(customAmount) || 0;

  return (
    <section id="doar" className="py-20 md:py-32 bg-gradient-to-b from-white to-[#F5F5F5]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <RevealOnScroll className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 bg-[#F4C430]/20 text-[#2D5016] text-sm font-semibold rounded-full mb-4">
            Faça a Diferença
          </span>
          <h2 className="section-title">Contribua para a Legalização</h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            Escolha o método de pagamento mais conveniente.
            Cada contribuição nos aproxima da legalização da Fundação Verdes Campos.
          </p>
        </RevealOnScroll>

        {/* Payment Method Tabs */}
        <RevealOnScroll className="mb-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {paymentMethods.map((method) => {
              const MethodIcon = method.icon;
              return (
                <button
                  key={method.id}
                  onClick={() => setActiveMethod(method.id)}
                  className={`flex flex-col items-center gap-2 p-4 rounded-xl transition-all duration-300 ${activeMethod === method.id
                    ? 'bg-[#2D5016] text-white shadow-lg scale-105'
                    : 'bg-white text-[#5A5A5A] hover:bg-gray-50 border border-gray-200'
                    }`}
                >
                  <MethodIcon className="w-6 h-6" />
                  <span className="text-sm font-medium">{method.name}</span>
                </button>
              );
            })}
          </div>
        </RevealOnScroll>

        {/* Payment Details */}
        <RevealOnScroll delay={0.2}>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeMethod}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-2xl shadow-xl overflow-hidden"
            >
              {/* Header */}
              <div className={`${activePayment.color} p-6 text-white`}>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">{activePayment.name}</h3>
                    <p className="text-white/80 text-sm">Transferência segura</p>
                  </div>
                </div>
              </div>

              <div className="p-6 md:p-8">
                <div className="grid md:grid-cols-2 gap-8">
                  {/* Left: Instructions */}
                  <div>
                    <h4 className="font-semibold text-[#2C2C2C] mb-4 flex items-center gap-2">
                      <QrCode className="w-5 h-5 text-[#2D5016]" />
                      Como Transferir
                    </h4>

                    {activeMethod === 'banco' ? (
                      <div className="space-y-3">
                        {activePayment.instructions.map((instruction, i) => (
                          <div key={i} className="flex items-start gap-3">
                            <div className="w-6 h-6 bg-[#F4C430] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                              <span className="text-xs font-bold text-[#2C2C2C]">{i + 1}</span>
                            </div>
                            <p className="text-[#5A5A5A]">{instruction}</p>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {activePayment.instructions.map((instruction, i) => (
                          <div key={i} className="flex items-start gap-3">
                            <div className="w-6 h-6 bg-[#F4C430] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                              <span className="text-xs font-bold text-[#2C2C2C]">{i + 1}</span>
                            </div>
                            <p className="text-[#5A5A5A]">{instruction}</p>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Account Number */}
                    <div className="mt-6 p-4 bg-[#F5F5F5] rounded-xl">
                      <p className="text-sm text-[#5A5A5A] mb-2">
                        {activeMethod === 'banco' ? 'IBAN / Conta' : 'Número'}
                      </p>
                      <div className="flex items-center gap-3">
                        <code className="flex-1 text-lg font-mono font-semibold text-[#2C2C2C]">
                          {activePayment.number}
                        </code>
                        <button
                          onClick={() => handleCopy(activePayment.number.replace(/\s/g, ''))}
                          className="p-2 hover:bg-white rounded-lg transition-colors"
                        >
                          {copied ? (
                            <Check className="w-5 h-5 text-green-600" />
                          ) : (
                            <Copy className="w-5 h-5 text-[#5A5A5A]" />
                          )}
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Right: Donation Form */}
                  <div>
                    <h4 className="font-semibold text-[#2C2C2C] mb-4 flex items-center gap-2">
                      <Banknote className="w-5 h-5 text-[#2D5016]" />
                      Valor da Contribuição
                    </h4>

                    <form onSubmit={handleSubmit} className="space-y-4">
                      {/* Suggested Amounts */}
                      <div className="grid grid-cols-4 gap-2">
                        {suggestedAmounts.map((amount) => (
                          <button
                            key={amount}
                            type="button"
                            onClick={() => {
                              setSelectedAmount(amount);
                              setCustomAmount('');
                            }}
                            className={`py-2 px-3 rounded-lg text-sm font-medium transition-all ${selectedAmount === amount
                              ? 'bg-[#F4C430] text-[#2C2C2C]'
                              : 'bg-[#F5F5F5] text-[#5A5A5A] hover:bg-gray-200'
                              }`}
                          >
                            {amount}
                          </button>
                        ))}
                      </div>

                      {/* Custom Amount */}
                      <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#5A5A5A] font-medium">
                          MT
                        </span>
                        <input
                          type="number"
                          placeholder="Outro valor"
                          value={customAmount}
                          onChange={(e) => {
                            setCustomAmount(e.target.value);
                            setSelectedAmount(null);
                          }}
                          className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#2D5016] focus:border-transparent transition-all"
                        />
                      </div>

                      {/* Selected Amount Display */}
                      {finalAmount > 0 && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="p-4 bg-[#2D5016]/10 rounded-xl"
                        >
                          <p className="text-sm text-[#5A5A5A]">Valor selecionado</p>
                          <p className="text-2xl font-bold text-[#2D5016]">
                            {finalAmount.toLocaleString()} MT
                          </p>
                        </motion.div>
                      )}

                      {/* Personal Info */}
                      <div className="space-y-3">
                        {(activeMethod as string) !== 'banco' && (
                          <div className="relative">
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#5A5A5A] font-medium">
                              +258
                            </span>
                            <input
                              type="tel"
                              placeholder="Número de Telefone (8x...)"
                              value={phoneNumber}
                              onChange={(e) => setPhoneNumber(e.target.value)}
                              className="w-full pl-16 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#2D5016] focus:border-transparent transition-all"
                              required={(activeMethod as string) !== 'banco'}
                            />
                          </div>
                        )}
                        <input
                          type="text"
                          placeholder="Nome completo (para certificado)"
                          value={donorName}
                          onChange={(e) => setDonorName(e.target.value)}
                          className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#2D5016] focus:border-transparent transition-all"
                          required
                        />
                        <input
                          type="email"
                          placeholder="Email (para envio do link)"
                          value={donorEmail}
                          onChange={(e) => setDonorEmail(e.target.value)}
                          className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#2D5016] focus:border-transparent transition-all"
                          required
                        />
                      </div>

                      {/* Checkbox */}
                      <label className="flex items-center gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          className="w-5 h-5 rounded border-gray-300 text-[#2D5016] focus:ring-[#2D5016]"
                        />
                        <span className="text-sm text-[#5A5A5A]">
                          Quero aparecer no Muro de Honra
                        </span>
                      </label>

                      {/* Submit */}
                      <button
                        type="submit"
                        disabled={loading || finalAmount <= 0}
                        className="w-full py-4 bg-[#F4C430] text-[#2C2C2C] font-bold rounded-lg hover:bg-[#e5b52a] transition-all duration-300 hover:scale-[1.02] hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {loading ? 'Processando...' : 'Confirmar Contribuição'}
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </RevealOnScroll>

        {/* Success Modal */}
        <AnimatePresence>
          {showSuccess && (
            <motion.div
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div
                className="absolute inset-0 bg-black/50"
                onClick={() => setShowSuccess(false)}
              />
              <motion.div
                className="relative bg-white rounded-2xl p-8 max-w-md w-full text-center"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
              >
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Check className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-[#2C2C2C] mb-2">
                  Kanimambo!
                </h3>
                <p className="text-[#5A5A5A] mb-6">
                  Acabou de converter palavras em justiça. Como Pedro Machado resistiu
                  em Macuse para proteger a nossa economia, o seu gesto protege hoje
                  o futuro da cultura moçambicana.
                </p>
                <div className="p-4 bg-[#F5F5F5] rounded-xl mb-6">
                  <p className="text-sm text-[#5A5A5A]">Seu presente</p>
                  <p className="font-semibold text-[#2D5016]">
                    Link para Download das Músicas
                  </p>
                </div>
                <button
                  onClick={() => setShowSuccess(false)}
                  className="w-full py-3 bg-[#2D5016] text-white font-semibold rounded-lg hover:bg-[#4A7C2C] transition-colors"
                >
                  Fechar
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
