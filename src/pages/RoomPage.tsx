import React, { useState, useEffect, useRef } from 'react';
import { io, Socket } from 'socket.io-client';
import { MessageSquare, Users, Globe, Send, Hash, MoreVertical, Shield } from 'lucide-react';
import { useStore } from '../store/useStore';

const ROOMS = [
  { id: 'en-general', name: 'English General', lang: 'English', users: 12 },
  { id: 'en-business', name: 'Business English', lang: 'English', users: 5 },
  { id: 'fr-general', name: 'Le Salon Français', lang: 'French', users: 8 },
  { id: 'sw-general', name: 'Sauti Ya Kiswahili', lang: 'Swahili', users: 3 },
  { id: 'beginner-hub', name: 'Beginner Central', lang: 'Mixed', users: 24 },
];

export default function RoomPage({ onNavigate }: { onNavigate: (p: string) => void }) {
  const { profile } = useStore();
  const [selectedRoom, setSelectedRoom] = useState<any>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [text, setText] = useState('');
  const [socket, setSocket] = useState<Socket | null>(null);
  const [participants, setParticipants] = useState<string[]>([]);
  const [typingUser, setTypingUser] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const s = io();
    setSocket(s);
    return () => { s.disconnect(); };
  }, []);

  useEffect(() => {
    if (!socket || !selectedRoom) return;

    socket.emit('join-room', selectedRoom.id);

    socket.on('receive-message', (msg) => {
      setMessages(prev => [...prev, msg]);
    });

    socket.on('user-joined', (data) => {
      // Logic for new user joining
    });

    socket.on('user-typing', ({ user }) => {
      setTypingUser(user);
      setTimeout(() => setTypingUser(null), 2000);
    });

    return () => {
      socket.off('receive-message');
      socket.off('user-joined');
      socket.off('user-typing');
    };
  }, [socket, selectedRoom]);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim() || !socket) return;

    socket.emit('send-message', {
      roomId: selectedRoom.id,
      message: text,
      user: profile?.displayName || 'Anonymous',
    });
    setText('');
  };

  const handleTyping = () => {
    socket?.emit('typing', { roomId: selectedRoom.id, user: profile?.displayName });
  };

  if (!selectedRoom) {
    return (
      <div className="max-w-4xl mx-auto py-10">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h1 className="text-4xl font-bold tracking-tighter uppercase font-mono">Community Rooms</h1>
            <p className="text-neutral-500">Real-time language exchange with users worldwide.</p>
          </div>
          <div className="bg-neutral-900 border border-neutral-800 px-4 py-2 rounded-full flex gap-4 text-xs font-bold uppercase tracking-widest text-neutral-500">
            <span className="flex items-center gap-1"><Users className="w-3 h-3" /> 1,240 Online</span>
            <span className="flex items-center gap-1 text-green-500"><Globe className="w-3 h-3" /> 12 Active Rooms</span>
          </div>
        </div>

        <div className="grid gap-4">
          {ROOMS.map(r => (
            <button 
              key={r.id}
              onClick={() => setSelectedRoom(r)}
              className="group flex items-center justify-between bg-neutral-900 border border-neutral-800 p-6 rounded-3xl hover:border-blue-500/50 transition-all active:scale-[0.99]"
            >
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 bg-neutral-950 rounded-2xl flex items-center justify-center text-blue-500 group-hover:scale-110 transition-transform">
                  <Hash className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">{r.name}</h3>
                  <div className="flex gap-4 text-xs text-neutral-500 font-bold uppercase tracking-widest mt-1">
                    <span className="text-blue-500">{r.lang}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1"><Users className="w-3 h-3" /> {r.users} chatting</span>
                  </div>
                </div>
              </div>
              <div className="px-6 py-2 bg-neutral-950 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-neutral-800 transition-colors">Join Room</div>
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto flex flex-col h-[calc(100vh-140px)] bg-neutral-900 overflow-hidden rounded-3xl border border-neutral-800 shadow-2xl relative">
      {/* Header */}
      <div className="p-4 border-b border-neutral-800 flex items-center justify-between bg-neutral-950">
        <div className="flex items-center gap-4">
          <button onClick={() => setSelectedRoom(null)} className="p-2 hover:bg-neutral-800 rounded-full transition-colors text-neutral-500">
            <Globe className="w-5 h-5" />
          </button>
          <div>
            <h3 className="font-bold">{selectedRoom.name}</h3>
            <div className="text-[10px] uppercase font-bold text-neutral-500 flex gap-2">
              <span className="text-blue-500">Public Channel</span>
              <span>•</span>
              <span>{messages.length} messages</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button className="p-2 bg-neutral-800 rounded-lg text-neutral-500"><Shield className="w-4 h-4" /></button>
          <button className="p-2 bg-neutral-800 rounded-lg text-neutral-500"><MoreVertical className="w-4 h-4" /></button>
        </div>
      </div>

      {/* Message Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar">
        {messages.map((m) => (
          <div key={m.id} className="flex gap-4 items-start group">
            <div className="w-10 h-10 rounded-xl bg-neutral-800 flex-shrink-0 flex items-center justify-center font-bold text-xs uppercase text-neutral-500">
              {m.sender?.[0]}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="font-bold text-sm">{m.sender}</span>
                <span className="text-[10px] text-neutral-600 font-bold">{new Date(m.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
              </div>
              <p className="text-neutral-300 text-sm leading-relaxed">{m.text}</p>
            </div>
          </div>
        ))}
        {typingUser && (
          <div className="text-[10px] uppercase font-bold text-neutral-600 italic animate-pulse">
            {typingUser} is typing...
          </div>
        )}
        <div ref={scrollRef} />
      </div>

      {/* Input */}
      <form onSubmit={sendMessage} className="p-4 bg-neutral-950 border-t border-neutral-800 flex gap-4">
        <input 
          value={text}
          onChange={(e) => { setText(e.target.value); handleTyping(); }}
          placeholder={`Message #${selectedRoom.id.split('-').join('')}`}
          className="flex-1 bg-neutral-900 border border-neutral-800 rounded-2xl px-6 py-4 outline-none focus:border-blue-500/50 transition-all text-sm"
        />
        <button 
          disabled={!text.trim()}
          className={`p-4 rounded-2xl transition-all ${text.trim() ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'bg-neutral-800 text-neutral-600'}`}
        >
          <Send className="w-6 h-6" />
        </button>
      </form>
    </div>
  );
}
