import React, { useState, useRef, useEffect } from 'react';
import { useData } from '../contexts/DataContext';
import { Bot, Send, User, Sparkles } from 'lucide-react';

export default function NavigosPage() {
  const [inputText, setInputText] = useState('');
  const [chatLog, setChatLog] = useState([
    { id: 1, sender: 'ai', text: 'Welcome. Do you have an idea or not?' }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [chatLog, isTyping]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    // Add user message
    const newHistory = [...chatLog, { id: Date.now(), sender: 'user', text: inputText }];
    setChatLog(newHistory);
    setInputText('');
    setIsTyping(true);

    // Mock AI response
    setTimeout(() => {
      setChatLog(prev => [
        ...prev, 
        { 
          id: Date.now() + 1, 
          sender: 'ai', 
          text: "That sounds like a fascinating idea! Let's explore how we can build a strong foundation for it on Vichar. What are the key features you want to focus on first?" 
        }
      ]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="flex flex-col w-full h-full bg-vichar-bg relative">
      
      {/* Header */}
      <div className="h-14 border-b border-vichar-border px-6 flex items-center justify-between bg-vichar-bg/90 backdrop-blur-sm z-10 shrink-0">
        <div className="flex items-center gap-2 text-white font-medium">
          <Bot className="text-purple-500" size={20} />
          Navigos AI Manager
          <span className="px-2 py-0.5 rounded-full bg-vichar-border text-xs text-vichar-text-muted ml-2">Beta</span>
        </div>
      </div>

      {/* Chat History */}
      <div className="flex-1 overflow-y-auto w-full flex flex-col items-center" ref={scrollRef}>
        <div className="w-full max-w-3xl py-8">
          
          {chatLog.length === 1 && (
            <div className="flex flex-col items-center justify-center py-12 px-4 mb-4">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center mb-6 shadow-xl shadow-purple-500/20">
                <Sparkles className="text-white w-10 h-10" />
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">How can I help you build?</h2>
              <p className="text-vichar-text-muted">Navigos is your personal project manager and ideas incubator.</p>
            </div>
          )}

          <div className="space-y-6 px-4">
            {chatLog.map((msg) => {
              const isAi = msg.sender === 'ai';
              return (
                <div key={msg.id} className={`flex gap-4 p-4 rounded-xl ${isAi ? 'bg-transparent' : 'bg-vichar-card-bg/50'}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-1 ${isAi ? 'bg-purple-600' : 'bg-vichar-accent'}`}>
                    {isAi ? <Bot size={18} className="text-white" /> : <User size={18} className="text-white" />}
                  </div>
                  <div className="flex-1 space-y-2 overflow-hidden">
                    <div className="font-semibold text-white text-sm">{isAi ? 'Navigos' : 'You'}</div>
                    <p className="text-vichar-text text-[15px] leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                  </div>
                </div>
              );
            })}

            {isTyping && (
              <div className="flex gap-4 p-4">
                <div className="w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center flex-shrink-0 mt-1">
                  <Bot size={18} className="text-white" />
                </div>
                <div className="flex-1">
                  <div className="font-semibold text-white text-sm mb-2">Navigos</div>
                  <div className="flex gap-1 items-center h-6">
                    <span className="w-2 h-2 rounded-full bg-vichar-text-muted animate-bounce" style={{ animationDelay: '0ms' }}></span>
                    <span className="w-2 h-2 rounded-full bg-vichar-text-muted animate-bounce" style={{ animationDelay: '150ms' }}></span>
                    <span className="w-2 h-2 rounded-full bg-vichar-text-muted animate-bounce" style={{ animationDelay: '300ms' }}></span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Input Area */}
      <div className="w-full flex justify-center p-4 bg-gradient-to-t from-vichar-bg via-vichar-bg to-transparent pb-6 shrink-0">
        <div className="w-full max-w-3xl relative">
          <form 
            onSubmit={handleSend}
            className="bg-vichar-card-bg border border-vichar-border rounded-2xl flex items-end p-2 focus-within:border-vichar-accent focus-within:ring-1 focus-within:ring-vichar-accent shadow-lg transition-all"
          >
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSend(e);
                }
              }}
              placeholder="Message Navigos..."
              className="flex-1 max-h-48 min-h-[44px] bg-transparent text-white placeholder-vichar-text-muted resize-none py-3 px-3 focus:outline-none"
              rows={1}
            />
            <button
              type="submit"
              disabled={!inputText.trim() || isTyping}
              className={`p-2 rounded-xl flex-shrink-0 mb-1 transition-all ${
                inputText.trim() && !isTyping
                  ? 'bg-vichar-accent text-white hover:bg-vichar-accent-hover' 
                  : 'bg-vichar-border/50 text-vichar-text-muted'
              }`}
            >
              <Send size={18} />
            </button>
          </form>
          <div className="text-center text-xs text-vichar-text-muted mt-2">
            Navigos can make mistakes. Consider verifying important logic.
          </div>
        </div>
      </div>

    </div>
  );
}
