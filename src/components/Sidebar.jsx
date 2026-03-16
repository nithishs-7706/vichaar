import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Bot, MessageSquare, Users2, Send, ChevronDown } from 'lucide-react';

export default function Sidebar() {
  const { user } = useAuth();
  const [communityOpen, setCommunityOpen] = useState(true);
  const location = useLocation();

  const isCommunityActive = location.pathname.includes('/dashboard/community') || 
                            location.pathname.includes('/dashboard/ask') || 
                            location.pathname.includes('/dashboard/messages');

  return (
    <div className="w-[280px] h-full border-r border-vichar-border bg-vichar-sidebar hidden md:flex flex-col select-none">
      {/* User Profile */}
      <div className="p-5 border-b border-vichar-border flex items-center gap-3">
        <img src={user?.avatar} alt="avatar" className="w-10 h-10 rounded-full bg-vichar-border border border-vichar-border" />
        <div className="flex flex-col">
          <span className="text-white font-medium text-sm">{user?.name}</span>
          <span className="text-vichar-text-muted text-xs">{user?.tag}</span>
        </div>
      </div>

      {/* Navigation */}
      <div className="p-3 flex-1 overflow-y-auto space-y-2">
        {/* Community Group */}
        <div 
          className="group"
          onMouseEnter={() => setCommunityOpen(true)}
        >
          <NavLink
            to="/dashboard/community"
            className={({ isActive }) => 
              `w-full flex items-center justify-between p-3 rounded-xl transition-all duration-200 ${
                isCommunityActive 
                  ? 'bg-vichar-card-bg text-white shadow-sm' 
                  : 'text-vichar-text-muted hover:bg-vichar-card-bg/50 hover:text-white'
              }`
            }
          >
            <div className="flex items-center gap-3 font-medium">
              <Users2 size={18} className={isCommunityActive ? 'text-vichar-accent' : ''}/>
              Community
            </div>
            <ChevronDown size={16} className={`transition-transform duration-300 ${communityOpen ? 'rotate-180' : ''} text-vichar-text-muted opacity-0 group-hover:opacity-100`} />
          </NavLink>

          {/* Sub-buttons */}
          <div className={`overflow-hidden transition-all duration-300 ease-in-out pl-6 pr-2 ${communityOpen ? 'max-h-32 opacity-100 mt-1' : 'max-h-0 opacity-0'}`}>
            <div className="border-l-2 border-vichar-border pl-2 space-y-1 py-1">
              <NavLink
                to="/dashboard/ask"
                className={({ isActive }) => 
                  `flex items-center gap-3 p-2 rounded-lg text-sm transition-all ${
                    isActive ? 'bg-vichar-accent/10 text-vichar-accent font-medium' : 'text-vichar-text-muted hover:text-white hover:bg-vichar-border/30'
                  }`
                }
              >
                <Send size={15} /> Ask
              </NavLink>
              <NavLink
                to="/dashboard/messages"
                className={({ isActive }) => 
                  `flex items-center gap-3 p-2 rounded-lg text-sm transition-all ${
                    isActive ? 'bg-vichar-accent/10 text-vichar-accent font-medium' : 'text-vichar-text-muted hover:text-white hover:bg-vichar-border/30'
                  }`
                }
              >
                <MessageSquare size={15} /> Messages
              </NavLink>
            </div>
          </div>
        </div>

        {/* Navigos */}
        <NavLink
          to="/dashboard/navigos"
          className={({ isActive }) => 
            `w-full flex items-center gap-3 p-3 rounded-xl font-medium transition-all duration-200 ${
              isActive 
                ? 'bg-vichar-card-bg text-white shadow-sm' 
                : 'text-vichar-text-muted hover:bg-vichar-card-bg/50 hover:text-white'
            }`
          }
        >
          <Bot size={18} className={location.pathname === '/dashboard/navigos' ? 'text-purple-500' : ''}/>
          Navigos
        </NavLink>
      </div>

      <div className="p-4 border-t border-vichar-border">
        <div className="text-xs text-vichar-text-muted flex items-center justify-between">
          <span>Vichar v1.0</span>
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-green-500"></span> Online</span>
        </div>
      </div>
    </div>
  );
}
