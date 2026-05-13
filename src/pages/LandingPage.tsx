import React from 'react';
import { motion } from 'motion/react';
import { Languages, MessageSquare, Mic, Trophy, Zap, Shield, Sparkles } from 'lucide-react';

interface Props {
  onNavigate: (page: string) => void;
}

export default function LandingPage({ onNavigate }: Props) {
  return (
    <div className="flex flex-col gap-20 pb-20">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex flex-col items-center justify-center text-center px-4 overflow-hidden">
        <div className="absolute inset-0 bg-radial-[at_50%_30%] from-orange-500/10 via-transparent to-transparent opacity-50 pointer-events-none" />
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="z-10"
        >
          <span className="text-orange-500 font-mono text-sm tracking-widest uppercase mb-4 block">Powered by Gemini AI</span>
          <h1 className="text-7xl md:text-9xl font-bold tracking-tighter leading-tight mb-8">
            LINGUA<span className="text-orange-500 italic">AI</span>
          </h1>
          <p className="text-xl md:text-2xl text-neutral-400 max-w-2xl mx-auto mb-10 leading-relaxed font-light">
            Master any language through immersive <span className="text-white">AI-driven conversations</span>. Text, voice, and real-time correction.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => onNavigate('auth')}
              className="px-8 py-4 bg-orange-500 text-white rounded-full font-bold text-lg hover:bg-orange-600 transition-all hover:scale-105 active:scale-95 shadow-lg shadow-orange-500/20"
            >
              Get Started Free
            </button>
            <button 
              onClick={() => {
                const el = document.getElementById('features');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-8 py-4 bg-neutral-900 border border-neutral-800 text-white rounded-full font-bold text-lg hover:bg-neutral-800 transition-all"
            >
              Explore Features
            </button>
          </div>
        </motion.div>

        {/* Floating Badges */}
        <motion.div 
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-10 md:left-40 hidden md:block bg-neutral-900/80 backdrop-blur-xl border border-neutral-800 p-4 rounded-2xl shadow-2xl"
        >
          <div className="flex items-center gap-3">
            <Trophy className="text-yellow-500" />
            <div>
              <div className="text-xs text-neutral-500 uppercase font-bold">Today's Goal</div>
              <div className="text-sm font-bold">50 XP to Streak</div>
            </div>
          </div>
        </motion.div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-1/4 right-10 md:right-40 hidden md:block bg-neutral-900/80 backdrop-blur-xl border border-neutral-800 p-4 rounded-2xl shadow-2xl"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-orange-500 flex items-center justify-center font-bold">ES</div>
            <div>
              <div className="text-xs text-neutral-500 uppercase font-bold">Active Teacher</div>
              <div className="text-sm font-bold">Elena (Friendly)</div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Stats / Numbers */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-6xl mx-auto w-full px-4">
        {[
          { label: "Active Learners", val: "50k+" },
          { label: "Languages", val: "10+" },
          { label: "AI Tutors", val: "24/7" },
          { label: "Success Rate", val: "98%" },
        ].map((s, i) => (
          <div key={i} className="text-center group cursor-default">
            <div className="text-4xl md:text-5xl font-bold mb-2 group-hover:text-orange-500 transition-colors uppercase font-mono tracking-tighter">{s.val}</div>
            <div className="text-neutral-500 text-sm font-bold uppercase tracking-widest">{s.label}</div>
          </div>
        ))}
      </section>

      {/* Features Grid */}
      <section id="features" className="max-w-7xl mx-auto w-full px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-4 tracking-tighter">Everything you need to <span className="text-orange-500">unlock</span> fluency.</h2>
          <p className="text-neutral-500 max-w-2xl mx-auto">Traditional learning is boring. We combine game mechanics with the world's most advanced AI.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <FeatureCard 
            icon={<MessageSquare className="w-8 h-8 text-orange-500" />}
            title="Real-time AI Tutoring"
            desc="Chat with specialized AI teachers. Friendly, strict, or business-focused tutors ready when you are."
          />
          <FeatureCard 
            icon={<Mic className="w-8 h-8 text-orange-500" />}
            title="Voice Interactivity"
            desc="Practice speaking with AI that listens, corrects your accent, and responds in natural speech."
          />
          <FeatureCard 
            icon={<Zap className="w-8 h-8 text-orange-500" />}
            title="Grammar Guard"
            desc="Receive instant corrections and simple explanations as you chat. Learn from mistakes in real-time."
          />
          <FeatureCard 
            icon={<Trophy className="w-8 h-8 text-orange-500" />}
            title="Gamified Progress"
            desc="Earn XP, climb leaderboards, and maintain streaks. Learning feels like playing a game."
          />
          <FeatureCard 
            icon={<Shield className="w-8 h-8 text-orange-500" />}
            title="Secure & Private"
            desc="Your data is encrypted and saved to your profile. Learn at your own pace in a safe environment."
          />
          <FeatureCard 
            icon={<Sparkles className="w-8 h-8 text-orange-500" />}
            title="Language Exchange"
            desc="Join live rooms to chat with other learners and native speakers. Build a global network."
          />
        </div>
      </section>

      {/* Pricing Section */}
      <section className="bg-neutral-900 py-20">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 tracking-tighter uppercase font-mono">Select Your Plan</h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-neutral-950 p-10 rounded-3xl border border-neutral-800">
              <h3 className="text-2xl font-bold mb-2">Free Explorer</h3>
              <div className="text-4xl font-bold mb-6">$0<span className="text-lg text-neutral-500">/mo</span></div>
              <ul className="space-y-4 mb-10 text-neutral-400">
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-orange-500" /> Basic AI Tutors</li>
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-orange-500" /> Standard Community Rooms</li>
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-orange-500" /> Ad-supported experience</li>
                <li className="flex items-center gap-2 text-neutral-700 font-bold italic line-through"><div className="w-1.5 h-1.5 rounded-full bg-neutral-800" /> Unlimited Voice Chat</li>
              </ul>
              <button 
                onClick={() => onNavigate('auth')}
                className="w-full py-4 bg-neutral-800 rounded-xl font-bold hover:bg-neutral-700 transition-colors"
              >
                Start Learning
              </button>
            </div>

            <div className="bg-orange-500 p-10 rounded-3xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4">
                <span className="bg-white text-orange-500 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest">Popular</span>
              </div>
              <h3 className="text-2xl font-bold mb-2 text-white">Premium Fluency</h3>
              <div className="text-4xl font-bold mb-6 text-white">$12<span className="text-lg text-orange-200">/mo</span></div>
              <ul className="space-y-4 mb-10 text-orange-50">
                <li className="flex items-center gap-2 font-bold"><Sparkles className="w-4 h-4" /> All AI Teacher Personas</li>
                <li className="flex items-center gap-2 font-bold"><Sparkles className="w-4 h-4" /> No Advertisements</li>
                <li className="flex items-center gap-2 font-bold"><Sparkles className="w-4 h-4" /> Unlimited Voice Features</li>
                <li className="flex items-center gap-2 font-bold"><Sparkles className="w-4 h-4" /> Advanced Pronunciation Lab</li>
              </ul>
              <button 
                onClick={() => onNavigate('auth')}
                className="w-full py-4 bg-white text-orange-500 rounded-xl font-bold hover:bg-orange-50 transition-shadow active:scale-[0.98] transition-transform"
              >
                Go Premium
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="max-w-7xl mx-auto w-full px-4 border-t border-neutral-900 pt-10 text-neutral-600">
        <div className="flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="text-2xl font-bold tracking-tighter">LINGUA<span className="text-orange-500 italic">AI</span></div>
          <div className="flex gap-8 text-sm font-bold uppercase tracking-widest">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
          </div>
          <div className="text-sm">© 2026 LinguaAI Global. All rights reserved.</div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="bg-neutral-900/40 border border-neutral-800 p-8 rounded-3xl hover:bg-neutral-900 transition-all cursor-default"
    >
      <div className="mb-6">{icon}</div>
      <h3 className="text-xl font-bold mb-3">{title}</h3>
      <p className="text-neutral-500 leading-relaxed">{desc}</p>
    </motion.div>
  );
}
