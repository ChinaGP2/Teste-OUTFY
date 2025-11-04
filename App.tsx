import React, { useState, useCallback, useMemo } from 'react';
import { Page, WardrobeItem, HistoryItem, SavedLook, DetoxItem, Tab } from './types';
import useLocalStorage from './hooks/useLocalStorage';
import { Header } from './components/ui';
import { TabBar } from './components/navigation/TabBar';

// Import all page components
import { HomePage } from './components/pages/HomePage';
import { AnalyseLookPage } from './components/pages/AnalyseLookPage';
import { ColorPalettePage } from './components/pages/ColorPalettePage';
import { WardrobePage } from './components/pages/WardrobePage';
import { AddItemPage } from './components/pages/AddItemPage';
import { MontarLookPage } from './components/pages/MontarLookPage';
import { HistoricoPage } from './components/pages/HistoricoPage';
import { AnaliseCompraPage } from './components/pages/AnaliseCompraPage';
import { PlanejadorViagemPage } from './components/pages/PlanejadorViagemPage';
import { PerfilEstiloPage } from './components/pages/PerfilEstiloPage';
import { InspiracaoPage } from './components/pages/InspiracaoPage';
import { LookbookPage } from './components/pages/LookbookPage';
import { DetoxWardrobePage } from './components/pages/DetoxWardrobePage';
import { DetoxBoxPage } from './components/pages/DetoxBoxPage';
import { ProfilePage } from './components/pages/ProfilePage';
import { ChatPage } from './components/pages/ChatPage';


export interface PageProps {
    navigateTo: (page: Page) => void;
    goBack: () => void;
    wardrobe: WardrobeItem[];
    setWardrobe: React.Dispatch<React.SetStateAction<WardrobeItem[]>>;
    history: HistoryItem[];
    setHistory: React.Dispatch<React.SetStateAction<HistoryItem[]>>;
    lookbook: SavedLook[];
    setLookbook: React.Dispatch<React.SetStateAction<SavedLook[]>>;
    wearItems: (itemIds: number[]) => void;
    detoxBox: DetoxItem[];
    setDetoxBox: React.Dispatch<React.SetStateAction<DetoxItem[]>>;
}


const pageTitles: Record<Page, string> = {
    'home': 'OUTFY',
    'analise-look': 'Analisar Look',
    'guarda-roupa': 'Guarda-Roupa',
    'add-item': 'Adicionar Peça',
    'analise-cores': 'Minha Paleta',
    'montar-look': 'Montar Look',
    'historico': 'Histórico',
    'analise-compra': 'Analisar Compra',
    'planejador-viagem': 'Mala Inteligente',
    'perfil-estilo': 'Perfil de Estilo',
    'inspiracao': 'InspirAção',
    'lookbook': 'Meu Lookbook',
    'detox-wardrobe': 'Detox de Guarda-Roupa',
    'detox-box': 'Caixa de Saída',
    'perfil': 'Perfil',
    'chat-ia': 'Chat com IA',
};

const App: React.FC = () => {
    const [wardrobe, setWardrobe] = useLocalStorage<WardrobeItem[]>('outfy_wardrobe', []);
    const [history, setHistory] = useLocalStorage<HistoryItem[]>('outfy_history', []);
    const [lookbook, setLookbook] = useLocalStorage<SavedLook[]>('outfy_lookbook', []);
    const [detoxBox, setDetoxBox] = useLocalStorage<DetoxItem[]>('outfy_detox_box', []);
    
    // New navigation state
    const [pageStack, setPageStack] = useState<Page[]>(['home']);
    
    const currentPage = pageStack[pageStack.length - 1];
    const activeTab = useMemo<Tab>(() => {
        if (['guarda-roupa', 'add-item', 'detox-box'].includes(currentPage)) return 'guarda-roupa';
        if (currentPage === 'lookbook') return 'lookbook';
        if (['perfil', 'historico', 'perfil-estilo', 'planejador-viagem', 'detox-wardrobe', 'chat-ia'].includes(currentPage)) return 'perfil';
        return 'home';
    }, [currentPage]);


    const navigateTo = useCallback((page: Page) => {
        setPageStack(prev => [...prev, page]);
    }, []);

    const goBack = useCallback(() => {
        if (pageStack.length > 1) {
            setPageStack(prev => prev.slice(0, -1));
        }
    }, [pageStack.length]);

    const changeTab = useCallback((tab: Tab) => {
         // Reset stack to the root page of the tab
        if (tab === 'home') setPageStack(['home']);
        else if (tab === 'guarda-roupa') setPageStack(['guarda-roupa']);
        else if (tab === 'lookbook') setPageStack(['lookbook']);
        else if (tab === 'perfil') setPageStack(['perfil']);
    }, []);
    
     const wearItems = useCallback((itemIds: number[]) => {
        setWardrobe(currentWardrobe =>
            currentWardrobe.map(item => {
                if (itemIds.includes(item.id)) {
                    return {
                        ...item,
                        useCount: (item.useCount || 0) + 1,
                        lastWorn: new Date().toISOString(),
                    };
                }
                return item;
            })
        );
        alert('Contagem de uso atualizada! Bom look!');
    }, [setWardrobe]);

    const renderPage = () => {
        const props: PageProps = { navigateTo, goBack, wardrobe, setWardrobe, history, setHistory, lookbook, setLookbook, wearItems, detoxBox, setDetoxBox };
        
        switch (currentPage) {
            case 'home': return <HomePage {...props} />;
            case 'perfil': return <ProfilePage {...props} />;
            case 'analise-look': return <AnalyseLookPage {...props} />;
            case 'analise-cores': return <ColorPalettePage />;
            case 'guarda-roupa': return <WardrobePage {...props} />;
            case 'add-item': return <AddItemPage {...props} />;
            case 'montar-look': return <MontarLookPage {...props} />;
            case 'historico': return <HistoricoPage {...props} />;
            case 'analise-compra': return <AnaliseCompraPage {...props} />;
            case 'planejador-viagem': return <PlanejadorViagemPage {...props} />;
            case 'perfil-estilo': return <PerfilEstiloPage {...props} />;
            case 'inspiracao': return <InspiracaoPage {...props} />;
            case 'lookbook': return <LookbookPage {...props} />;
            case 'detox-wardrobe': return <DetoxWardrobePage {...props} />;
            case 'detox-box': return <DetoxBoxPage {...props} />;
            case 'chat-ia': return <ChatPage {...props} />;
            default: return <HomePage {...props} />;
        }
    };

    const isRootPage = ['home', 'guarda-roupa', 'lookbook', 'perfil'].includes(currentPage);

    return (
        <div className="w-full max-w-sm mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden h-[95vh] md:h-[85vh] flex flex-col">
            <Header 
                title={pageTitles[currentPage]}
                showBack={!isRootPage}
                onBack={goBack}
            />
            <main className="flex-grow overflow-y-auto bg-gray-50 relative">
                <div className="animate-fade-in">
                    {renderPage()}
                </div>
            </main>
             <TabBar activeTab={activeTab} onTabChange={changeTab} onPlusClick={() => navigateTo('montar-look')} />
        </div>
    );
};

export default App;