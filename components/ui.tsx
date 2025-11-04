
import React, { ReactNode } from 'react';
import { ArrowLeft } from 'lucide-react';

interface HeaderProps {
  title: string;
  showBack: boolean;
  onBack: () => void;
}

export const Header: React.FC<HeaderProps> = ({ title, showBack, onBack }) => {
  return (
    <header className="bg-white p-4 shadow-sm z-10 flex items-center justify-between shrink-0">
      <button 
        onClick={onBack}
        className={`text-gray-600 transition-opacity ${showBack ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
      >
        <ArrowLeft />
      </button>
      <h1 className="text-2xl font-logo text-gray-800 text-center flex-grow">{title}</h1>
      <div className="w-8"></div>
    </header>
  );
};


export const Spinner: React.FC = () => {
    return (
        <div className="text-center p-8">
            <div className="border-4 border-gray-200 border-l-pink-500 rounded-full w-9 h-9 animate-spin mx-auto mb-4"></div>
        </div>
    );
}

interface FileUploadProps {
    onFileSelect: (file: File) => void;
    id: string;
    children: ReactNode;
    className?: string;
}

export const FileUpload: React.FC<FileUploadProps> = ({ onFileSelect, id, children, className }) => {
    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            onFileSelect(e.target.files[0]);
        }
    };

    return (
        <>
            <input 
                type="file" 
                id={id} 
                className="hidden" 
                accept="image/*"
                onChange={handleFileChange} 
            />
            <label htmlFor={id} className={className}>
                {children}
            </label>
        </>
    );
};
