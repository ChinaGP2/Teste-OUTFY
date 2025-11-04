import { GoogleGenAI, Chat } from "@google/genai";
import { LookAnalysis, ColorPaletteAnalysis, ItemAnalysis, TripPlan, StyleProfile, InspirationAnalysis, WardrobeItem, HistoryItem, DetoxSuggestion, ProactiveSuggestion } from '../types';

if (!process.env.API_KEY) {
  // In a real app, you'd handle this more gracefully.
  // Here, we'll let it fail loudly during development if the key is missing.
  console.error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

export const fileToBase64 = (file: File): Promise<string> => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = error => reject(error);
});

// FIX: Updated to use responseMimeType for reliable JSON output, corrected contents structure, and simplified JSON parsing according to @google/genai guidelines.
const callGeminiAPI = async <T,>(prompt: string, base64Image: string | null = null): Promise<T> => {
    try {
        const parts: any[] = [{ text: prompt }];
        if (base64Image) {
            parts.push({
                inlineData: {
                    mimeType: "image/jpeg",
                    data: base64Image.split(',')[1]
                }
            });
        }
        
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: { parts: parts },
            config: {
                responseMimeType: "application/json",
            },
        });

        const jsonString = response.text.trim();
        return JSON.parse(jsonString) as T;

    } catch (error) {
        console.error("Gemini API call failed:", error);
        throw new Error("A I.A. não conseguiu processar sua solicitação. Tente novamente.");
    }
};

export const analyzeLook = (image: string): Promise<LookAnalysis> => {
    const prompt = `Analise este look como um consultor de moda profissional e amigável, em português do Brasil. Seja construtivo e detalhado. Retorne APENAS um objeto JSON com o seguinte formato: {"pecasChave": ["Peça 1", "Peça 2", "Peça 3"], "vibeDoLook": "...", "ocasiaoIdeal": "...", "pontoForte": "...", "sugestaoPratica": "..."}`;
    return callGeminiAPI<LookAnalysis>(prompt, image);
};

export const analyzeColorPalette = (image: string): Promise<ColorPaletteAnalysis> => {
    const prompt = `Analise esta selfie para coloração pessoal (estações de cor). Retorne APENAS um objeto JSON com o formato: { "estacao": "...", "descricao": "...", "melhoresCores": [ { "hex": "#...", "nome": "..." }, { "hex": "#...", "nome": "..." }, { "hex": "#...", "nome": "..." }, { "hex": "#...", "nome": "..." }, { "hex": "#...", "nome": "..." }, { "hex": "#...", "nome": "..." } ], "coresEvitar": [ { "hex": "#...", "nome": "..." }, { "hex": "#...", "nome": "..." }, { "hex": "#...", "nome": "..." } ], "combinacoes": [ "Sugestão 1", "Sugestão 2" ] }`;
    return callGeminiAPI<ColorPaletteAnalysis>(prompt, image);
};

export const categorizeItem = (image: string): Promise<ItemAnalysis> => {
    const prompt = "Analise esta peça de roupa. Retorne APENAS um objeto JSON com o formato: {categoria: '...', tags: {cor: '...', estilo: '...'}} (categorias válidas: 'top', 'bottom', 'outerwear', 'shoes', 'full-body', 'accessory')";
    return callGeminiAPI<ItemAnalysis>(prompt, image);
};

export const analyzePurchase = (image: string): Promise<ItemAnalysis> => {
     const prompt = "Analise esta peça de roupa para uma possível compra. Retorne APENAS um objeto JSON com o formato: {categoria: '...', tags: {cor: '...', estilo: '...'}} (categorias válidas: 'top', 'bottom', 'outerwear', 'shoes', 'full-body', 'accessory')";
     return callGeminiAPI<ItemAnalysis>(prompt, image);
};

export const planTrip = (destination: string, days: string, wardrobe: WardrobeItem[]): Promise<TripPlan> => {
    const wardrobeSummary = wardrobe.map(p => `${p.category} ${p.tags.estilo || ''} ${p.tags.cor || ''}`).join(', ');
    const prompt = `Aja como um assistente de mala inteligente. Meu guarda-roupa contém: [${wardrobeSummary}]. Estou viajando para "${destination}" por "${days}" dias. Retorne APENAS um objeto JSON com o formato: { "mala": [ { "peca": "Calça Jeans", "quantidade": 2 }, { "peca": "Camiseta Branca", "quantidade": 3 } ], "comentario": "Este é um packlist versátil..." }`;
    return callGeminiAPI<TripPlan>(prompt);
};

