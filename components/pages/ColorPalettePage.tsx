import React, { useState } from 'react';
import { UserCheck } from 'lucide-react';
import { ColorPaletteAnalysis } from '../../types';
import { Spinner, FileUpload } from '../ui';
import * as geminiService from '../../services/geminiService';

export const ColorPalettePage: React.FC<{}> = () => {
    const [preview, setPreview] = useState<string | null>(null);
    const [analysis, setAnalysis] = useState<ColorPaletteAnalysis | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleFileSelect = async (selectedFile: File) => {
        setIsLoading(true);
        setError(null);
        setAnalysis(null);
        const base64 = await geminiService.fileToBase64(selectedFile);
        setPreview(base64);
        try {
            const result = await geminiService.analyzeColorPalette(base64);
            setAnalysis(result);
        } catch (e) {
            setError((e as Error).message);
        } finally {
            setIsLoading(false);
        }
    };
    
    if (isLoading || preview) {
        return (
            <div className="p-4">
                 {isLoading && <><Spinner/><p className="text-center text-gray-600">Analisando sua paleta...</p></>}
                 {error && <p className="text-red-500 text-center">{error}</p>}
                 {preview && <img src={preview} alt="Selfie" className="rounded-full w-32 h-32 mx-auto object-cover mb-4 border-4 border-white shadow-lg"/>}
                 {analysis && (
                     <div className="space-y-4 bg-white p-4 rounded-lg shadow-sm animate-fade-in">
                        <h3 className="font-bold text-2xl text-violet-600 mb-2 text-center">{analysis.estacao}</h3>
                        <p className="text-gray-600 text-sm mb-6 text-center">{analysis.descricao}</p>
                        <h4 className="font-semibold mb-3 text-gray-700">Suas Melhores Cores</h4>
                        <div className="grid grid-cols-6 gap-2 mb-6">
                            {analysis.melhoresCores.map(cor => <div key={cor.hex} className="text-center"><div className="w-10 h-10 rounded-full border-2 border-white shadow-md mx-auto" style={{backgroundColor:cor.hex}}></div><span className="text-xs text-gray-600">{cor.nome}</span></div>)}
                        </div>
                        <h4 className="font-semibold mb-3 text-gray-700">Sugestões de Combinação</h4>
                        <ul className="list-disc list-inside text-gray-600 text-sm space-y-1 mb-6">{analysis.combinacoes.map(c => <li key={c}>{c}</li>)}</ul>
                        <h4 className="font-semibold mb-3 text-red-600">Cores a Evitar</h4>
                        <div className="flex space-x-3">
                            {analysis.coresEvitar.map(cor => <div key={cor.hex} className="text-center"><div className="w-8 h-8 rounded-full border-2 border-white shadow-md mx-auto" style={{backgroundColor:cor.hex}}></div><span className="text-xs text-gray-600">{cor.nome}</span></div>)}
                        </div>
                     </div>
                 )}
            </div>
        );
    }

    return (
        <div className="p-4">
            <h2 className="text-xl font-semibold text-gray-700 text-center mb-2">Análise de Coloração</h2>
            <p className="text-gray-500 text-center mb-6">Envie uma selfie com luz natural e sem maquiagem para descobrir sua paleta.</p>
            <div className="bg-gray-100 border-2 border-dashed border-gray-300 rounded-xl p-8 flex flex-col items-center justify-center">
                <UserCheck className="text-gray-400 h-16 w-16 mb-4"/>
                <FileUpload id="cores-file" onFileSelect={handleFileSelect} className="bg-violet-500 text-white font-semibold py-3 px-6 rounded-lg shadow-md cursor-pointer">
                    Escolher Selfie
                </FileUpload>
            </div>
        </div>
    );
};