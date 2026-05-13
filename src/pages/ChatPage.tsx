import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Mic, Sparkles, Languages, CheckCircle, Info, ChevronLeft, Volume2, User, Bot, Loader2, PlayCircle, X } from 'lucide-react';
import { useStore } from '../store/useStore';
import { db, auth } from '../lib/firebase';
import { collection, addDoc, query, orderBy, onSnapshot, doc, updateDoc, increment, serverTimestamp, where, getDocs, limit } from 'firebase/firestore';
import { geminiService } from '../services/geminiService';

interface Message {
  id: string;
  senderId: string;
  text: string;
  translation?: string;
  correction?: any;
  audioUrl?: string;
  createdAt: any;
}

const TEACHERS = [
  { id: 'friendly', name: 'Elena', role: 'Friendly Tutor', desc: 'Patient and encouraging conversationalist.', icon: '😊' },
  { id: 'strict', name: 'Herr Wagner', role: 'Grammar Expert', desc: 'Focuses on perfect structure and accuracy.', icon: '🧐' },
  { id: 'business', name: 'Steve', role: 'Business Coach', desc: 'Professional workplace English and etiquette.', icon: '💼' },
  { id: 'kids', name: 'Lily', role: 'Storyteller', desc: 'Simple language and fun stories for all ages.', icon: '🌈' },
];

const LANGUAGES = ['English', 'Spanish', 'French', 'Swahili', 'Kinyarwanda'];

