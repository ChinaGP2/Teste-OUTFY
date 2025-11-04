import React from 'react';
import { Undo, Trash2 } from 'lucide-react';
import { DetoxItem } from '../../types';
import { PageProps } from '../../App';

export const DetoxBoxPage: React.FC<Pick<PageProps, 'detoxBox' | 'setDetoxBox' | 'setWardrobe'>> = ({ detoxBox, setDetoxBox, setWardrobe }) => {
    
    const handleRestore = (itemToRestore: DetoxItem) => {
        const { reason, ...wardrobeItem } = itemToRestore;
        setWardrobe(prev => [wardrobeItem, ...prev]);
        setDetoxBox(prev => prev.filter(item => item.id !== itemToRestore.id));
    };

    const handleRemove = (itemId: number) => {
        if (window.confirm('Esta ação é permanente. Deseja remover esta peça do aplicativo?')) {
             setDetoxBox(prev => prev.filter(item => item.id !== itemId));
        }
    };
    
    const toDonate = detoxBox.filter(i => i.reason === 'donate');
    const toSell = detoxBox.filter(i => i.reason === 'sell');

    if (detoxBox.length === 0) {
        return (
            <div className="p-4">
                 <h2 className="text-xl font-semibold text-gray-700 text-center mb-6">Caixa de Saída</h2>
                 <p className="text-center text-gray-500 mt-8">Sua caixa de saída está vazia.</p>
            </div>
        );
    }

    return (
        <div className="p-4 space-y-6">
            <h2 className="text-xl font-semibold text-gray-700 text-center">Caixa de Saída</h2>
            
            {toDonate.length > 0 && (
                <div>
                    <h3 className="font-semibold text-orange-600 mb-2 px-2">Para Doar ({toDonate.length})</h3>
                    <div className="space-y-3">
                        {toDonate.map(item => (
                            <div key={item.id} className="bg-white p-4 rounded-lg shadow-sm flex items-center gap-4">
                                <img src={item.image} className="w-16 h-16 rounded-md object-cover" alt="Peça para doar"/>
                                <div className="flex-grow">
                                    <p className="text-sm font-medium">{item.tags.estilo || 'Peça'} {item.tags.cor || ''}</p>
                                </div>
                                <button onClick={() => handleRestore(item)} className="p-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200"><Undo size={18}/></button>
                                <button onClick={() => handleRemove(item.id)} className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200"><Trash2 size={18}/></button>
                            </div>
                        ))}
                    </div>
                </div>
            )}
            
             {toSell.length > 0 && (
                <div>
                    <h3 className="font-semibold text-teal-600 mb-2 px-2">Para Vender ({toSell.length})</h3>
                    <div className="space-y-3">
                        {toSell.map(item => (
                            <div key={item.id} className="bg-white p-4 rounded-lg shadow-sm flex items-center gap-4">
                                <img src={item.image} className="w-16 h-16 rounded-md object-cover" alt="Peça para vender"/>
                                <div className="flex-grow">
                                    <p className="text-sm font-medium">{item.tags.estilo || 'Peça'} {item.tags.cor || ''}</p>
                                </div>
                                <button onClick={() => handleRestore(item)} className="p-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200"><Undo size={18}/></button>
                                <button onClick={() => handleRemove(item.id)} className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200"><Trash2 size={18}/></button>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};