import React from 'react';
import { Home, MessageSquare, Users, User, Shield, LogOut, Zap, Trophy } from 'lucide-react';
import { auth } from '../../lib/firebase';
import { signOut } from 'firebase/auth';
import { useStore } from '../../store/useStore';

interface Props {
  onNavigate: (page: string) => void;
  current: string;
}

export default function Navbar({ onNavigate, current }: Props) {
  const { profile, logout } = useStore();

  const handleLogout = async () => {
    await signOut(auth);
    logout();
    onNavigate('home');
  };

  const navItems = [
    { id: 'dashboard', icon: <Home className="w-5 h-5" />, label: 'Hub' },
    { id: 'chat', icon: <MessageSquare className="w-5 h-5" />, label: 'Teachers' },
    { id: 'room', icon: <Users className="w-5 h-5" />, label: 'Rooms' },
    { id: 'profile', icon: <User className="w-5 h-5" />, label: 'Me' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-neutral-950/80 backdrop-blur-3xl border-b border-neutral-900 px-6 py-3">
      <div className="container mx-auto flex items-center justify-between">
        <div 
          onClick={() => onNavigate('dashboard')}
          className="text-xl font-bold tracking-tighter cursor-pointer select-none"
        >
          LINGUA<span className="text-orange-500 italic">AI</span>
        </div>

        <div className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`flex items-center gap-2 px-6 py-2 rounded-full text-sm font-bold transition-all ${
                current === item.id 
                  ? 'bg-neutral-900 border border-neutral-800 text-white' 
                  : 'text-neutral-500 hover:text-white hover:bg-neutral-900/50'
              }`}
            >
              {item.icon}
              <span className="hidden lg:inline">{item.label}</span>
            </button>
          ))}
        </div>

        <div className="flex items-center gap-6">
          {profile && (
            <div className="hidden sm:flex items-center gap-4 px-4 py-1.5 bg-neutral-900 rounded-full border border-neutral-800">
              <div className="flex items-center gap-1.5 text-orange-500 text-xs font-bold">
                <Zap className="w-3 h-3 fill-orange-500" /> {profile.streak}
              </div>
              <div className="w-px h-3 bg-neutral-800" />
              <div className="text-xs font-mono font-bold text-neutral-400">{profile.xp} XP</div>
            </div>
          )}
          
          <div className="flex items-center gap-3 pl-4 border-l border-neutral-900">
            <button 
              onClick={() => onNavigate('admin')}
              className="p-2 text-neutral-600 hover:text-white transition-colors"
            >
              <Shield className="w-5 h-5" />
            </button>
            <button 
              onClick={handleLogout}
              className="p-2 text-neutral-600 hover:text-red-500 transition-colors"
            >
              <LogOut className="w-5 h-5" />
            </button>
            {profile?.avatar && (
              <img 
                onClick={() => onNavigate('profile')}
                src={profile.avatar} 
                className="w-8 h-8 rounded-full border border-neutral-800 cursor-pointer hover:border-orange-500 transition-colors" 
                alt="" 
              />
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
