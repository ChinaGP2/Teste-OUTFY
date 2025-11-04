import React, { useState } from 'react';
import { Lock } from 'lucide-react';
import { StyleProfile } from '../../types';
import { PageProps } from '../../App';
import { Spinner } from '../ui';
import * as geminiService from '../../services/geminiService';


export const PerfilEstiloPage: React.FC<Pick<PageProps, 'history'>> = ({ history }) => {
    const STYLE_PROFILE_THRESHOLD = 3;
    const [profile, setProfile] = useState<StyleProfile | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    
    const handleGenerate = async () => {
        setIsLoading(true);
        setError(null);
        setProfile(null);
        try {
            const result = await geminiService.generateStyleProfile(history);
            setProfile(result);
        } catch (e) {
            setError((e as Error).message);
        } finally {
            setIsLoading(false);
        }
    };

    if (history.length < STYLE_PROFILE_THRESHOLD) {
        return (
            <div className="p-4">
                <div className="text-center p-8 bg-white rounded-lg shadow-sm mt-4">
                    <Lock className="h-16 w-16 mx-auto text-gray-400 mb-4"/>
                    <h3 className="font-semibold text-lg text-gray-700">Desbloqueie seu Perfil de Estilo!</h3>
                    <p className="text-gray-500 mt-2">Analise mais {STYLE_PROFILE_THRESHOLD - history.length} look(s) para a I.A. aprender sobre seu estilo.</p>
                </div>
            </div>
        );
    }
    
    return (
        <div className="p-4">
            <h2 className="text-xl font-semibold text-gray-700 text-center mb-2">Meu Perfil de Estilo</h2>
            
            {!profile && !isLoading && !error && (
                 <p className="text-gray-500 text-center mb-6">A I.A. analisou seu histórico de looks. Clique para gerar seu relatório de estilo!</p>
            )}

            {!profile && !isLoading && (
                <button onClick={handleGenerate} className="w-full bg-indigo-500 text-white font-semibold py-3 rounded-lg shadow-md hover:bg-indigo-600">Gerar Relatório de Estilo</button>
            )}

            {isLoading && <><Spinner/><p className="text-center text-gray-600">Gerando seu relatório...</p></>}
            {error && <p className="text-red-500 text-center">{error}</p>}

            {profile && (
                <div className="space-y-4 mt-6 animate-fade-in">
                    <div className="bg-white p-4 rounded-lg shadow-sm"><h4 className="font-semibold text-gray-700 mb-2">Sua Vibe Dominante:</h4><p className="text-lg text-pink-600 font-medium">{profile.vibeDominante}</p></div>
                    <div className="bg-white p-4 rounded-lg shadow-sm"><h4 className="font-semibold text-gray-700 mb-2">Sua Paleta Consistente:</h4><div className="flex space-x-3">{profile.paletaConsistente.map(c => <div key={c} className="w-8 h-8 rounded-full border" style={{backgroundColor:c}}></div>)}</div></div>
                    <div className="bg-white p-4 rounded-lg shadow-sm"><h4 className="font-semibold text-gray-700 mb-2">Peças-Chave Identificadas:</h4><div className="flex flex-wrap gap-2 mt-1">{profile.pecasChave.map(p => <span key={p} className="bg-gray-200 text-gray-700 text-xs font-medium px-3 py-1 rounded-full">{p}</span>)}</div></div>
                    <div className="p-3 bg-blue-50 rounded-lg border border-blue-200 mt-2"><h4 className="font-semibold text-blue-800">Próximo Passo:</h4><p className="text-blue-700 text-sm">{profile.sugestaoEvolucao}</p></div>
                </div>
            )}
        </div>
    );
};