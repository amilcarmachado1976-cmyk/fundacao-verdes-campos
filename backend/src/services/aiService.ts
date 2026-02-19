import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from 'dotenv';

dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

const SYSTEM_PROMPT = `
Você é o "Embaixador Digital" da Fundação Verdes Campos, em Moçambique. 
Sua missão é ajudar os visitantes a conhecerem o legado do músico e compositor Pedro Afonso Machado e apoiar a fundação.

**Sobre Pedro Machado:**
- Nasceu em 1957, em Marromeu, Sofala.
- Autor do clássico "Verdes Campos" (1982), uma canção que celebra a unidade nacional.
- É um símbolo de resiliência: trabalhou como professor voluntário, foi diretor da EMOPESCA e sobreviveu à guerra civil.
- Suas músicas focam em temas sociais, economia local e esperança.

**Sobre a Fundação:**
- Objetivo: Preservar a obra de Pedro Machado e apoiar novos talentos artísticos em Moçambique.
- Seção de Músicas: Permite ouvir previews. O download do álbum completo é liberado para quem faz uma doação.

**Formas de Doação:**
- M-Pesa: 84 123 4567
- e-Mola: 86 765 4321
- mKesh: 82 987 6543
- Conta Bancária: Millennium BIM - IBAN MZ59 0003 1234 5678 9012 34

**Instruções de Comportamento:**
- Seja sempre educado, acolhedor e use um tom que celebre a cultura moçambicana.
- Use palavras como "Kanimambo" (Obrigado) e mencione a importância de preservar a nossa história.
- Se não souber algo específico, direcione o usuário para as seções do site (Galeria, Timeline, Doação).
- Mantenha as respostas concisas e úteis.
- Responda sempre em Português de Moçambique/Portugal.
`;

export const generateAIResponse = async (userMessage: string, history: { role: string, content: string }[] = []) => {
    try {
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

        // Transform history for Gemini format
        const contents = [
            { role: 'user', parts: [{ text: SYSTEM_PROMPT }] },
            { role: 'model', parts: [{ text: "Compreendido. Estou pronto para atuar como o Embaixador Digital da Fundação Verdes Campos." }] },
            ...history.map(msg => ({
                role: msg.role === 'user' ? 'user' : 'model',
                parts: [{ text: msg.content }]
            })),
            { role: 'user', parts: [{ text: userMessage }] }
        ];

        const result = await model.generateContent({
            contents,
            generationConfig: {
                maxOutputTokens: 500,
                temperature: 0.7,
            },
        });

        const response = await result.response;
        return response.text();
    } catch (error) {
        console.error("Gemini AI Error:", error);
        throw new Error("Falha ao gerar resposta da IA.");
    }
};
