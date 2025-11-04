import React, { useState } from 'react';
import { Shirt } from 'lucide-react';
import { WardrobeItem } from '../../types';
import { PageProps } from '../../App';
import { Spinner } from '../ui';
import * as geminiService from '../../services/geminiService';

export const AddItemPage: React.FC<Pick<PageProps, 'setWardrobe' | 'goBack'>> = ({ setWardrobe, goBack }) => {
    const [isLoading, setIsLoading] = useState(false);
    const [loadingText, setLoadingText] = useState("");

    const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const files = event.target.files;
        if (!files || files.length === 0) return;
        setIsLoading(true);

        const newItems: WardrobeItem[] = [];
        for (let i = 0; i < files.length; i++) {
            const file = files[i];
            setLoadingText(`Catalogando peça ${i + 1} de ${files.length}...`);
            try {
                const base64 = await geminiService.fileToBase64(file);
                const analysis = await geminiService.categorizeItem(base64);
                newItems.push({
                    id: Date.now() + i,
                    image: base64,
                    category: analysis.categoria || 'unknown',
                    tags: analysis.tags || {},
                    useCount: 0,
                    lastWorn: new Date().toISOString()
                });
            } catch (error) {
                console.error("Erro ao catalogar peça:", error);
                const base64 = await geminiService.fileToBase64(file);
                 newItems.push({
                    id: Date.now() + i,
                    image: base64,
                    category: 'unknown',
                    tags: {},
                    useCount: 0,
                    lastWorn: new Date().toISOString()
                });
            }
        }
        setWardrobe(prev => [...newItems, ...prev]);
        setIsLoading(false);
        goBack();
    };

    return (
        <div className="p-4 text-center">
             <h2 className="text-xl font-semibold text-gray-700 text-center mb-2">Adicionar Peças</h2>
             <p className="text-gray-500 text-center mb-6">Selecione uma ou mais fotos para catalogar no seu guarda-roupa.</p>
             {isLoading ? (
                <div className="text-center p-8">
                    <Spinner/>
                    <p>{loadingText}</p>
                </div>
             ) : (
                <div className="bg-gray-100 border-2 border-dashed border-gray-300 rounded-xl p-8 flex flex-col items-center justify-center">
                    <Shirt className="text-gray-400 h-16 w-16 mb-4"/>
                    <input type="file" id="item-file-input" className="hidden" accept="image/*" multiple onChange={handleFileChange}/>
                    <label htmlFor="item-file-input" className="bg-sky-500 text-white font-semibold py-3 px-6 rounded-lg shadow-md cursor-pointer">
                        Escolher Foto(s)
                    </label>
                </div>
             )}
        </div>
    );
};