import React from 'react';
import { Plus, MessageCircle, Clock, Search } from 'lucide-react';
import { useData } from '../contexts/DataContext';

export default function RightToolbar() {
  const { chatHistory } = useData();

  return (
    <div className="w-[300px] h-full border-l border-vichar-border bg-vichar-sidebar hidden lg:flex flex-col p-4 select-none">
      
      {/* Create Button */}
      <button className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-vichar-card-bg border border-vichar-border hover:border-vichar-accent hover:text-white text-sm font-medium rounded-xl text-vichar-text-muted transition-all duration-200 shadow-sm hover:shadow-vichar-accent/10 group mb-6">
        <Plus size={16} className="group-hover:text-vichar-accent transition-colors" />
        Create New Project
      </button>

      {/* Search */}
      <div className="relative mb-6">
        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-vichar-text-muted" />
        <input 
          type="text" 
          placeholder="Search chats..." 
          className="w-full bg-vichar-bg border border-vichar-border rounded-lg py-2 pl-9 pr-3 text-sm text-white focus:outline-none focus:border-vichar-accent transition-colors"
        />
      </div>

      <div className="flex-1 overflow-y-auto pr-1">
        <div className="flex items-center gap-2 mb-3 px-1 text-xs font-semibold text-vichar-text-muted uppercase tracking-wider">
          <Clock size={12} /> Previous Chats
        </div>
        
        <div className="space-y-1">
          {chatHistory.map((chat) => (
            <div 
              key={chat.id} 
              className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-vichar-card-bg cursor-pointer text-vichar-text-muted hover:text-white transition-colors group"
            >
              <MessageCircle size={15} className="flex-shrink-0 group-hover:text-vichar-accent transition-colors" />
              <span className="text-sm truncate">{chat.title}</span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
