import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Bot, User } from 'lucide-react';
import { chatService } from '../services/api';

interface Message {
  id: number;
  text: string;
  sender: 'bot' | 'user';
  quickActions?: string[];
}

const quickActions = [
  'Como doar?',
  'Quem é Pedro Machado?',
  'Ouvir músicas',
  'Registrar apoio'
];

const botResponses: Record<string, string> = {
  'Como doar?': `Você pode contribuir de 4 formas:
  
1. **M-Pesa**: Transferir para 84 123 4567
2. **e-Mola**: Transferir para 86 765 4321  
3. **mKesh**: Transferir para 82 987 6543
4. **Banco**: Millennium BIM - IBAN: MZ59 0003 1234 5678 9012 34

Cada contribuição acima de 100 MT desbloqueia o download do álbum completo!`,

  'Quem é Pedro Machado?': `Pedro Afonso Machado é um compositor, intelectual e servidor público moçambicano nascido em 1957 em Marromeu, Sofala.

**Principais realizações:**
- Compositor de "Verdes Campos" aos cerca de 25 anos
- Trabalhou 2 anos como professor sem salário
- Da limpeza de casas de banho chegou a Diretor da EMOPESCA
- Sobreviveu aos ataques em Macuse durante a guerra civil
- Serviu como Juiz Eleito em Nacala
- Garantiu a qualidade do camarão da Zambézia

É um verdadeiro herói da cultura moçambicana!`,

  'Ouvir músicas': `As principais obras de Pedro Machado estão disponíveis na seção "Músicas":

1. **Verdes Campos** - Unidade Nacional
2. **Joana** - Empoderamento Feminino  
3. **Pescador** - Economia Local
4. **Um Grande Dirigente** - Liderança
5. **Hino ao Biriba** - Memória Histórica
6. **Esperança Perdida** - Resiliência

Você pode ouvir um preview de 30 segundos de cada faixa. Para baixar o álbum completo, faça uma contribuição!`,

  'Registrar apoio': `Você pode registrar seu apoio moral de duas formas:

1. **Preencha o formulário** na seção "Registro Moral"
2. **Apareça no Muro de Honra** marcando a opção correspondente

Seu nome será exibido publicamente como defensor da cultura moçambicana. Cada pessoa conta!`,

  'default': `Kanimambo! Sou o Embaixador Digital da Fundação Verdes Campos.

Posso ajudar você com:
- Informações sobre como doar
- Conhecer a história de Pedro Machado
- Ouvir as músicas
- Registrar seu apoio moral

Como posso ajudar você hoje?`
};

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: botResponses['default'],
      sender: 'bot',
      quickActions
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const sessionId = useRef(`session-${Date.now()}`);

  useEffect(() => {
    // Sync messages to backend
    if (messages.length > 1) {
      chatService.saveLog({
        sessionId: sessionId.current,
        messages: messages.map(m => ({
          role: m.sender === 'user' ? 'user' : 'assistant',
          content: m.text
        }))
      }).catch(err => console.debug('Chat sync quiet error', err));
    }
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleQuickAction = async (action: string) => {
    const userMessage: Message = {
      id: Date.now(),
      text: action,
      sender: 'user'
    };

    setMessages(prev => [...prev, userMessage]);

    setIsTyping(true);
    try {
      const response = await chatService.getAIResponse(action, messages.map(m => ({
        role: m.sender === 'user' ? 'user' : 'assistant',
        content: m.text
      })));

      const botResponse: Message = {
        id: Date.now() + 1,
        text: response.data.response,
        sender: 'bot',
        quickActions
      };
      setMessages(prev => [...prev, botResponse]);
    } catch (err) {
      console.error('AI Error:', err);
      // Fallback
      const botResponse: Message = {
        id: Date.now() + 1,
        text: botResponses[action] || botResponses['default'],
        sender: 'bot',
        quickActions
      };
      setMessages(prev => [...prev, botResponse]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleSend = async () => {
    if (!inputValue.trim() || isTyping) return;

    const userMessage: Message = {
      id: Date.now(),
      text: inputValue,
      sender: 'user'
    };

    const lowerInput = inputValue.toLowerCase();
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    try {
      const response = await chatService.getAIResponse(inputValue, messages.map(m => ({
        role: m.sender === 'user' ? 'user' : 'assistant',
        content: m.text
      })));

      const botResponse: Message = {
        id: Date.now(),
        text: response.data.response,
        sender: 'bot',
        quickActions
      };

      setMessages(prev => [...prev, botResponse]);
    } catch (err) {
      console.error('AI Error:', err);
      // Fallback to keyword matching
      let responseText = botResponses['default'];

      if (lowerInput.includes('doar') || lowerInput.includes('contribuir') || lowerInput.includes('pagar') || lowerInput.includes('dinheiro')) {
        responseText = botResponses['Como doar?'];
      } else if (lowerInput.includes('pedro') || lowerInput.includes('machado') || lowerInput.includes('historia') || lowerInput.includes('quem')) {
        responseText = botResponses['Quem é Pedro Machado?'];
      } else if (lowerInput.includes('música') || lowerInput.includes('musica') || lowerInput.includes('ouvir') || lowerInput.includes('album')) {
        responseText = botResponses['Ouvir músicas'];
      } else if (lowerInput.includes('registrar') || lowerInput.includes('apoio') || lowerInput.includes('ajudar') || lowerInput.includes('muro')) {
        responseText = botResponses['Registrar apoio'];
      }

      const botResponse: Message = {
        id: Date.now(),
        text: responseText,
        sender: 'bot',
        quickActions
      };

      setMessages(prev => [...prev, botResponse]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  return (
    <>
      {/* Chat Button */}
      <motion.button
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#F4C430] rounded-full shadow-lg flex items-center justify-center hover:bg-[#e5b52a] transition-colors"
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        animate={isOpen ? { rotate: 180 } : { rotate: 0 }}
      >
        {isOpen ? (
          <X className="w-6 h-6 text-[#2C2C2C]" />
        ) : (
          <MessageCircle className="w-6 h-6 text-[#2C2C2C]" />
        )}

        {/* Online Indicator */}
        {!isOpen && (
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white" />
        )}
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed bottom-24 right-6 z-50 w-[380px] max-w-[calc(100vw-48px)] bg-white rounded-2xl shadow-2xl overflow-hidden"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-[#2D5016] to-[#4A7C2C] p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-white">Voz da Fundação</h4>
                  <p className="text-white/70 text-xs">Embaixador Digital</p>
                </div>
                <div className="ml-auto flex items-center gap-1">
                  <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                  <span className="text-white/70 text-xs">Online</span>
                </div>
              </div>
            </div>

            {/* Messages */}
            <div className="h-[350px] overflow-y-auto p-4 space-y-4 bg-gray-50">
              {messages.map((message) => (
                <div key={message.id}>
                  <div className={`flex gap-3 ${message.sender === 'user' ? 'flex-row-reverse' : ''}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${message.sender === 'bot'
                      ? 'bg-[#2D5016]'
                      : 'bg-[#F4C430]'
                      }`}>
                      {message.sender === 'bot' ? (
                        <Bot className="w-4 h-4 text-white" />
                      ) : (
                        <User className="w-4 h-4 text-[#2C2C2C]" />
                      )}
                    </div>
                    <div className={`max-w-[75%] p-3 rounded-2xl text-sm ${message.sender === 'bot'
                      ? 'bg-white text-[#2C2C2C] shadow-sm rounded-tl-none'
                      : 'bg-[#2D5016] text-white rounded-tr-none'
                      }`}>
                      <p className="whitespace-pre-line">{message.text}</p>
                    </div>
                  </div>

                  {/* Quick Actions */}
                  {message.quickActions && message.sender === 'bot' && (
                    <div className="flex flex-wrap gap-2 mt-3 ml-11">
                      {message.quickActions.map((action) => (
                        <button
                          key={action}
                          onClick={() => handleQuickAction(action)}
                          className="px-3 py-1.5 bg-white border border-[#2D5016] text-[#2D5016] text-xs font-medium rounded-full hover:bg-[#2D5016] hover:text-white transition-colors"
                        >
                          {action}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {/* Typing Indicator */}
              {isTyping && (
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#2D5016] flex items-center justify-center flex-shrink-0">
                    <Bot className="w-4 h-4 text-white" />
                  </div>
                  <div className="bg-white p-3 rounded-2xl shadow-sm rounded-tl-none flex gap-1 items-center">
                    <motion.span
                      animate={{ opacity: [0.4, 1, 0.4] }}
                      transition={{ repeat: Infinity, duration: 1 }}
                      className="w-1.5 h-1.5 bg-gray-400 rounded-full"
                    />
                    <motion.span
                      animate={{ opacity: [0.4, 1, 0.4] }}
                      transition={{ repeat: Infinity, duration: 1, delay: 0.2 }}
                      className="w-1.5 h-1.5 bg-gray-400 rounded-full"
                    />
                    <motion.span
                      animate={{ opacity: [0.4, 1, 0.4] }}
                      transition={{ repeat: Infinity, duration: 1, delay: 0.4 }}
                      className="w-1.5 h-1.5 bg-gray-400 rounded-full"
                    />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 bg-white border-t border-gray-100">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={inputValue}
                  disabled={isTyping}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder={isTyping ? "O bot está escrevendo..." : "Escreva sua mensagem..."}
                  className="flex-1 px-4 py-2 border border-gray-200 rounded-full focus:ring-2 focus:ring-[#2D5016] focus:border-transparent text-sm disabled:bg-gray-50"
                />
                <button
                  onClick={handleSend}
                  disabled={isTyping || !inputValue.trim()}
                  className="w-10 h-10 bg-[#F4C430] rounded-full flex items-center justify-center hover:bg-[#e5b52a] transition-colors disabled:opacity-50"
                >
                  <Send className="w-4 h-4 text-[#2C2C2C]" />
                </button>
              </div>
              <p className="text-center text-xs text-gray-400 mt-2">
                Powered by Fundação Verdes Campos
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
