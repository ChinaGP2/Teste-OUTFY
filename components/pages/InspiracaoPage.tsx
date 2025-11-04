import React, { useState } from 'react';
import { Camera } from 'lucide-react';
import { PageProps } from '../../App';
import { Spinner, FileUpload } from '../ui';
import * as geminiService from '../../services/geminiService';

export const InspiracaoPage: React.FC<Pick<PageProps, 'wardrobe'>> = ({ wardrobe }) => {
    const [preview, setPreview] = useState<string | null>(null);
    const [matches, setMatches] = useState<{pecaInspiracao: string; pecaUsuario: string}[] | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleFileSelect = async (selectedFile: File) => {
        setIsLoading(true);
        setError(null);
        setMatches(null);
        const base64 = await geminiService.fileToBase64(selectedFile);
        setPreview(base64);

        try {
            const analysis = await geminiService.analyzeInspiration(base64);
            
            const foundMatches: {pecaInspiracao: string; pecaUsuario: string}[] = [];
            analysis.pecas.forEach(peca => {
                let found = wardrobe.find(item => item.category === peca.categoria && item.tags.estilo === peca.estilo);
                if (!found) {
                    found = wardrobe.find(item => item.category === peca.categoria);
                }
                if (found) {
                    foundMatches.push({ pecaInspiracao: peca.nome, pecaUsuario: found.image });
                }
            });
            setMatches(foundMatches);
        } catch (e) {
            setError((e as Error).message);
        } finally {
            setIsLoading(false);
        }
    };

    if (isLoading || preview) {
        return (
            <div className="p-4">
                {isLoading && <><Spinner/><p className="text-center text-gray-600">Buscando em seu guarda-roupa...</p></>}
                {error && <p className="text-red-500 text-center">{error}</p>}
                {preview && (
                    <div className="space-y-4">
                        <div>
                            <h3 className="font-semibold text-gray-700 mb-2">Look de Inspiração:</h3>
                            <img src={preview} alt="Look de inspiração" className="rounded-xl mb-4 w-full"/>
                        </div>
                         {matches && (
                            <div className="animate-fade-in">
                                <h3 className="font-semibold text-lg text-pink-600 mb-4">Encontramos {matches.length} peças similares!</h3>
                                {matches.length > 0 ? (
                                    <div className="space-y-3">
                                        {matches.map(match => (
                                            <div key={match.pecaInspiracao} className="flex items-center space-x-3 bg-white p-3 rounded-lg shadow-sm">
                                                <div className="w-1/2">
                                                    <p className="text-xs font-medium text-gray-500 mb-1">Para substituir:</p>
                                                    <span className="text-sm font-semibold text-gray-700">{match.pecaInspiracao}</span>
                                                </div>
                                                <div className="w-1/2"><img src={match.pecaUsuario} className="w-full rounded-md shadow" alt="Sua peça"/></div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <p className="text-gray-500 text-sm">Não encontramos peças similares, mas é uma ótima inspiração para sua próxima compra!</p>
                                )}
                            </div>
                        )}
                    </div>
                )}
            </div>
        );
    }
    
    return (
        <div className="p-4">
            <h2 className="text-xl font-semibold text-gray-700 text-center mb-2">InspirAção</h2>
            <p className="text-gray-500 text-center mb-6">Envie um print de um look que você amou e veja como recriá-lo com suas peças!</p>
            <div className="bg-gray-100 border-2 border-dashed border-gray-300 rounded-xl p-8 flex flex-col items-center justify-center">
                <Camera className="text-gray-400 h-16 w-16 mb-4"/>
                <FileUpload id="inspiracao-file" onFileSelect={handleFileSelect} className="bg-pink-500 text-white font-semibold py-3 px-6 rounded-lg shadow-md cursor-pointer">
                    Escolher Print
                </FileUpload>
            </div>
        </div>
    );
};