export const generateStyleProfile = (history: HistoryItem[]): Promise<StyleProfile> => {
    const historySummary = history.map(item => ({ pontoForte: item.analysis.pontoForte, sugestao: item.analysis.sugestao }));
    const prompt = `Analise este histórico de looks de um usuário: ${JSON.stringify(historySummary)}. Com base nesses dados, gere um "Perfil de Estilo" em português do Brasil. Retorne APENAS um objeto JSON com o seguinte formato: { "vibeDominante": "...", "paletaConsistente": ["#hex", "#hex", "#hex"], "pecasChave": ["Peça 1", "Peça 2"], "sugestaoEvolucao": "..." }`;
    return callGeminiAPI<StyleProfile>(prompt);
};

export const analyzeInspiration = (image: string): Promise<InspirationAnalysis> => {
    const prompt = `Analise a imagem deste look. Identifique as peças de roupa principais. Retorne APENAS um objeto JSON com o formato: { "pecas": [ { "nome": "Jaqueta Jeans Azul", "categoria": "outerwear", "estilo": "casual" }, { "nome": "Camiseta Branca", "categoria": "top", "estilo": "casual" }, { "nome": "Calça Bege", "categoria": "bottom", "estilo": "casual" } ] }`;
    return callGeminiAPI<InspirationAnalysis>(prompt, image);
};

export const getDetoxSuggestion = (item: WardrobeItem, wardrobe: WardrobeItem[]): Promise<DetoxSuggestion> => {
    const itemInfo = `${item.category} ${item.tags.estilo || ''} ${item.tags.cor || ''}`;
    const wardrobeSummary = wardrobe.filter(i => i.id !== item.id).map(p => `${p.category} ${p.tags.estilo || ''} ${p.tags.cor || ''}`).join(', ');
    const prompt = `Um usuário está pensando em se livrar desta peça: "${itemInfo}". A peça não é usada há muito tempo. Crie uma sugestão de look curta e inspiradora para convencê-lo a mantê-la, usando outras peças de seu guarda-roupa que contém: [${wardrobeSummary}]. A sugestão deve ser animadora e criativa. Retorne APENAS um objeto JSON com o formato: { "suggestionText": "..." }`;
    return callGeminiAPI<DetoxSuggestion>(prompt);
};

export const getProactiveSuggestion = (
    coords: { latitude: number; longitude: number; }, 
    event: string, 
    wardrobe: WardrobeItem[]
): Promise<ProactiveSuggestion> => {
    const wardrobeSummary = wardrobe.map(p => `${p.category} ${p.tags.estilo || ''} ${p.tags.cor || ''}`).join(', ');
    const prompt = `Com base na localização do usuário (latitude: ${coords.latitude}, longitude: ${coords.longitude}), que informa o clima atual, e no evento "${event}", sugira um look completo usando itens do guarda-roupa dele, que contém: [${wardrobeSummary}]. Retorne APENAS um objeto JSON com o formato: {"lookItems": [{"category": "top", "description": "sua camisa de linho branca"}, {"category": "bottom", "description": "sua calça jeans azul"}], "justification": "Este look é perfeito para o clima e a ocasião porque..."}`;
    return callGeminiAPI<ProactiveSuggestion>(prompt);
};

export const startChatSession = (wardrobe: WardrobeItem[]): Chat => {
    const wardrobeSummary = wardrobe.map(p => `${p.category} ${p.tags.estilo || ''} ${p.tags.cor || ''}`).join(', ');
    const chat = ai.chats.create({
        model: 'gemini-2.5-flash',
        config: {
            systemInstruction: `Você é OUTFY, uma assistente de moda IA amigável e especialista. O guarda-roupa do usuário contém as seguintes peças: [${wardrobeSummary}]. Suas respostas devem ser úteis, concisas, focadas em moda e sempre que possível, relacionadas às peças do guarda-roupa do usuário. Comece a conversa se apresentando e perguntando como pode ajudar com o estilo do usuário hoje.`,
        },
    });
    return chat;
}