import React, { useEffect, useRef, useState } from 'react';
import { ChatMessage } from '../types';
import { Button } from './Button';
import { MarkdownRenderer } from './MarkdownRenderer';
import { Send, Bot, User, Sparkles, Globe, X } from 'lucide-react';

interface ChatInterfaceProps {
  messages: ChatMessage[];
  onSendMessage: (msg: string) => void;
  isLoading: boolean;
  onClose?: () => void;
}

export const ChatInterface: React.FC<ChatInterfaceProps> = ({ messages, onSendMessage, isLoading, onClose }) => {
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !isLoading) {
      onSendMessage(input);
      setInput('');
    }
  };

  return (
    <div className="flex flex-col h-full bg-slate-900 md:rounded-xl overflow-hidden md:border border-slate-800">
      {/* Header */}
      <div className="p-4 border-b border-slate-800 bg-slate-900/50 flex items-center justify-between">
        <div className="flex items-center gap-2">
            <div className="p-1.5 bg-primary-600/20 rounded-lg">
            <Sparkles size={18} className="text-primary-500" />
            </div>
            <div>
            <h3 className="font-semibold text-slate-100">Viz Consultant</h3>
            <p className="text-xs text-slate-400">Powered by Gemini 3 Flash</p>
            </div>
        </div>
        {onClose && (
            <button 
                onClick={onClose} 
                className="p-1.5 rounded-md hover:bg-slate-800 text-slate-400 hover:text-white transition-colors lg:hidden"
            >
                <X size={20} />
            </button>
        )}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 && (
          <div className="text-center text-slate-500 mt-10">
            <p>Paste your data on the left, then ask me anything!</p>
            <p className="text-xs mt-2">"Show me the trend of revenue"</p>
          </div>
        )}
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex items-start gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
          >
            <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
              msg.role === 'user' ? 'bg-slate-700' : 'bg-primary-900/50'
            }`}>
              {msg.role === 'user' ? <User size={14} /> : <Bot size={14} className="text-primary-400" />}
            </div>
            <div className="flex flex-col max-w-[80%]">
              <div
                className={`p-3 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${
                  msg.role === 'user'
                    ? 'bg-slate-700 text-white rounded-tr-none'
                    : 'bg-slate-800 text-slate-200 rounded-tl-none border border-slate-700'
                }`}
              >
                {msg.role === 'model' ? <MarkdownRenderer content={msg.content} /> : msg.content}
              </div>
              {msg.groundingMetadata?.groundingChunks && (
                <div className="mt-2 pl-2 space-y-1">
                  <div className="flex items-center gap-1.5 text-xs text-slate-500 font-semibold uppercase tracking-wider">
                     <Globe size={10} />
                     <span>Sources</span>
                  </div>
                  <div className="pl-4 border-l border-slate-700 space-y-1">
                    {msg.groundingMetadata.groundingChunks.map((chunk: any, i: number) => {
                      if (chunk.web) {
                        return (
                          <a key={i} href={chunk.web.uri} target="_blank" rel="noopener noreferrer" className="block text-xs text-primary-400 hover:text-primary-300 hover:underline truncate">
                            {chunk.web.title}
                          </a>
                        );
                      }
                      return null;
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
        {isLoading && (
           <div className="flex items-start gap-3">
             <div className="w-8 h-8 rounded-full bg-primary-900/50 flex items-center justify-center flex-shrink-0">
                <Bot size={14} className="text-primary-400" />
             </div>
             <div className="bg-slate-800 p-3 rounded-2xl rounded-tl-none border border-slate-700">
               <div className="flex space-x-1">
                 <div className="w-2 h-2 bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                 <div className="w-2 h-2 bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                 <div className="w-2 h-2 bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
               </div>
             </div>
           </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <form onSubmit={handleSubmit} className="p-4 bg-slate-900 border-t border-slate-800">
        <div className="relative">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask to find data, change colors, or analyze..."
            className="w-full bg-slate-950 text-slate-200 text-sm rounded-xl py-3 pl-4 pr-12 border border-slate-800 focus:border-primary-500 focus:ring-1 focus:ring-primary-500 outline-none placeholder:text-slate-600"
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="absolute right-2 top-2 p-1.5 bg-primary-600 text-white rounded-lg hover:bg-primary-500 disabled:opacity-50 disabled:hover:bg-primary-600 transition-colors"
          >
            <Send size={16} />
          </button>
        </div>
      </form>
    </div>
  );
};