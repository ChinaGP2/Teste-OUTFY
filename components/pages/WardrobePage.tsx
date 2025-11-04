import React, { useState, useMemo } from 'react';
import { Plus, Box, CheckSquare } from 'lucide-react';
import { PageProps } from '../../App';

export const WardrobePage: React.FC<Pick<PageProps, 'navigateTo' | 'wardrobe' | 'detoxBox'>> = ({ navigateTo, wardrobe, detoxBox }) => {
    const [filter, setFilter] = useState('');
    const filteredWardrobe = useMemo(() => {
        if (!filter) return wardrobe;
        const lowerFilter = filter.toLowerCase();
        return wardrobe.filter(item =>
            item.category?.toLowerCase().includes(lowerFilter) ||
            item.tags.cor?.toLowerCase().includes(lowerFilter) ||
            item.tags.estilo?.toLowerCase().includes(lowerFilter)
        );
    }, [wardrobe, filter]);
    
    return (
        <div className="p-4">
             <div className="flex justify-between items-center mb-4 px-2">
                <h2 className="text-xl font-semibold text-gray-700">Meu Guarda-Roupa</h2>
                <button onClick={() => navigateTo('add-item')} className="bg-sky-500 text-white rounded-full p-2 shadow-lg hover:bg-sky-600"><Plus/></button>
            </div>
            <div className="px-2 mb-4">
                <input type="text" value={filter} onChange={e => setFilter(e.target.value)} placeholder="Buscar por cor, estilo, categoria..." className="w-full p-3 border rounded-lg shadow-sm focus:ring-2 focus:ring-sky-500 focus:outline-none"/>
            </div>
             {detoxBox.length > 0 && (
                <div className="px-2 mb-4">
                    <button onClick={() => navigateTo('detox-box')} className="w-full bg-orange-100 text-orange-800 font-semibold p-3 rounded-lg shadow-sm flex items-center justify-center gap-2 hover:bg-orange-200">
                        <Box size={20}/>
                        Caixa de Saída ({detoxBox.length} itens)
                    </button>
                </div>
            )}
            {filteredWardrobe.length > 0 ? (
                <div className="grid grid-cols-3 gap-2">
                    {filteredWardrobe.map(item => (
                        <div key={item.id} className="aspect-square bg-gray-200 rounded-lg overflow-hidden relative">
                            <img src={item.image} alt="Peça de roupa" className="w-full h-full object-cover"/>
                             {(item.useCount ?? 0) > 0 && (
                                <div className="absolute bottom-1 right-1 bg-black bg-opacity-60 text-white text-xs rounded-full px-2 py-0.5 flex items-center font-medium">
                                    <CheckSquare size={10} className="mr-1"/>
                                    {item.useCount}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            ) : (
                <p className="text-center text-gray-500 mt-8 whitespace-pre-line">{wardrobe.length === 0 ? "Seu guarda-roupa está vazio.\nClique no '+' para adicionar sua primeira peça!" : "Nenhuma peça encontrada."}</p>
            )}
        </div>
    );
};
