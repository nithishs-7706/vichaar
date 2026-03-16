import React, { useState, useRef, useEffect } from 'react';
import { useData } from '../contexts/DataContext';
import { Search, Send, Phone, Video, Info } from 'lucide-react';

export default function MessagesPage() {
  const { messages, addMessage } = useData();
  const [inputText, setInputText] = useState('');
  const scrollRef = useRef(null);

  // Mock list of conversations
  const conversations = [
    { id: 1, name: 'Alice', tag: '@alice', avatar: 'https://i.pravatar.cc/150?u=alice', lastMessage: 'Yeah, looks awesome. Trying it out now.', time: '10:05 AM', unread: 0 },
    { id: 2, name: 'Bob Team', tag: '@bob', avatar: 'https://i.pravatar.cc/150?u=bob', lastMessage: 'Are we still on for the meeting?', time: 'Yesterday', unread: 2 },
    { id: 3, name: 'Charlie', tag: '@charlie', avatar: 'https://i.pravatar.cc/150?u=charlie', lastMessage: 'Check out this link!', time: 'Monday', unread: 0 },
  ];

  const activeConvo = conversations[0]; // Hardcoded focus to Alice for demo

  // Auto scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = (e) => {
    e.preventDefault();
    if (inputText.trim()) {
      addMessage(inputText);
      setInputText('');
    }
  };

  return (
    <div className="flex w-full h-full bg-vichar-bg overflow-hidden relative">
      
      {/* Left Conversations List */}
      <div className="hidden md:flex flex-col w-[320px] h-full border-r border-vichar-border bg-vichar-bg">
        <div className="p-4 border-b border-vichar-border">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-white tracking-tight">Messages</h2>
          </div>
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-vichar-text-muted" />
            <input 
              type="text" 
              placeholder="Search messages..." 
              className="w-full bg-vichar-card-bg border border-vichar-border rounded-xl py-2 pl-10 pr-4 text-sm text-white placeholder-vichar-text-muted focus:outline-none focus:border-vichar-accent transition-colors"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {conversations.map(conv => (
            <div 
              key={conv.id} 
              className={`flex items-center gap-3 p-4 cursor-pointer transition-colors border-b border-vichar-border/30 ${activeConvo.id === conv.id ? 'bg-vichar-card-bg' : 'hover:bg-vichar-card-bg/50'}`}
            >
              <div className="relative">
                <img src={conv.avatar} alt={conv.name} className="w-12 h-12 rounded-full bg-vichar-border" />
                {conv.unread > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-pink-500 text-white text-[10px] font-bold flex items-center justify-center rounded-full border-2 border-vichar-bg">
                    {conv.unread}
                  </span>
                )}
              </div>
              <div className="flex-1 overflow-hidden">
                <div className="flex items-center justify-between mb-0.5">
                  <span className={`text-sm ${activeConvo.id === conv.id ? 'font-semibold text-white' : 'font-medium text-vichar-text'}`}>{conv.name}</span>
                  <span className="text-xs text-vichar-text-muted">{conv.time}</span>
                </div>
                <p className={`text-sm truncate ${conv.unread > 0 ? 'text-white font-medium' : 'text-vichar-text-muted'}`}>
                  {conv.lastMessage}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right Chat Area */}
      <div className="flex-1 flex flex-col h-full relative">
        {/* Chat Header */}
        <div className="h-16 border-b border-vichar-border px-4 flex items-center justify-between bg-vichar-bg/80 backdrop-blur-md z-10 shrink-0">
          <div className="flex items-center gap-3">
            <img src={activeConvo.avatar} alt={activeConvo.name} className="w-10 h-10 rounded-full bg-vichar-border" />
            <div>
              <div className="font-semibold text-white text-sm">{activeConvo.name}</div>
              <div className="text-xs text-vichar-accent flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-vichar-accent inline-block"></span> Active now
              </div>
            </div>
          </div>
          <div className="flex items-center gap-4 text-vichar-text-muted">
            <button className="hover:text-vichar-accent transition-colors"><Phone size={20} /></button>
            <button className="hover:text-vichar-accent transition-colors"><Video size={20} /></button>
            <button className="hover:text-white transition-colors"><Info size={20} /></button>
          </div>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4" ref={scrollRef}>
          <div className="text-center my-6">
            <img src={activeConvo.avatar} alt={activeConvo.name} className="w-24 h-24 rounded-full mx-auto mb-3" />
            <h3 className="text-lg font-bold text-white">{activeConvo.name}</h3>
            <p className="text-sm text-vichar-text-muted">{activeConvo.tag}</p>
            <p className="text-xs text-vichar-text-muted mt-2">You're friends on Vichar</p>
          </div>

          {messages.map((msg, idx) => {
            const isMe = msg.sender === 'me';
            return (
              <div key={idx} className={`flex w-full ${isMe ? 'justify-end' : 'justify-start'}`}>
                <div className={`flex gap-2 max-w-[70%] ${isMe ? 'flex-row-reverse' : 'flex-row'}`}>
                  {!isMe && (
                    <img src={activeConvo.avatar} alt="avatar" className="w-8 h-8 rounded-full flex-shrink-0 mt-auto" />
                  )}
                  <div className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
                    <div className={`px-4 py-2.5 rounded-2xl ${
                      isMe 
                        ? 'bg-vichar-accent text-white rounded-br-sm' 
                        : 'bg-vichar-card-bg text-white border border-vichar-border rounded-bl-sm'
                    }`}>
                      <p className="text-sm break-words leading-relaxed">{msg.text}</p>
                    </div>
                    <span className="text-[10px] text-vichar-text-muted mt-1 mx-1">{msg.time}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Input Area */}
        <div className="p-4 bg-vichar-bg border-t border-vichar-border shrink-0">
          <form onSubmit={handleSend} className="flex items-center gap-2 bg-vichar-card-bg border border-vichar-border rounded-full pl-4 pr-1 py-1 focus-within:border-vichar-accent transition-colors">
            <input 
              type="text" 
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Message..." 
              className="flex-1 bg-transparent text-sm text-white focus:outline-none placeholder-vichar-text-muted h-10"
            />
            <button 
              type="submit"
              disabled={!inputText.trim()}
              className={`p-2 rounded-full flex items-center justify-center transition-all ${
                inputText.trim() 
                  ? 'bg-vichar-accent text-white hover:bg-vichar-accent-hover' 
                  : 'bg-transparent text-vichar-border'
              }`}
            >
              <Send size={18} className={inputText.trim() ? "translate-x-0.5" : ""} />
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}
