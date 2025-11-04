import React, { useState } from 'react';
import { Save, CheckSquare } from 'lucide-react';
import { WardrobeItem, SavedLook } from '../../types';
import { PageProps } from '../../App';
import { Spinner } from '../ui';


export const MontarLookPage: React.FC<Pick<PageProps, 'wardrobe' | 'setLookbook' | 'wearItems'>> = ({ wardrobe, setLookbook, wearItems }) => {
    const [isLoading, setIsLoading] = useState(false);
    const [outfit, setOutfit] = useState<WardrobeItem[] | null>(null);
    const [error, setError] = useState<string | null>(null);

    const generateOutfit = (occasionStyle: string) => {
        setIsLoading(true);
        setOutfit(null);
        setError(null);
        
        setTimeout(() => { 
            const tops = wardrobe.filter(p => (p.category === 'top' || p.category === 'outerwear') && p.tags.estilo === occasionStyle);
            const fullBody = wardrobe.filter(p => p.category === 'full-body' && p.tags.estilo === occasionStyle);
            const bottoms = wardrobe.filter(p => p.category === 'bottom' && p.tags.estilo === occasionStyle);

            if (fullBody.length > 0 && (tops.length === 0 || bottoms.length === 0 || Math.random() > 0.5) ) {
                 const randomFullBody = fullBody[Math.floor(Math.random() * fullBody.length)];
                 setOutfit([randomFullBody]);
            } else if (tops.length > 0 && bottoms.length > 0) {
                const randomTop = tops[Math.floor(Math.random() * tops.length)];
                const randomBottom = bottoms[Math.floor(Math.random() * bottoms.length)];
                setOutfit([randomTop, randomBottom]);
            } else {
                setError("Seu guarda-roupa não tem peças com o estilo selecionado. Tente adicionar mais peças!");
            }
            setIsLoading(false);
        }, 500);
    };

    const handleSaveLook = () => {
        if (!outfit) return;
        const newLook: SavedLook = {
            id: Date.now(),
            itemIds: outfit.map(item => item.id),
        };
        setLookbook(prev => [newLook, ...prev]);
        alert('Look salvo no seu Lookbook!');
    };
    
    const handleWearLook = () => {
        if (!outfit) return;
        wearItems(outfit.map(item => item.id));
    };

    const ChoiceButton: React.FC<{ label: string, occasion: string }> = ({ label, occasion }) => (
        <button 
            className="w-full bg-white p-3 rounded-lg shadow-sm border border-transparent hover:border-pink-200 hover:bg-pink-50 transition-all duration-200 text-gray-700 font-medium" 
            onClick={() => generateOutfit(occasion)}
        >
            {label}
        </button>
    );

    return (
        <div className="p-4">
            <h2 className="text-xl font-semibold text-gray-700 text-center mb-2">Montador de Looks</h2>
            <p className="text-gray-600 text-center mb-6">Para qual ocasião você precisa de um look?</p>
            <div className="space-y-3 mb-6">
                <ChoiceButton label="Casual" occasion="casual" />
                <ChoiceButton label="Trabalho" occasion="trabalho" />
                <ChoiceButton label="Festa" occasion="festa" />
            </div>
            {isLoading && <><Spinner/><p className="text-center text-gray-600">Montando seu look...</p></>}
            {error && <p className="text-center text-gray-600 mt-8">{error}</p>}
            {outfit && (
                <div className="space-y-4 animate-fade-in">
                    {outfit.map(item => <img key={item.id} src={item.image} className="w-full rounded-lg shadow-md" alt="Peça de look"/>)}
                    <div className="flex space-x-2">
                        <button onClick={handleSaveLook} className="w-full bg-sky-500 text-white font-semibold py-3 rounded-lg flex items-center justify-center gap-2 hover:bg-sky-600"><Save size={18}/> Salvar Look</button>
                        <button onClick={handleWearLook} className="w-full bg-green-500 text-white font-semibold py-3 rounded-lg flex items-center justify-center gap-2 hover:bg-green-600"><CheckSquare size={18}/> Usar Look</button>
                    </div>
                </div>
            )}
        </div>
    );
};