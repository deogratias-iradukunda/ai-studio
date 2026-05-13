import React, { useState, useEffect } from 'react';
import { Shield, Users, Activity, DollarSign, Bell, Trash2, Ban, Eye, Database } from 'lucide-react';
import { collection, query, limit, getDocs } from 'firebase/firestore';
import { db } from '../lib/firebase';

export default function AdminPage({ onNavigate }: { onNavigate: (p: string) => void }) {
  const [stats, setStats] = useState({
    users: 1240,
    activeNow: 42,
    revenue: 520,
    conversions: '12%'
  });

  const [recentUsers, setRecentUsers] = useState<any[]>([]);

  useEffect(() => {
    async function fetchUsers() {
      const q = query(collection(db, 'users'), limit(5));
      const snap = await getDocs(q);
      setRecentUsers(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    }
    fetchUsers();
  }, []);

  return (
    <div className="flex flex-col gap-8 pb-20">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-bold tracking-tighter uppercase font-mono">Control Center</h1>
          <p className="text-neutral-500 font-bold uppercase text-[10px] tracking-widest mt-1">Admin Access • v1.0.4 stable</p>
        </div>
        <div className="flex gap-2">
          <button className="px-6 py-2 bg-neutral-900 border border-neutral-800 rounded-full text-xs font-bold hover:bg-neutral-800 transition-colors">Export DB</button>
          <button className="px-6 py-2 bg-orange-500 text-white rounded-full text-xs font-bold hover:bg-orange-600 transition-colors">Broadcast</button>
        </div>
      </div>

      {/* Main Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <AdminStatCard icon={<Users className="text-blue-500" />} label="Total Users" val={stats.users.toLocaleString()} trend="+12%" />
        <AdminStatCard icon={<Activity className="text-green-500" />} label="Active Session" val={stats.activeNow.toString()} trend="Live" />
        <AdminStatCard icon={<DollarSign className="text-orange-500" />} label="Monthly Rev" val={`$${stats.revenue}`} trend="+5%" />
        <AdminStatCard icon={<Shield className="text-purple-500" />} label="Premium Conv" val={stats.conversions} trend="+2%" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* User Management */}
        <div className="lg:col-span-2 bg-neutral-900 border border-neutral-800 rounded-3xl overflow-hidden">
          <div className="p-6 border-b border-neutral-800 flex justify-between items-center bg-neutral-950">
            <h3 className="font-bold uppercase font-mono tracking-tighter flex items-center gap-2"><Users className="w-4 h-4 text-orange-500" /> User Directory</h3>
            <button className="text-xs font-bold text-neutral-500 hover:text-white transition-colors">Manage All</button>
          </div>
          <table className="w-full text-left">
            <thead>
              <tr className="text-[10px] uppercase font-bold text-neutral-600 border-b border-neutral-800 bg-neutral-900/50">
                <th className="px-6 py-4">User</th>
                <th className="px-6 py-4">Level</th>
                <th className="px-6 py-4">Subscription</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-800">
              {recentUsers.map((u, i) => (
                <tr key={i} className="hover:bg-neutral-800/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img src={u.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${u.displayName}`} className="w-8 h-8 rounded-full bg-neutral-800" />
                      <div>
                        <div className="text-sm font-bold">{u.displayName}</div>
                        <div className="text-[10px] text-neutral-600">{u.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm font-mono">{u.level}</td>
                  <td className="px-6 py-4">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${u.isPremium ? 'bg-orange-500/10 text-orange-500 border border-orange-500/20' : 'bg-neutral-800 text-neutral-600'}`}>
                      {u.isPremium ? 'Premium' : 'Free'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right space-x-2">
                    <button className="p-1.5 hover:text-blue-500 transition-colors"><Eye className="w-4 h-4" /></button>
                    <button className="p-1.5 hover:text-red-500 transition-colors"><Ban className="w-4 h-4" /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Ads Manager */}
        <div className="flex flex-col gap-6">
          <div className="bg-neutral-900 border border-neutral-800 rounded-3xl p-6">
            <h3 className="font-bold uppercase font-mono tracking-tighter mb-6 flex items-center gap-2"><Database className="w-4 h-4 text-blue-500" /> Active Advertisements</h3>
            <div className="space-y-4">
              {[
                { title: 'Learn French Masterclass', views: 420 },
                { title: 'Global Lang Expo 2026', views: 1200 },
              ].map((ad, i) => (
                <div key={i} className="bg-neutral-950 border border-neutral-900 p-4 rounded-xl flex justify-between items-center">
                  <div>
                    <div className="text-sm font-bold">{ad.title}</div>
                    <div className="text-[10px] text-neutral-600 font-bold uppercase">{ad.views} Impressions</div>
                  </div>
                  <button className="text-red-500 hover:bg-neutral-800 p-2 rounded-lg transition-colors"><Trash2 className="w-4 h-4" /></button>
                </div>
              ))}
            </div>
            <button className="w-full mt-6 py-3 bg-neutral-950 border border-neutral-900 text-xs font-bold rounded-xl hover:bg-neutral-800 transition-colors">+ ADD CAMPAIGN</button>
          </div>

          <div className="bg-neutral-900 border border-neutral-800 rounded-3xl p-6">
            <h3 className="font-bold uppercase font-mono tracking-tighter mb-4 flex items-center gap-2"><Bell className="w-4 h-4 text-orange-500" /> Notifications</h3>
            <div className="p-4 bg-orange-500/5 border border-orange-500/20 rounded-xl">
              <div className="text-xs font-bold text-orange-500 uppercase mb-1">System Alert</div>
              <p className="text-[10px] text-neutral-400">Database backup completed successfully at 16:00 UTC.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AdminStatCard({ icon, label, val, trend }: { icon: React.ReactNode, label: string, val: string, trend: string }) {
  return (
    <div className="bg-neutral-900 border border-neutral-800 p-6 rounded-3xl">
      <div className="flex justify-between items-start mb-4">
        <div className="bg-neutral-950 p-2 rounded-xl border border-neutral-800">{icon}</div>
        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${trend === 'Live' ? 'bg-green-500 text-white' : 'bg-neutral-800 text-neutral-500'}`}>{trend}</span>
      </div>
      <div className="text-xs font-bold text-neutral-600 uppercase tracking-widest mb-1">{label}</div>
      <div className="text-3xl font-bold tracking-tighter uppercase font-mono">{val}</div>
    </div>
  );
}
