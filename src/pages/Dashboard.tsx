import React from 'react';
import { motion } from 'motion/react';
import { Trophy, Zap, MessageSquare, Mic, Users, Heart, Star, ChevronRight, BarChart2, Target } from 'lucide-react';
import { useStore } from '../store/useStore';
import { ResponsiveContainer, BarChart, Bar, XAxis, Tooltip, Cell } from 'recharts';

interface Props {
  onNavigate: (page: string) => void;
}

const WEEKLY_DATA = [
  { day: 'Mon', xp: 400 },
  { day: 'Tue', xp: 700 },
  { day: 'Wed', xp: 450 },
  { day: 'Thu', xp: 900 },
  { day: 'Fri', xp: 650 },
  { day: 'Sat', xp: 300 },
  { day: 'Sun', xp: 200 },
];

export default function Dashboard({ onNavigate }: Props) {
  const { profile } = useStore();

  if (!profile) return null;

  return (
    <div className="flex flex-col gap-8 pb-20">
      {/* Header / Stats Summary */}
      <section className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard 
          icon={<Zap className="text-orange-500" />} 
          label="Current Streak" 
          val={`${profile.streak} Days`} 
          sub="Keep it up!"
        />
        <StatCard 
          icon={<Star className="text-yellow-500" />} 
          label="Total XP" 
          val={profile.xp.toLocaleString()} 
          sub={`Level ${profile.level}`}
        />
        <StatCard 
          icon={<Heart className="text-red-500" />} 
          label="Daily Goal" 
          val="80%" 
          sub="3 chats left"
        />
        <StatCard 
          icon={<Trophy className="text-blue-500" />} 
          label="League" 
          val="Gold" 
          sub="Rank #5"
        />
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Quick Actions */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          <h2 className="text-2xl font-bold tracking-tighter uppercase font-mono">Start Learning</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <ActionCard 
              title="AI Teacher Workspace"
              desc="Practice immersion with specialized AI tutors."
              icon={<MessageSquare className="w-6 h-6" />}
              color="bg-orange-500"
              onClick={() => onNavigate('chat')}
            />
            <ActionCard 
              title="Pronunciation Lab"
              desc="Improve your accent with real-time feedback."
              icon={<Mic className="w-6 h-6" />}
              color="bg-purple-500"
              onClick={() => onNavigate('chat')} 
            />
            <ActionCard 
              title="Public Rooms"
              desc="Join community rooms for live exchange."
              icon={<Users className="w-6 h-6" />}
              color="bg-blue-500"
              onClick={() => onNavigate('room')}
            />
            <ActionCard 
              title="Daily Challenge"
              desc="Complete today's vocab and grammar tasks."
              icon={<Star className="w-6 h-6" />}
              color="bg-yellow-500"
              onClick={() => {}}
            />
          </div>

          <div className="bg-neutral-900 border border-neutral-800 p-6 rounded-3xl mt-4">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold">Weekly Progress</h3>
              <BarChart2 className="w-5 h-5 text-neutral-500" />
            </div>
            <div className="h-48 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={WEEKLY_DATA}>
                  <XAxis 
                    dataKey="day" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#525252', fontSize: 10, fontWeight: 700 }}
                    dy={10}
                  />
                  <Tooltip 
                    cursor={{ fill: 'transparent' }}
                    contentStyle={{ backgroundColor: '#171717', border: '1px solid #262626', borderRadius: '12px' }}
                    itemStyle={{ color: '#f97316', fontWeight: 'bold' }}
                  />
                  <Bar dataKey="xp" radius={[4, 4, 0, 0]}>
                    {WEEKLY_DATA.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={index === 3 ? '#f97316' : '#262626'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Right Column: Sidebar / Leaderboard */}
        <div className="flex flex-col gap-6">
          <h2 className="text-2xl font-bold tracking-tighter uppercase font-mono">Leaderboard</h2>
          <div className="bg-neutral-900 border border-neutral-800 rounded-3xl overflow-hidden">
            {[
              { name: "Alex K.", xp: 12400, rank: 1, img: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex" },
              { name: "Sarah M.", xp: 11200, rank: 2, img: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah" },
              { name: "Jason W.", xp: 9800, rank: 3, img: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jason" },
              { name: "You", xp: profile.xp, rank: 5, img: profile.avatar || "https://api.dicebear.com/7.x/avataaars/svg?seed=You" },
            ].map((p, i) => (
              <div key={i} className={`flex items-center gap-4 p-4 ${p.name === 'You' ? 'bg-orange-500/10 border-y border-orange-500/20' : 'border-b border-neutral-800'}`}>
                <div className="w-6 text-center font-mono font-bold text-neutral-500">{p.rank}</div>
                <img src={p.img} className="w-10 h-10 rounded-full bg-neutral-800" alt="" />
                <div className="flex-1">
                  <div className="font-bold text-sm">{p.name}</div>
                  <div className="text-xs text-neutral-500">{p.xp} XP</div>
                </div>
                {i === 0 && <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />}
              </div>
            ))}
            <button className="w-full py-4 text-xs font-bold text-neutral-500 hover:text-white transition-colors">VIEW FULL LEADERBOARD</button>
          </div>

          <div className="bg-orange-500 p-6 rounded-3xl text-white">
            <h3 className="font-bold text-lg mb-2">Unlock Premium</h3>
            <p className="text-sm text-orange-100 mb-4">Get unlimited voice chat and remove all ads today.</p>
            <button className="bg-white text-orange-500 px-4 py-2 rounded-xl text-sm font-bold shadow-lg">Upgrade Now</button>
          </div>

          <div className="bg-neutral-900 border border-neutral-800 p-6 rounded-3xl">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold uppercase font-mono tracking-tighter flex items-center gap-2">
                <Star className="w-4 h-4 text-orange-500" /> Daily Quest
              </h3>
              <span className="text-[10px] font-bold text-neutral-600 uppercase">Ends in 4h</span>
            </div>
            
            <div className="space-y-4">
              <ChallengeItem 
                title="Speak with Elena" 
                reward="50 XP" 
                progress={100} 
                label="Done"
                icon={<MessageSquare className="w-4 h-4 text-orange-500" />}
              />
              <ChallengeItem 
                title="5 Perfect Phrases" 
                reward="100 XP" 
                progress={60} 
                label="3/5"
                icon={<Target className="w-4 h-4 text-blue-500" />}
              />
              <ChallengeItem 
                title="Join a Swahili Room" 
                reward="75 XP" 
                progress={0} 
                label="Join"
                icon={<Users className="w-4 h-4 text-green-500" />}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, label, val, sub }: { icon: React.ReactNode, label: string, val: string, sub: string }) {
  return (
    <div className="bg-neutral-900 border border-neutral-800 p-6 rounded-3xl flex flex-col gap-1">
      <div className="flex justify-between items-start mb-2">
        <span className="text-xs font-bold text-neutral-500 uppercase tracking-widest">{label}</span>
        {icon}
      </div>
      <div className="text-3xl font-bold tracking-tighter uppercase font-mono">{val}</div>
      <div className="text-xs text-neutral-600 font-bold">{sub}</div>
    </div>
  );
}

function ActionCard({ title, desc, icon, color, onClick }: { title: string, desc: string, icon: React.ReactNode, color: string, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`group relative overflow-hidden bg-neutral-900 border border-neutral-800 p-8 rounded-3xl text-left hover:border-neutral-700 transition-all active:scale-[0.99]`}
    >
      <div className={`${color} w-12 h-12 rounded-2xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform`}>
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-sm text-neutral-500 leading-relaxed max-w-[200px]">{desc}</p>
      <ChevronRight className="absolute bottom-8 right-8 w-6 h-6 text-neutral-800 group-hover:text-neutral-500 transition-colors" />
    </button>
  );
}

function ChallengeItem({ title, reward, progress, label, icon }: { title: string, reward: string, progress: number, label: string, icon: React.ReactNode }) {
  return (
    <div className="flex gap-4 items-center">
      <div className="w-10 h-10 rounded-xl bg-neutral-950 flex items-center justify-center shrink-0">
        {icon}
      </div>
      <div className="flex-1">
        <div className="flex justify-between items-center mb-1">
          <div className="text-xs font-bold text-white">{title}</div>
          <div className="text-[9px] font-bold text-orange-500 uppercase">{reward}</div>
        </div>
        <div className="w-full h-1 bg-neutral-950 rounded-full overflow-hidden">
          <div className="h-full bg-orange-500" style={{ width: `${progress}%` }} />
        </div>
      </div>
      <div className="text-[9px] font-bold text-neutral-600 uppercase w-8 text-right">{label}</div>
    </div>
  );
}
