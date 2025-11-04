import React, { useState } from 'react';
import { TripPlan } from '../../types';
import { PageProps } from '../../App';
import { Spinner } from '../ui';
import * as geminiService from '../../services/geminiService';

export const PlanejadorViagemPage: React.FC<Pick<PageProps, 'wardrobe'>> = ({ wardrobe }) => {
    const [destination, setDestination] = useState('');
    const [days, setDays] = useState('');
    const [plan, setPlan] = useState<TripPlan | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [formSubmitted, setFormSubmitted] = useState(false);
    
    const handleGenerate = async () => {
        if (!destination || !days) {
            alert("Por favor, preencha o destino e a duração.");
            return;
        }
        setIsLoading(true);
        setError(null);
        setPlan(null);
        setFormSubmitted(true);
        try {
            const result = await geminiService.planTrip(destination, days, wardrobe);
            setPlan(result);
        } catch (e) {
            setError((e as Error).message);
        } finally {
            setIsLoading(false);
        }
    };
    
    if (formSubmitted) {
        return (
            <div className="p-4">
                 {isLoading && <><Spinner/><p className="text-center text-gray-600">Planejando sua mala...</p></>}
                 {error && <p className="text-red-500 text-center">{error}</p>}
                 {plan && (
                     <div className="animate-fade-in">
                        <h3 className="text-lg font-semibold text-gray-800 mb-4">Mala Inteligente para {destination}</h3>
                        <div className="space-y-4 bg-white p-4 rounded-lg shadow-sm">
                            <h4 className="font-semibold text-gray-700">Itens Essenciais:</h4>
                            <ul className="list-disc list-inside text-gray-600 text-sm space-y-1 mb-4">
                                {plan.mala.map(item => <li key={item.peca}><strong>{item.quantidade}x</strong> {item.peca}</li>)}
                            </ul>
                            <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                                <h4 className="font-semibold text-blue-800">Dica do OUTFY:</h4>
                                <p className="text-blue-700 text-sm">{plan.comentario}</p>
                            </div>
                        </div>
                     </div>
                 )}
            </div>
        );
    }

    return (
        <div className="p-4">
            <h2 className="text-xl font-semibold text-gray-700 text-center mb-2">Planejador de Viagem</h2>
            <p className="text-gray-500 text-center mb-6">A I.A. vai montar uma mala inteligente com as peças do seu guarda-roupa.</p>
            <div className="space-y-4">
                <input type="text" value={destination} onChange={e => setDestination(e.target.value)} placeholder="Destino (ex: Praia, Neve, Paris)" className="w-full p-3 border rounded-lg shadow-sm"/>
                <input type="number" value={days} onChange={e => setDays(e.target.value)} placeholder="Duração (dias)" className="w-full p-3 border rounded-lg shadow-sm"/>
                <button onClick={handleGenerate} className="w-full bg-indigo-500 text-white font-semibold py-3 rounded-lg shadow-md hover:bg-indigo-600">Gerar Mala Inteligente</button>
            </div>
        </div>
    );
};