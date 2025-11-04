import React from 'react';
import { Home, Shirt, Plus, User, BookOpen } from 'lucide-react';
import { Tab } from '../../types';

interface TabBarProps {
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
  onPlusClick: () => void;
}

const TabBarButton: React.FC<{
  label: string;
  icon: React.ReactNode;
  isActive: boolean;
  onClick: () => void;
}> = ({ label, icon, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={`flex flex-col items-center justify-center w-full h-full transition-colors ${
      isActive ? 'text-pink-500' : 'text-gray-500 hover:text-pink-400'
    }`}
  >
    {icon}
    <span className="text-xs font-medium">{label}</span>
  </button>
);

export const TabBar: React.FC<TabBarProps> = ({ activeTab, onTabChange, onPlusClick }) => {
  return (
    <footer className="h-16 bg-white shadow-[0_-2px_10px_rgba(0,0,0,0.05)] grid grid-cols-5 items-center shrink-0 relative">
      <TabBarButton
        label="Início"
        icon={<Home size={24} />}
        isActive={activeTab === 'home'}
        onClick={() => onTabChange('home')}
      />
       <TabBarButton
        label="Guarda-Roupa"
        icon={<Shirt size={24} />}
        isActive={activeTab === 'guarda-roupa'}
        onClick={() => onTabChange('guarda-roupa')}
      />
      
      {/* Central Action Button Placeholder */}
      <div />

      <TabBarButton
        label="Lookbook"
        icon={<BookOpen size={24} />}
        isActive={activeTab === 'lookbook'}
        onClick={() => onTabChange('lookbook')}
      />
      
      <TabBarButton
        label="Perfil"
        icon={<User size={24} />}
        isActive={activeTab === 'perfil'}
        onClick={() => onTabChange('perfil')}
      />

      {/* Central Action Button (Floating) */}
      <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2">
          <button 
            onClick={onPlusClick}
            className="w-16 h-16 bg-gradient-to-br from-pink-500 to-orange-400 rounded-full flex items-center justify-center text-white shadow-lg transform hover:scale-110 transition-transform"
            aria-label="Montar Look"
          >
              <Plus size={32} />
          </button>
      </div>
    </footer>
  );
};