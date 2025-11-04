import React, { useState } from 'react';
import { Camera } from 'lucide-react';
import { LookAnalysis } from '../../types';
import { PageProps } from '../../App';
import { Spinner, FileUpload } from '../ui';
import * as geminiService from '../../services/geminiService';

export const AnalyseLookPage: React.FC<Pick<PageProps, 'setHistory'>> = ({ setHistory }) => {
    const [preview, setPreview] = useState<string | null>(null);
    const [analysis, setAnalysis] = useState<LookAnalysis | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleFileSelect = async (selectedFile: File) => {
        setIsLoading(true);
        setError(null);
        setAnalysis(null);

        const base64 = await geminiService.fileToBase64(selectedFile);
        setPreview(base64);

        try {
            const result = await geminiService.analyzeLook(base64);
            setAnalysis(result);
            setHistory(prev => [{
                id: Date.now(),
                image: base64,
                analysis: { pontoForte: result.pontoForte, sugestao: result.sugestaoPratica }
            }, ...prev]);
        } catch (e) {
            setError((e as Error).message);
        } finally {
            setIsLoading(false);
        }
    };

    if (isLoading || preview) {
        return (
            <div className="p-4">
                {isLoading && <><Spinner/><p className="text-center text-gray-600">Analisando seu look...</p></>}
                {error && <p className="text-red-500 text-center">{error}</p>}
                {preview && <img src={preview} alt="Prévia do look" className="rounded-xl mb-4 w-full" />}
                {analysis && (
                    <div className="space-y-4 bg-white p-4 rounded-lg shadow-sm animate-fade-in">
                        <h3 className="font-semibold mb-2 text-lg text-pink-600">Análise OUTFY</h3>
                        <div>
                            <h4 className="font-semibold text-gray-700">Peças-Chave:</h4>
                            <div className="flex flex-wrap gap-2 mt-2">{analysis.pecasChave.map(p => <span key={p} className="bg-gray-200 text-gray-700 text-xs font-medium px-3 py-1 rounded-full">{p}</span>)}</div>
                        </div>
                        <div><h4 className="font-semibold text-gray-700">Vibe do Look:</h4><p className="text-gray-600 text-sm">{analysis.vibeDoLook}</p></div>
                        <div className="p-3 bg-green-50 rounded-lg border border-green-200"><h4 className="font-semibold text-green-800">Ponto Forte:</h4><p className="text-green-700 text-sm">{analysis.pontoForte}</p></div>
                        <div className="p-3 bg-blue-50 rounded-lg border border-blue-200 mt-2"><h4 className="font-semibold text-blue-800">Sugestão Prática:</h4><p className="text-blue-700 text-sm">{analysis.sugestaoPratica}</p></div>
                    </div>
                )}
            </div>
        );
    }

    return (
        <div className="p-4">
            <h2 className="text-xl font-semibold text-gray-700 text-center mb-2">Análise de Look</h2>
            <p className="text-gray-500 text-center mb-6">Envie uma foto do seu look para receber uma análise privada da I.A.</p>
            <div className="bg-gray-100 border-2 border-dashed border-gray-300 rounded-xl p-8 flex flex-col items-center justify-center">
                <Camera className="text-gray-400 h-16 w-16 mb-4"/>
                <FileUpload id="look-file" onFileSelect={handleFileSelect} className="bg-pink-500 text-white font-semibold py-3 px-6 rounded-lg shadow-md cursor-pointer">
                    Escolher Foto
                </FileUpload>
            </div>
        </div>
    );
};