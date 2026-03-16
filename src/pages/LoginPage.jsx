import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Bot, KeyRound, UserRound } from 'lucide-react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  const { login } = useAuth();

  const handleSubmit = (e) => {
    e.preventDefault();
    const success = login(email, password);
    if (!success) {
      setError(true);
      setTimeout(() => setError(false), 500); // Remove shake class after animation
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-vichar-bg p-4 flex-col relative overflow-hidden">
      {/* Abstract Background Elements */}
      <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-vichar-accent/20 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-purple-600/10 blur-[150px] rounded-full pointer-events-none"></div>

      <div className={`w-full max-w-md bg-vichar-card-bg/80 backdrop-blur-xl border border-vichar-border p-8 rounded-3xl shadow-2xl transition-transform duration-300 ${error ? 'animate-shake border-red-500/50' : ''}`}>
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-br from-vichar-accent to-purple-600 rounded-2xl flex items-center justify-center mb-4 shadow-lg shadow-vichar-accent/20">
            <Bot className="text-white w-8 h-8" />
          </div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Vichar</h1>
          <p className="text-vichar-text-muted mt-2 text-sm text-center">Join the community-driven AI experience</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-1">
            <label className="text-sm font-medium text-vichar-text-muted ml-1">Login ID</label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-vichar-text-muted group-focus-within:text-vichar-accent transition-colors">
                <UserRound size={18} />
              </div>
              <input
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-vichar-bg border border-vichar-border rounded-xl py-3 pl-10 pr-4 text-white placeholder-vichar-border focus:outline-none focus:border-vichar-accent focus:ring-1 focus:ring-vichar-accent transition-all duration-300"
                placeholder="lamavama@2006"
                required
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-vichar-text-muted ml-1">Password</label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-vichar-text-muted group-focus-within:text-vichar-accent transition-colors">
                <KeyRound size={18} />
              </div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-vichar-bg border border-vichar-border rounded-xl py-3 pl-10 pr-4 text-white placeholder-vichar-border focus:outline-none focus:border-vichar-accent focus:ring-1 focus:ring-vichar-accent transition-all duration-300"
                placeholder="••••••••"
                required
              />
            </div>
          </div>

          {error && (
            <p className="text-red-400 text-sm text-center animate-pulse">
              Invalid credentials. Please try again.
            </p>
          )}

          <button
            type="submit"
            className="w-full py-3.5 bg-gradient-to-r from-vichar-accent to-blue-600 hover:from-vichar-accent-hover hover:to-blue-700 text-white rounded-xl font-medium shadow-lg shadow-blue-500/25 transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2 mt-2"
          >
            Enter Platform
          </button>
        </form>
      </div>

      <div className="mt-8 text-vichar-text-muted text-xs flex gap-4">
        <span className="hover:text-white cursor-pointer transition-colors">Privacy</span>
        <span className="hover:text-white cursor-pointer transition-colors">Terms</span>
        <span className="hover:text-white cursor-pointer transition-colors">Status: Operational</span>
      </div>
    </div>
  );
}
