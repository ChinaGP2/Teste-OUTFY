import React, { useState, useMemo } from 'react';
import { BrainCircuit } from 'lucide-react';
import { DetoxSuggestion } from '../../types';
import { PageProps } from '../../App';
import { Spinner } from '../ui';
import * as geminiService from '../../services/geminiService';

export const DetoxWardrobePage: React.FC<Pick<PageProps, 'wardrobe' | 'setWardrobe' | 'setDetoxBox'>> = ({ wardrobe, setWardrobe, setDetoxBox }) => {
    const forgottenItems = useMemo(() => {
        const sixMonthsAgo = new Date();
        sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);
        return wardrobe.filter(item => {
            if (!item.lastWorn) return true;
            return new Date(item.lastWorn) < sixMonthsAgo;
        });
    }, [wardrobe]);

    const [currentIndex, setCurrentIndex] = useState(0);
    const [suggestion, setSuggestion] = useState<DetoxSuggestion | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const currentItem = forgottenItems[currentIndex];

    const handleNext = () => {
        setSuggestion(null);
        setError(null);
        if (currentIndex < forgottenItems.length - 1) {
            setCurrentIndex(prev => prev + 1);
        } else {
             // Mark as finished if it's the last item
            setCurrentIndex(forgottenItems.length);
        }
    };

    const handleGetSuggestion = async () => {
        if (!currentItem) return;
        setIsLoading(true);
        setError(null);
        setSuggestion(null);
        try {
            const result = await geminiService.getDetoxSuggestion(currentItem, wardrobe);
            setSuggestion(result);
        } catch (e) {
            setError((e as Error).message);
        } finally {
            setIsLoading(false);
        }
    };

    const handleMoveToDetox = (reason: 'donate' | 'sell') => {
        if (!currentItem) return;
        setDetoxBox(prev => [...prev, { ...currentItem, reason }]);
        setWardrobe(prev => prev.filter(item => item.id !== currentItem.id));
        // Do not advance index here, as the item is removed from the source array,
        // the next item will naturally take its place at the current index.
        // We just need to trigger a re-render if it was the last item.
        if (currentIndex >= forgottenItems.length - 1) {
            setCurrentIndex(forgottenItems.length);
        }
    };

    if (forgottenItems.length === 0) {
        return <div className="p-4 text-center"><h2 className="text-xl font-semibold text-gray-700 text-center mb-6">Detox de Guarda-Roupa</h2><p className="text-gray-500 mt-8">Parabéns! Seu guarda-roupa está em dia. Nenhuma peça esquecida por aqui.</p></div>;
    }

    if (currentIndex >= forgottenItems.length) {
        return <div className="p-4 text-center"><h2 className="text-xl font-semibold text-gray-700 text-center mb-6">Detox Concluído!</h2><p className="text-gray-500 mt-8">Você organizou todas as suas peças esquecidas. Ótimo trabalho!</p></div>;
    }

    return (
        <div className="p-4">
            <h2 className="text-xl font-semibold text-gray-700 text-center mb-2">Detox de Guarda-Roupa</h2>
            <p className="text-sm text-gray-500 text-center mb-4">Peça {currentIndex + 1} de {forgottenItems.length}</p>
            <div className="bg-white p-4 rounded-lg shadow-lg">
                <img src={currentItem.image} className="w-full rounded-lg shadow-md mb-4" alt="Peça para detox"/>
                <p className="text-xs text-gray-500 text-center mb-4">
                    Última vez usado: {currentItem.lastWorn ? new Date(currentItem.lastWorn).toLocaleDateString('pt-BR') : 'Nunca'}
                </p>
                {isLoading && <Spinner/>}
                {error && <p className="text-red-500 text-center text-sm my-2">{error}</p>}
                {suggestion && (
                     <div className="p-3 bg-blue-50 rounded-lg border border-blue-200 my-4 animate-fade-in">
                        <h4 className="font-semibold text-blue-800 flex items-center gap-2"><BrainCircuit size={16}/> Dica da IA:</h4>
                        <p className="text-blue-700 text-sm mt-1">{suggestion.suggestionText}</p>
                    </div>
                )}
                {!suggestion && !isLoading && (
                    <button onClick={handleGetSuggestion} className="w-full text-sm bg-indigo-100 text-indigo-700 font-semibold py-2 rounded-lg mb-4 hover:bg-indigo-200">Ajudinha da IA</button>
                )}

                <div className="grid grid-cols-3 gap-2">
                    <button onClick={() => handleMoveToDetox('donate')} className="bg-orange-500 text-white font-semibold py-3 rounded-lg text-sm hover:bg-orange-600">Doar</button>
                    <button onClick={handleNext} className="bg-green-500 text-white font-semibold py-3 rounded-lg text-sm hover:bg-green-600">Manter</button>
                    <button onClick={() => handleMoveToDetox('sell')} className="bg-teal-500 text-white font-semibold py-3 rounded-lg text-sm hover:bg-teal-600">Vender</button>
                </div>
            </div>
        </div>
    );
};