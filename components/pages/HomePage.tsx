import React, { useState } from 'react';
import { Award, Sparkles, Camera, Bot } from 'lucide-react';
import { PageProps } from '../../App';
import { ProactiveSuggestion } from '../../types';
import { Spinner } from '../ui';
import * as geminiService from '../../services/geminiService';

export const HomePage: React.FC<Pick<PageProps, 'navigateTo' | 'wardrobe'>> = ({ navigateTo, wardrobe }) => {
    
    const [evento, setEvento] = useState('');
    const [suggestion, setSuggestion] = useState<ProactiveSuggestion | null>(null);
    const [isLoadingSuggestion, setIsLoadingSuggestion] = useState(false);
    const [suggestionError, setSuggestionError] = useState<string | null>(null);

    const handleGetSuggestion = () => {
        if (!evento) {
            alert('Por favor, descreva seu evento ou compromisso.');
            return;
        }
        setIsLoadingSuggestion(true);
        setSuggestion(null);
        setSuggestionError(null);

        navigator.geolocation.getCurrentPosition(
            async (position) => {
                try {
                    const coords = {
                        latitude: position.coords.latitude,
                        longitude: position.coords.longitude,
                    };
                    const result = await geminiService.getProactiveSuggestion(coords, evento, wardrobe);
                    setSuggestion(result);
                } catch (e) {
                    setSuggestionError((e as Error).message);
                } finally {
                    setIsLoadingSuggestion(false);
                }
            },
            (error) => {
                console.error(error);
                setSuggestionError('Não foi possível obter sua localização. Por favor, habilite a permissão nas configurações do seu navegador.');
                setIsLoadingSuggestion(false);
            }
        );
    };

    const ActionCard: React.FC<{
        title: string;
        description: string;
        icon: React.ReactNode;
        onClick: () => void;
        className: string;
    }> = ({ title, description, icon, onClick, className }) => (
        <button onClick={onClick} className={`p-4 rounded-xl shadow-lg w-full flex items-center gap-4 ${className}`}>
            <div className="bg-white bg-opacity-20 p-3 rounded-full">
                {icon}
            </div>
            <div>
                <h3 className="font-semibold text-white text-left">{title}</h3>
                <p className="text-white text-opacity-90 text-xs text-left">{description}</p>
            </div>
        </button>
    );

    return (
        <div className="p-4 space-y-4">
            <div className="text-center pt-4">
                <h2 className="text-2xl font-semibold text-gray-700">Bem-vinda de volta!</h2>
                <p className="text-gray-500 mt-1">Pronta para brilhar hoje?</p>
            </div>

            <div className="bg-white p-4 rounded-xl shadow-lg border border-indigo-100">
                <div className="flex items-center justify-between mb-3">
                    <h3 className="font-semibold text-lg text-gray-800">Assistente do Dia</h3>
                    <Bot className="text-indigo-500"/>
                </div>
                <p className="text-gray-600 text-sm mb-3">Qual o seu compromisso hoje? A IA sugere o look perfeito baseado no clima local.</p>
                <div className="space-y-3">
                    <input 
                        type="text" 
                        value={evento} 
                        onChange={e => setEvento(e.target.value)} 
                        placeholder="Ex: Reunião de trabalho, almoço" 
                        className="w-full p-3 border rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                    />
                    <button onClick={handleGetSuggestion} disabled={isLoadingSuggestion} className="w-full bg-indigo-500 text-white font-semibold py-3 rounded-lg hover:bg-indigo-600 transition-colors disabled:bg-indigo-300">
                        {isLoadingSuggestion ? 'Analisando...' : 'Gerar Sugestão'}
                    </button>
                </div>
                {isLoadingSuggestion && <Spinner />}
                {suggestionError && <p className="text-red-500 text-sm mt-3 text-center">{suggestionError}</p>}
                {suggestion && (
                    <div className="mt-4 animate-fade-in">
                        <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                            <h4 className="font-semibold text-blue-800">Sugestão OUTFY:</h4>
                            <ul className="list-disc list-inside text-blue-700 text-sm space-y-1 mt-2">
                                {suggestion.lookItems.map(item => <li key={item.description}><strong>{item.category}:</strong> {item.description}</li>)}
                            </ul>
                            <p className="text-blue-700 text-sm mt-2">{suggestion.justification}</p>
                        </div>
                    </div>
                )}
            </div>
            
            <div className="bg-white p-4 rounded-xl shadow-lg border border-pink-100">
                <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-lg text-gray-800">Desafio do Dia</h3>
                    <Award className="text-pink-500"/>
                </div>
                <p className="text-gray-600 text-sm mb-4">Crie um look monocromático usando peças do seu guarda-roupa.</p>
                <button onClick={() => navigateTo('montar-look')} className="w-full bg-pink-500 text-white font-semibold py-3 rounded-lg hover:bg-pink-600 transition-colors">Aceitar Desafio</button>
            </div>

            <div className="space-y-4 pt-2">
                 <ActionCard 
                    title="Analisar Look"
                    description="Receba um feedback da IA"
                    icon={<Sparkles size={24} className="text-white"/>}
                    onClick={() => navigateTo('analise-look')}
                    className="bg-gradient-to-br from-pink-500 to-orange-400"
                 />
                 <ActionCard 
                    title="Inspiração"
                    description="Recrie um look que amou"
                    icon={<Camera size={24} className="text-white"/>}
                    onClick={() => navigateTo('inspiracao')}
                    className="bg-gradient-to-br from-sky-500 to-indigo-500"
                 />
            </div>
        </div>
    );
};