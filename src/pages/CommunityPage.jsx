import React from 'react';
import { useData } from '../contexts/DataContext';
import { Heart, MessageCircle, Share, MoreHorizontal } from 'lucide-react';

export default function CommunityPage() {
  const { posts } = useData();

  return (
    <div className="flex-1 overflow-y-auto w-full h-full flex flex-col items-center">
      <div className="w-full max-w-2xl px-4 py-8">
        
        {/* Header */}
        <div className="sticky top-0 z-20 backdrop-blur-md bg-vichar-bg/80 border-b border-vichar-border pb-4 mb-6">
          <h2 className="text-xl font-bold text-white tracking-tight">Community Feed</h2>
          <p className="text-sm text-vichar-text-muted">Discover what others are talking about.</p>
        </div>

        {/* Feed Content */}
        {posts.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-12 text-center rounded-2xl bg-vichar-card-bg/30 border border-dashed border-vichar-border">
            <div className="w-16 h-16 bg-vichar-sidebar rounded-full flex items-center justify-center mb-4">
              <MessageCircle className="text-vichar-text-muted w-8 h-8" />
            </div>
            <h3 className="text-lg font-medium text-white mb-2">Oops… no users yet.</h3>
            <p className="text-vichar-text-muted text-sm max-w-sm">Be the first to start a conversation! Head over to the Ask page to share your thoughts.</p>
          </div>
        ) : (
          <div className="space-y-4 pb-20">
            {posts.map(post => (
              <div key={post.id} className="bg-vichar-card-bg border border-vichar-border rounded-2xl p-4 md:p-5 hover:border-vichar-accent/50 transition-colors shadow-sm">
                
                {/* Post Header */}
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <img src={post.author.avatar} alt={post.author.name} className="w-10 h-10 rounded-full bg-vichar-border" />
                    <div className="flex flex-col">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-white text-sm">{post.author.name}</span>
                        <span className="text-vichar-text-muted text-xs">{post.author.tag}</span>
                        <span className="text-vichar-text-muted text-xs">· {post.time}</span>
                      </div>
                    </div>
                  </div>
                  <button className="text-vichar-text-muted hover:text-white p-1 rounded-full hover:bg-vichar-border/50 transition-colors">
                    <MoreHorizontal size={18} />
                  </button>
                </div>
                
                {/* Post Body */}
                <div className="pl-13 pr-4">
                  <p className="text-vichar-text text-[15px] leading-relaxed whitespace-pre-wrap">{post.text}</p>
                </div>
                
                {/* Post Actions */}
                <div className="flex items-center gap-8 pl-13 pr-4 mt-4 text-vichar-text-muted">
                  <button className="flex items-center gap-2 text-sm hover:text-pink-500 group transition-colors">
                    <div className="p-1.5 rounded-full group-hover:bg-pink-500/10 transition-colors">
                      <Heart size={16} />
                    </div>
                    {post.likes}
                  </button>
                  <button className="flex items-center gap-2 text-sm hover:text-blue-500 group transition-colors">
                    <div className="p-1.5 rounded-full group-hover:bg-blue-500/10 transition-colors">
                      <MessageCircle size={16} />
                    </div>
                    {post.comments}
                  </button>
                  <button className="flex items-center gap-2 text-sm hover:text-green-500 group transition-colors">
                    <div className="p-1.5 rounded-full group-hover:bg-green-500/10 transition-colors">
                      <Share size={16} />
                    </div>
                  </button>
                </div>

              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
