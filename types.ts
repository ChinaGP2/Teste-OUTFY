export type Page = 
  | 'home'
  | 'analise-look'
  | 'guarda-roupa'
  | 'add-item'
  | 'analise-cores'
  | 'montar-look'
  | 'historico'
  | 'analise-compra'
  | 'planejador-viagem'
  | 'perfil-estilo'
  | 'inspiracao'
  | 'lookbook'
  | 'detox-wardrobe'
  | 'detox-box'
  | 'perfil'
  | 'chat-ia';

export type Tab = 'home' | 'guarda-roupa' | 'lookbook' | 'perfil';

export interface WardrobeItem {
  id: number;
  image: string; // base64
  category: 'top' | 'bottom' | 'outerwear' | 'shoes' | 'full-body' | 'accessory' | 'unknown';
  tags: {
    cor?: string;
    estilo?: string;
  };
  useCount?: number;
  lastWorn?: string; // ISO date string
}

export type DetoxItem = WardrobeItem & { reason: 'donate' | 'sell' };

export interface SavedLook {
  id: number;
  itemIds: number[];
}

export interface LookAnalysis {
    pecasChave: string[];
    vibeDoLook: string;
    ocasiaoIdeal: string;
    pontoForte: string;
    sugestaoPratica: string;
}

export interface HistoryItem {
  id: number;
  image: string; // base64
  analysis: {
    pontoForte: string;
    sugestao: string;
  };
}

export interface Color {
    hex: string;
    nome: string;
}

export interface ColorPaletteAnalysis {
    estacao: string;
    descricao: string;
    melhoresCores: Color[];
    coresEvitar: Color[];
    combinacoes: string[];
}

export interface ItemAnalysis {
    categoria: WardrobeItem['category'];
    tags: WardrobeItem['tags'];
}

export interface TripPlan {
    mala: { peca: string; quantidade: number }[];
    comentario: string;
}

export interface StyleProfile {
    vibeDominante: string;
    paletaConsistente: string[];
    pecasChave: string[];
    sugestaoEvolucao: string;
}

export interface InspirationPiece {
    nome: string;
    categoria: WardrobeItem['category'];
    estilo: string;
}

export interface InspirationAnalysis {
    pecas: InspirationPiece[];
}

export interface DetoxSuggestion {
    suggestionText: string;
}

export interface ChatMessage {
    role: 'user' | 'model';
    text: string;
}

export interface ProactiveSuggestion {
    lookItems: {
        category: string;
        description: string;
    }[];
    justification: string;
}