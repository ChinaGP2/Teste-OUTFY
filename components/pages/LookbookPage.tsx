import React from 'react';
import { CheckSquare, Trash2 } from 'lucide-react';
import { WardrobeItem } from '../../types';
import { PageProps } from '../../App';

export const LookbookPage: React.FC<Pick<PageProps, 'lookbook' | 'setLookbook' | 'wardrobe' | 'wearItems'>> = ({ lookbook, setLookbook, wardrobe, wearItems }) => {
    
    const handleRemoveLook = (lookId: number) => {
        if (window.confirm('Tem certeza que deseja remover este look do seu Lookbook?')) {
            setLookbook(prev => prev.filter(look => look.id !== lookId));
        }
    };

    if (lookbook.length === 0) {
        return (
            <div className="p-4">
                <h2 className="text-xl font-semibold text-gray-700 text-center mb-6">Meu Lookbook</h2>
                <p className="text-center text-gray-500 mt-8">Seu Lookbook está vazio.<br/>Salve looks na tela "Montar Look"!</p>
            </div>
        );
    }

    return (
        <div className="p-4">
            <h2 className="text-xl font-semibold text-gray-700 text-center mb-6">Meu Lookbook</h2>
            <div className="space-y-6">
                {lookbook.map(savedLook => {
                    const lookItems = savedLook.itemIds.map(id => wardrobe.find(item => item.id === id)).filter(Boolean) as WardrobeItem[];
                    if (lookItems.length === 0) return null;

                    return (
                        <div key={savedLook.id} className="bg-white p-4 rounded-lg shadow-sm">
                            <div className="grid grid-cols-2 gap-2 mb-4">
                                {lookItems.map(item => <img key={item.id} src={item.image} className="w-full rounded-lg shadow-md" alt="Peça de look"/>)}
                            </div>
                            <div className="flex space-x-2">
                                <button onClick={() => wearItems(savedLook.itemIds)} className="w-full bg-green-500 text-white font-semibold py-3 rounded-lg flex items-center justify-center gap-2 hover:bg-green-600"><CheckSquare size={18}/> Usar este Look</button>
                                <button onClick={() => handleRemoveLook(savedLook.id)} className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200"><Trash2 size={18}/></button>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};