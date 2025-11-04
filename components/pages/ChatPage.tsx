import React, { useState, useEffect, useRef } from 'react';
import { Send } from 'lucide-react';
import { PageProps } from '../../App';
import { ChatMessage } from '../../types';
import * as geminiService from '../../services/geminiService';
import { Chat } from '@google/genai';

export const ChatPage: React.FC<Pick<PageProps, 'wardrobe'>> = ({ wardrobe }) => {
    const [chatSession, setChatSession] = useState<Chat | null>(null);
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [userInput, setUserInput] = useState('');
    const [isLoading, setIsLoading] = useState(true);
    const messagesEndRef = useRef<null | HTMLDivElement>(null);

    useEffect(() => {
        const initChat = async () => {
            const session = geminiService.startChatSession(wardrobe);
            setChatSession(session);

            // Get the initial message from the model
            try {
                // The system prompt already instructs the model to greet the user.
                // We send a simple message to trigger the first response.
                const response = await session.sendMessage({ message: "Olá, me dê as boas-vindas." });
                setMessages([{ role: 'model', text: response.text }]);
            } catch (e) {
                setMessages([{ role: 'model', text: "Olá! Sou sua assistente de estilo OUTFY. Como posso te ajudar a montar um look incrível hoje?" }]);
                console.error("Error getting initial chat message:", e);
            } finally {
                setIsLoading(false);
            }
        };
        initChat();
    }, [wardrobe]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const handleSendMessage = async () => {
        if (!userInput.trim() || !chatSession || isLoading) return;

        const userMessage: ChatMessage = { role: 'user', text: userInput };
        setMessages(prev => [...prev, userMessage]);
        const currentInput = userInput;
        setUserInput('');
        setIsLoading(true);

        try {
            const response = await chatSession.sendMessage({ message: currentInput });
            const modelMessage: ChatMessage = { role: 'model', text: response.text };
            setMessages(prev => [...prev, modelMessage]);
        } catch (e) {
            const errorMessage: ChatMessage = { role: 'model', text: "Desculpe, não consegui processar sua mensagem. Tente novamente." };
            setMessages(prev => [...prev, errorMessage]);
            console.error("Error sending message:", e);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="h-full flex flex-col">
             <div className="flex-grow overflow-y-auto space-y-4 p-4">
                {messages.map((msg, index) => (
                    <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`p-3 rounded-2xl max-w-xs md:max-w-md shadow-sm ${msg.role === 'user' ? 'bg-pink-500 text-white rounded-br-none' : 'bg-gray-200 text-gray-800 rounded-bl-none'}`}>
                            <p className="text-sm whitespace-pre-wrap">{msg.text}</p>
                        </div>
                    </div>
                ))}
                {isLoading && messages.length > 0 && (
                    <div className="flex justify-start">
                         <div className="p-3 rounded-2xl max-w-xs md:max-w-md bg-gray-200 text-gray-800 rounded-bl-none">
                            <div className="flex items-center gap-2">
                                <span className="h-2 w-2 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                                <span className="h-2 w-2 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                                <span className="h-2 w-2 bg-gray-400 rounded-full animate-bounce"></span>
                            </div>
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>
            <div className="shrink-0 flex items-center gap-2 p-4 border-t border-gray-200 bg-white">
                <input
                    type="text"
                    value={userInput}
                    onChange={(e) => setUserInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    placeholder="Pergunte sobre seu estilo..."
                    className="w-full p-3 border rounded-full shadow-sm focus:ring-2 focus:ring-pink-500 focus:outline-none"
                    disabled={isLoading}
                />
                <button
                    onClick={handleSendMessage}
                    disabled={isLoading || !userInput.trim()}
                    className="bg-pink-500 text-white rounded-full p-3 shadow-md hover:bg-pink-600 disabled:bg-pink-300 disabled:cursor-not-allowed transition-colors"
                    aria-label="Enviar mensagem"
                >
                    <Send size={20} />
                </button>
            </div>
        </div>
    );
};
