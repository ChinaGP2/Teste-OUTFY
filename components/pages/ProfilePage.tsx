import React from 'react';
// FIX: The 'Page' type is exported from '../../types', not '../../App'.
import { PageProps } from '../../App';
import { Page } from '../../types';
import { Recycle, UserCheck, Luggage, ShoppingCart, History, Palette, MessageCircle } from 'lucide-react';

export const ProfilePage: React.FC<Pick<PageProps, 'navigateTo'>> = ({ navigateTo }) => {
    
    const ListItem: React.FC<{ page: Page; icon: React.ReactNode; label: string; }> = ({ page, icon, label }) => (
         <button onClick={() => navigateTo(page)} className="w-full text-left bg-white p-4 rounded-lg shadow-sm flex items-center hover:bg-gray-50 transition-colors">
            <div className="h-6 w-6 mr-4 text-gray-500 flex items-center justify-center">{icon}</div>
            <span className="font-medium text-gray-700">{label}</span>
        </button>
    );

    return (
        <div className="p-4">
            <h2 className="text-xl font-semibold text-gray-700 mb-6 px-2">Meu Perfil e Ferramentas</h2>
            <div className="space-y-3">
                <ListItem page="chat-ia" icon={<MessageCircle size={20}/>} label="Chat com IA"/>
                <ListItem page="historico" icon={<History size={20}/>} label="Histórico de Análises"/>
                <ListItem page="detox-wardrobe" icon={<Recycle size={20}/>} label="Detox de Guarda-Roupa"/>
                <ListItem page="perfil-estilo" icon={<UserCheck size={20}/>} label="Relatório de Estilo"/>
                <ListItem page="analise-cores" icon={<Palette size={20}/>} label="Minha Paleta de Cores"/>
                <ListItem page="planejador-viagem" icon={<Luggage size={20}/>} label="Planejador de Viagem"/>
                <ListItem page="analise-compra" icon={<ShoppingCart size={20}/>} label="Analisador de Compras"/>
            </div>
        </div>
    );
};