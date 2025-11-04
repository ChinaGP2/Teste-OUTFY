import React from 'react';
import { PageProps } from '../../App';

export const HistoricoPage: React.FC<Pick<PageProps, 'history'>> = ({ history }) => {
    if (history.length === 0) {
        return (
            <div className="p-4">
                <h2 className="text-xl font-semibold text-gray-700 text-center mb-6">Histórico de Análises</h2>
                <p className="text-center text-gray-500 mt-8">Nenhum look analisado ainda.</p>
            </div>
        );
    }

    return (
        <div className="p-4">
            <h2 className="text-xl font-semibold text-gray-700 text-center mb-6">Histórico de Análises</h2>
            <div className="space-y-4">
                {history.map(item => (
                    <div key={item.id} className="bg-white p-4 rounded-lg shadow-sm flex space-x-4">
                        <img src={item.image} className="w-1/3 rounded-lg object-cover" alt="Look analisado"/>
                        <div className="w-2/3">
                            <p className="text-sm"><strong className="text-green-600">Ponto Forte:</strong> {item.analysis.pontoForte || 'N/A'}</p>
                            <p className="text-sm mt-2"><strong className="text-blue-500">Sugestão:</strong> {item.analysis.sugestao || 'N/A'}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};