import React from 'react';
import { useStore } from '../store/useStore';
import { Settings, Shield, Globe, Bell, LogOut, ChevronRight, MessageSquare, Award, Star, Trophy } from 'lucide-react';
import { auth } from '../lib/firebase';
import { signOut } from 'firebase/auth';

export default function ProfilePage({ onNavigate }: { onNavigate: (p: string) => void }) {
  const { profile, logout } = useStore();

  if (!profile) return null;

  const handleLogout = async () => {
    await signOut(auth);
    logout();
    onNavigate('home');
  };

  return (
    <div className="max-w-4xl mx-auto flex flex-col gap-8 pb-20">
      <div className="flex flex-col md:flex-row items-center gap-8 bg-neutral-900 border border-neutral-800 p-10 rounded-[3rem] relative overflow-hidden">
        <div className="absolute top-0 right-0 p-10 opacity-5 pointer-events-none">
          <Star className="w-64 h-64 text-orange-500" />
        </div>
        
        <div className="relative">
          <img src={profile.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${profile.displayName}`} className="w-32 h-32 rounded-full border-4 border-orange-500 shadow-2xl" alt="" />
          {profile.isPremium && (
            <div className="absolute -bottom-2 -right-2 bg-orange-500 text-white p-2 rounded-full">
              <Shield className="w-4 h-4" />
            </div>
          )}
        </div>

        <div className="text-center md:text-left flex-1">
          <h1 className="text-4xl font-bold tracking-tighter mb-2">{profile.displayName}</h1>
          <div className="flex flex-wrap justify-center md:justify-start gap-4 mb-4">
            <span className="text-xs font-bold uppercase tracking-widest text-neutral-500 flex items-center gap-1">
              <Award className="w-3 h-3 text-yellow-500" /> Level {profile.level} Learner
            </span>
            <span className="text-xs font-bold uppercase tracking-widest text-neutral-500 flex items-center gap-1">
              <Globe className="w-3 h-3 text-blue-500" /> {profile.languages?.join(', ')}
            </span>
            <span className="text-xs font-bold uppercase tracking-widest text-neutral-500 flex items-center gap-1">
              <MessageSquare className="w-3 h-3 text-green-500" /> 142 AI Dialogues
            </span>
          </div>
          <p className="text-neutral-500 text-sm max-w-lg leading-relaxed">
            Fluent language explorer currently mastering {profile.languages?.[0]}. Achieving daily goals since {new Date(profile.lastLogin).toLocaleDateString()}.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="flex flex-col gap-6">
          <h2 className="text-xl font-bold uppercase font-mono tracking-tighter">Preferences</h2>
          <div className="bg-neutral-900 border border-neutral-800 rounded-3xl overflow-hidden divide-y divide-neutral-800">
            <SettingsItem icon={<Globe className="w-5 h-5" />} label="Learning Languages" sub="English, Spanish" />
            <SettingsItem icon={<Bell className="w-5 h-5" />} label="Notifications" sub="Daily reminders, Achievements" />
            <SettingsItem icon={<Shield className="w-5 h-5" />} label="Security" sub="Password, Sessions" />
            <SettingsItem icon={<Star className="w-5 h-5" />} label="Subscription" sub={profile.isPremium ? 'Premium Plan' : 'Free Tier'} />
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <h2 className="text-xl font-bold uppercase font-mono tracking-tighter">Achievements</h2>
          <div className="grid grid-cols-3 gap-4">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className={`aspect-square rounded-3xl border flex items-center justify-center ${i <= 3 ? 'bg-orange-500/10 border-orange-500/20 text-orange-500' : 'bg-neutral-900 border-neutral-800 text-neutral-800'}`}>
                <Trophy className="w-8 h-8" />
              </div>
            ))}
          </div>
          <div className="bg-neutral-900 border border-neutral-800 p-6 rounded-3xl">
            <div className="text-xs font-bold uppercase text-neutral-500 mb-2">XP Progress to Level {profile.level + 1}</div>
            <div className="w-full h-2 bg-neutral-800 rounded-full overflow-hidden">
              <div className="h-full bg-orange-500" style={{ width: '65%' }} />
            </div>
            <div className="mt-2 text-right text-[10px] font-bold text-neutral-600">650 / 1000 XP</div>
          </div>
        </div>
      </div>

      <button 
        onClick={handleLogout}
        className="mt-10 py-4 bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 rounded-2xl flex items-center justify-center gap-3 text-red-500 font-bold transition-all active:scale-[0.98]"
      >
        <LogOut className="w-5 h-5" />
        Sign Out from Device
      </button>
    </div>
  );
}

function SettingsItem({ icon, label, sub }: { icon: React.ReactNode, label: string, sub: string }) {
  return (
    <button className="w-full flex items-center justify-between p-6 hover:bg-neutral-800/50 transition-colors text-left group">
      <div className="flex items-center gap-4">
        <div className="p-2 bg-neutral-950 rounded-xl group-hover:text-orange-500 transition-colors">{icon}</div>
        <div>
          <div className="font-bold text-sm">{label}</div>
          <div className="text-[10px] text-neutral-500 font-bold uppercase tracking-widest">{sub}</div>
        </div>
      </div>
      <ChevronRight className="w-5 h-5 text-neutral-700 group-hover:text-neutral-500 transition-colors" />
    </button>
  );
}