export default function ChatPage({ onNavigate }: { onNavigate: (p: string) => void }) {
  const { profile, activeChatId, setActiveChatId, selectedTeacher, setSelectedTeacher } = useStore();
  const [language, setLanguage] = useState('English');
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(false);
  const [showAd, setShowAd] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (activeChatId) {
      const q = query(collection(db, 'chats', activeChatId, 'messages'), orderBy('createdAt', 'asc'));
      const unsubscribe = onSnapshot(q, (snap) => {
        setMessages(snap.docs.map(d => ({ id: d.id, ...d.data() } as Message)));
      });
      return () => unsubscribe();
    } else {
      setMessages([]);
    }
  }, [activeChatId]);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const startChat = async (teacher: any) => {
    setLoading(true);
    // Check for existing session
    const q = query(
      collection(db, 'chats'), 
      where('userId', '==', auth.currentUser?.uid),
      where('teacherType', '==', teacher.id),
      where('language', '==', language),
      orderBy('createdAt', 'desc'),
      limit(1)
    );
    
    const existingChat = await getDocs(q);
    
    if (!existingChat.empty) {
      setActiveChatId(existingChat.docs[0].id);
      setSelectedTeacher(teacher);
      setLoading(false);
      return;
    }

    setLoading(false);
    if (!profile?.isPremium) {
      setShowAd(true);
      return;
    }
    await initChat(teacher);
  };

  const initChat = async (teacher: any) => {
    setLoading(true);
    const chatRef = await addDoc(collection(db, 'chats'), {
      userId: auth.currentUser?.uid,
      language,
      teacherType: teacher.id,
      createdAt: serverTimestamp()
    });
    setActiveChatId(chatRef.id);
    setSelectedTeacher(teacher);
    setLoading(false);

    // Initial AI greeting
    const greeting = await geminiService.chat(
      `Hello! Introduce yourself as ${teacher.name}, a ${teacher.role} teaching ${language}. Be ${teacher.id} in tone. Ask how the user is feeling today in ${language}.`,
      [],
      `You are ${teacher.name}, a ${teacher.role} on the LinguaAI platform. Your persona is ${teacher.id}. You are teaching ${language}.`
    );

    await addDoc(collection(db, 'chats', chatRef.id, 'messages'), {
      chatId: chatRef.id,
      senderId: 'ai',
      text: greeting,
      createdAt: serverTimestamp()
    });
  };

  const handleSendMessage = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!inputText.trim() || !activeChatId || loading) return;

    const userText = inputText;
    setInputText('');
    setLoading(true);

    try {
      // 1. Save User Message
      await addDoc(collection(db, 'chats', activeChatId, 'messages'), {
        chatId: activeChatId,
        senderId: auth.currentUser?.uid,
        text: userText,
        createdAt: serverTimestamp()
      });

      // 2. AI Reply
      // Use messages that are already in state for history
      const history = messages.map(m => ({
        role: m.senderId === 'ai' ? 'model' : 'user',
        text: m.text
      }));

      const reply = await geminiService.chat(
        userText,
        history,
        `You are ${selectedTeacher.name}, a ${selectedTeacher.role} teaching ${language}. Persona: ${selectedTeacher.id}. Continue the conversation naturally in ${language}. Keep responses concise and educational.`
      );

      // 3. Save AI Message
      await addDoc(collection(db, 'chats', activeChatId, 'messages'), {
        chatId: activeChatId,
        senderId: 'ai',
        text: reply,
        createdAt: serverTimestamp()
      });

      // 4. Grammar Correction (Async)
      geminiService.correctGrammar(userText, language).then(async (correction) => {
        const xpGain = correction.isCorrect ? 15 : 10;
        await updateDoc(doc(db, 'users', auth.currentUser!.uid), {
          xp: increment(xpGain)
        });
      });

    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const playVoice = async (text: string) => {
    try {
      const audioUrl = await geminiService.generateTTS(text);
      if (audioUrl) {
        const audio = new Audio(audioUrl);
        audio.play();
      }
    } catch (err) {
      console.error("TTS Error:", err);
    }
  };

  if (showAd) {
    return <AdOverlay onComplete={() => { setShowAd(false); initChat(TEACHERS.find(t => t.id === 'friendly')); }} onCancel={() => setShowAd(false)} />;
  }

  if (!selectedTeacher) {
    return (
      <div className="max-w-4xl mx-auto py-10">
        <h1 className="text-4xl font-bold tracking-tighter mb-8 text-center uppercase font-mono">Select Your Tutor</h1>
        
        <div className="mb-10 flex justify-center gap-4">
          {LANGUAGES.map(l => (
            <button 
              key={l} 
              onClick={() => setLanguage(l)}
              className={`px-6 py-2 rounded-full font-bold transition-all ${language === l ? 'bg-orange-500 text-white' : 'bg-neutral-900 border border-neutral-800'}`}
            >
              {l}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {TEACHERS.map(t => (
            <button 
              key={t.id}
              onClick={() => startChat(t)}
              className="group bg-neutral-900 border border-neutral-800 p-8 rounded-3xl text-left hover:border-orange-500/50 transition-all active:scale-[0.98]"
            >
              <div className="text-4xl mb-6">{t.icon}</div>
              <h3 className="text-2xl font-bold mb-1">{t.name}</h3>
              <div className="text-xs font-bold text-orange-500 uppercase mb-4">{t.role}</div>
              <p className="text-neutral-500 text-sm">{t.desc}</p>
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto flex flex-col h-[calc(100vh-140px)] bg-neutral-900 overflow-hidden rounded-3xl border border-neutral-800 shadow-2xl">
      {/* Chat header */}
      <div className="p-4 border-b border-neutral-800 flex items-center justify-between bg-neutral-950">
        <div className="flex items-center gap-4">
          <button onClick={() => setSelectedTeacher(null)} className="p-2 hover:bg-neutral-800 rounded-full transition-colors">
            <ChevronLeft />
          </button>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-orange-500 flex items-center justify-center text-xl">{selectedTeacher.icon}</div>
            <div>
              <div className="font-bold">{selectedTeacher.name}</div>
              <div className="text-[10px] uppercase font-bold text-neutral-500">{language} • {selectedTeacher.role}</div>
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          {activeChatId && (
            <button 
              onClick={() => {
                if(window.confirm("Start a new conversation?")) {
                  setActiveChatId(null);
                  setSelectedTeacher(null);
                }
              }}
              className="px-4 py-1.5 bg-neutral-900 border border-neutral-800 rounded-lg text-[10px] font-bold uppercase hover:bg-neutral-800"
            >
              New Chat
            </button>
          )}
          <button className="p-2 bg-neutral-800 rounded-lg hover:bg-neutral-700 transition-colors"><Info className="w-4 h-4" /></button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6 custom-scrollbar">
        {messages.map((m, i) => (
          <div key={m.id} className={`flex flex-col ${m.senderId === 'ai' ? 'items-start' : 'items-end'}`}>
            <div className={`max-w-[80%] rounded-3xl px-6 py-4 relative group ${m.senderId === 'ai' ? 'bg-neutral-800 rounded-tl-none' : 'bg-orange-500 text-white rounded-tr-none shadow-xl shadow-orange-500/10'}`}>
              <p className={m.senderId === 'ai' ? 'text-neutral-200' : 'text-white'}>{m.text}</p>
              
              {m.senderId === 'ai' && (
                <button 
                  onClick={() => playVoice(m.text)}
                  className="absolute -right-10 top-1/2 -translate-y-1/2 p-2 opacity-0 group-hover:opacity-100 transition-opacity text-neutral-600 hover:text-orange-500"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              )}
            </div>
            
            {/* Metadata / Actions below message */}
            <div className="flex gap-3 mt-2 px-2 text-[10px] font-bold uppercase text-neutral-600">
              {m.senderId === 'ai' ? (
                <>
                  <button className="hover:text-white uppercase font-mono">Translation</button>
                  <span>•</span>
                  <span>{m.createdAt ? new Date(m.createdAt.toDate?.() || m.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Sending...'}</span>
                </>
              ) : (
                <>
                  <span className="flex items-center gap-1 group">
                    <Sparkles className="w-3 h-3 text-orange-500" /> Improvement Check
                  </span>
                  <span>•</span>
                  <span>{m.createdAt ? new Date(m.createdAt.toDate?.() || m.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Sending...'}</span>
                </>
              )}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex gap-2 items-center text-neutral-600 animate-pulse">
            <Loader2 className="w-4 h-4 animate-spin" />
            <span className="text-[10px] font-bold uppercase tracking-widest">{selectedTeacher.name} is thinking...</span>
          </div>
        )}
        <div ref={scrollRef} />
      </div>

      {/* Input area */}
      <form onSubmit={handleSendMessage} className="p-4 bg-neutral-950 border-t border-neutral-800 flex items-center gap-4">
        <button type="button" className="p-4 bg-neutral-900 rounded-2xl hover:bg-neutral-800 transition-colors text-neutral-500">
          <Mic className="w-6 h-6" />
        </button>
        <input 
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder={`Speak in ${language}...`}
          className="flex-1 bg-transparent border-none outline-none py-4 text-white placeholder:text-neutral-700"
        />
        <button 
          disabled={!inputText.trim() || loading}
          className={`p-4 rounded-2xl transition-all ${inputText.trim() ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/20' : 'bg-neutral-900 text-neutral-700'}`}
        >
          <Send className="w-6 h-6" />
        </button>
      </form>
    </div>
  );
}

function AdOverlay({ onComplete, onCancel }: { onComplete: () => void, onCancel: () => void }) {
  const [timer, setTimer] = useState(5);
  
  useEffect(() => {
    if (timer > 0) {
      const t = setTimeout(() => setTimer(timer - 1), 1000);
      return () => clearTimeout(t);
    }
  }, [timer]);

  return (
    <div className="fixed inset-0 z-[100] bg-neutral-950 flex items-center justify-center p-6 bg-[url('https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&q=80')] bg-cover bg-center">
      <div className="absolute inset-0 bg-neutral-950/80 backdrop-blur-3xl" />
      
      <div className="relative z-10 max-w-sm w-full bg-neutral-900 border border-neutral-800 p-10 rounded-3xl text-center flex flex-col items-center">
        <button onClick={onCancel} className="absolute top-4 right-4 p-2 hover:bg-neutral-800 rounded-full transition-colors">
          <X className="w-5 h-5 text-neutral-500" />
        </button>
        <div className="w-20 h-20 rounded-3xl bg-orange-500 flex items-center justify-center mb-8 shadow-2xl shadow-orange-500/20">
          <PlayCircle className="w-10 h-10 text-white" />
        </div>
        <h2 className="text-2xl font-bold mb-4 uppercase font-mono tracking-tighter">Community Sponsor</h2>
        <p className="text-neutral-400 text-sm mb-10">Supporting LinguaAI Free Tier. Watch this brief ad to unlock your conversation.</p>
        
        <div className="w-full h-2 bg-neutral-800 rounded-full overflow-hidden mb-10">
          <motion.div 
            initial={{ width: '0%' }}
            animate={{ width: timer === 0 ? '100%' : '100%' }}
            transition={{ duration: 5, ease: "linear" }}
            className="h-full bg-orange-500"
          />
        </div>

        <button 
          disabled={timer > 0}
          onClick={onComplete}
          className={`w-full py-4 rounded-xl font-bold transition-all ${timer === 0 ? 'bg-orange-500 text-white hover:scale-105 active:scale-95' : 'bg-neutral-800 text-neutral-600 cursor-not-allowed'}`}
        >
          {timer > 0 ? `Unlocking in ${timer}s...` : 'START CHATTING'}
        </button>
      </div>
    </div>
  );
}
