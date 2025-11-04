import React, { useState } from 'react';
import { ShoppingCart } from 'lucide-react';
import { ItemAnalysis, WardrobeItem } from '../../types';
import { PageProps } from '../../App';
import { Spinner, FileUpload } from '../ui';
import * as geminiService from '../../services/geminiService';

export const AnaliseCompraPage: React.FC<Pick<PageProps, 'wardrobe'>> = ({ wardrobe }) => {
    const [preview, setPreview] = useState<string | null>(null);
    const [newItem, setNewItem] = useState<ItemAnalysis | null>(null);
    const [combinations, setCombinations] = useState<WardrobeItem[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleFileSelect = async (selectedFile: File) => {
        setIsLoading(true);
        setError(null);
        setNewItem(null);
        setCombinations([]);
        const base64 = await geminiService.fileToBase64(selectedFile);
        setPreview(base64);
        try {
            const itemAnalysis = await geminiService.analyzePurchase(base64);
            setNewItem(itemAnalysis);

            const matches: WardrobeItem[] = [];
            if (itemAnalysis.tags?.estilo) {
                if (itemAnalysis.categoria === 'top' || itemAnalysis.categoria === 'outerwear') {
                    const compatibleBottoms = wardrobe.filter(item => item.category === 'bottom' && item.tags.estilo === itemAnalysis.tags.estilo);
                    if (compatibleBottoms.length > 0) matches.push(...compatibleBottoms);
                } else if (itemAnalysis.categoria === 'bottom') {
                     const compatibleTops = wardrobe.filter(item => item.category === 'top' && item.tags.estilo === itemAnalysis.tags.estilo);
                     if (compatibleTops.length > 0) matches.push(...compatibleTops);
                }
            }
            setCombinations(matches.slice(0, 3));
        } catch (e) {
            setError((e as Error).message);
        } finally {
            setIsLoading(false);
        }
    };

    if (isLoading || preview) {
         return (
             <div className="p-4">
                {isLoading && <><Spinner/><p className="text-center text-gray-600">Analisando peça...</p></>}
                {error && <p className="text-red-500 text-center">{error}</p>}
                {preview && <img src={preview} alt="Peça para comprar" className="rounded-xl mb-4 w-full" />}
                {newItem && (
                    <div className="space-y-4 bg-white p-4 rounded-lg shadow-sm animate-fade-in">
                        <div className="p-3 bg-blue-50 rounded-lg border border-blue-200 mb-4">
                            <h4 className="font-semibold text-blue-800">Sobre a Peça:</h4>
                            <p className="text-blue-700 text-sm">Esta é uma peça <span className="font-bold">{newItem.tags.estilo || 'desconhecido'}</span> na cor <span className="font-bold">{newItem.tags.cor || 'desconhecida'}</span>.</p>
                        </div>
                        <h4 className="font-semibold text-gray-700">Looks Possíveis:</h4>
                        {combinations.length > 0 ? (
                            combinations.map(item => {
                                const firstImage = (newItem.categoria === 'top' || newItem.categoria === 'outerwear') ? preview : item.image;
                                const secondImage = (newItem.categoria === 'top' || newItem.categoria === 'outerwear') ? item.image : preview;
                                return <div key={item.id} className="flex space-x-2 mt-2"><img src={firstImage!} className="w-1/2 rounded-lg shadow-sm" alt="Peça 1"/><img src={secondImage!} className="w-1/2 rounded-lg shadow-sm" alt="Peça 2"/></div>;
                            })
                        ) : (
                            <p className="text-sm text-gray-500">Não encontramos combinações fáceis com seu guarda-roupa atual, mas é uma ótima peça!</p>
                        )}
                    </div>
                )}
             </div>
         );
    }
    
    return (
        <div className="p-4">
            <h2 className="text-xl font-semibold text-gray-700 text-center mb-2">Analisador de Compras</h2>
            <p className="text-gray-500 text-center mb-6">Em dúvida na loja? Tire uma foto da peça e veja se ela combina com seu guarda-roupa.</p>
            <div className="bg-gray-100 border-2 border-dashed border-gray-300 rounded-xl p-8 flex flex-col items-center justify-center">
                <ShoppingCart className="text-gray-400 h-16 w-16 mb-4"/>
                <FileUpload id="compra-file" onFileSelect={handleFileSelect} className="bg-pink-500 text-white font-semibold py-3 px-6 rounded-lg shadow-md cursor-pointer">
                    Tirar Foto da Peça
                </FileUpload>
            </div>
        </div>
    );
};