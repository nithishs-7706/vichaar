import React, { useState } from 'react';
import { useData } from '../contexts/DataContext';
import { useNavigate } from 'react-router-dom';
import { Bot, Image as ImageIcon, Link, Smile } from 'lucide-react';

export default function AskPage() {
  const [text, setText] = useState('');
  const [showConfirm, setShowConfirm] = useState(false);
  const { addPost } = useData();
  const navigate = useNavigate();

  const handlePost = () => {
    if (text.trim().length === 0) return;
    setShowConfirm(true);
  };

  const confirmPost = () => {
    addPost(text);
    setShowConfirm(false);
    setText('');
    navigate('/dashboard/community');
  };

  return (
    <div className="flex-1 w-full h-full flex flex-col items-center overflow-y-auto relative">
      <div className="w-full max-w-2xl px-4 py-8 relative">
        
        {/* Header */}
        <div className="mb-6">
          <h2 className="text-xl font-bold text-white tracking-tight">Ask the Community</h2>
          <p className="text-sm text-vichar-text-muted">Share your thoughts, ask a question, or spark a discussion.</p>
        </div>

        {/* Input Area */}
        <div className="bg-vichar-card-bg border border-vichar-border rounded-2xl p-5 shadow-lg group focus-within:border-vichar-accent/50 transition-colors">
          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-vichar-accent to-purple-600 flex items-center justify-center flex-shrink-0 mt-1">
              <Bot className="text-white w-5 h-5" />
            </div>
            
            <div className="flex-1 flex flex-col">
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="What's on your mind?"
                className="w-full bg-transparent text-white placeholder-vichar-text-muted text-lg resize-none focus:outline-none min-h-[120px]"
              />
              
              <div className="flex items-center justify-between border-t border-vichar-border pt-3 mt-2">
                <div className="flex gap-2 text-vichar-accent">
                  <button className="p-2 hover:bg-vichar-accent/10 rounded-full transition-colors tooltip" aria-label="Add image">
                    <ImageIcon size={18} />
                  </button>
                  <button className="p-2 hover:bg-vichar-accent/10 rounded-full transition-colors" aria-label="Add link">
                    <Link size={18} />
                  </button>
                  <button className="p-2 hover:bg-vichar-accent/10 rounded-full transition-colors" aria-label="Add emoji">
                    <Smile size={18} />
                  </button>
                </div>
                
                <button
                  onClick={handlePost}
                  disabled={text.trim().length === 0}
                  className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                    text.trim().length > 0
                      ? 'bg-vichar-accent hover:bg-vichar-accent-hover text-white shadow-lg shadow-vichar-accent/20'
                      : 'bg-vichar-border text-vichar-text-muted cursor-not-allowed'
                  }`}
                >
                  Post
                </button>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Confirmation Dialog Overlay */}
      {showConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="bg-vichar-card-bg border border-vichar-border rounded-2xl p-6 max-w-sm w-full shadow-2xl animate-in zoom-in-95 duration-200">
            <h3 className="text-lg font-bold text-white mb-2">Are you sure?</h3>
            <p className="text-vichar-text-muted text-sm mb-6">Are you sure you want to post this to the community feed?</p>
            <div className="flex gap-3 justify-end">
              <button 
                onClick={() => setShowConfirm(false)}
                className="px-4 py-2 text-sm font-medium text-vichar-text-muted hover:text-white hover:bg-vichar-border/50 rounded-xl transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={confirmPost}
                className="px-4 py-2 text-sm font-medium bg-vichar-accent hover:bg-vichar-accent-hover text-white rounded-xl shadow-lg shadow-vichar-accent/20 transition-all"
              >
                Yes, post it
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
