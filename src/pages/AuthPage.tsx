import React, { useState } from 'react';
import { auth, db } from '../lib/firebase';
import { GoogleAuthProvider, signInWithPopup, signInAnonymously } from 'firebase/auth';
import { Languages, Shield, Smartphone, Globe } from 'lucide-react';
import { motion } from 'motion/react';

export default function AuthPage({ onNavigate }: { onNavigate: (p: string) => void }) {
  const [loading, setLoading] = useState(false);

  const handleGoogleLogin = async () => {
    setLoading(true);
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
      onNavigate('dashboard');
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleGuestLogin = async () => {
    setLoading(true);
    try {
      await signInAnonymously(auth);
      onNavigate('dashboard');
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-4">
      <div className="max-w-4xl w-full grid md:grid-cols-2 gap-10 bg-neutral-900 border border-neutral-800 rounded-[2.5rem] overflow-hidden shadow-2xl relative">
        <div className="absolute top-0 right-0 p-10 opacity-10 pointer-events-none">
          <Languages className="w-64 h-64" />
        </div>

        {/* Left Side: Brand/Info */}
        <div className="p-10 md:p-16 flex flex-col justify-center bg-neutral-950 border-r border-neutral-900">
          <div className="text-3xl font-bold tracking-tighter mb-8">LINGUA<span className="text-orange-500 italic">AI</span></div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tighter mb-6 leading-tight">Master your second language <span className="text-orange-500">naturally</span>.</h1>
          
          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-500 shrink-0"><Shield className="w-5 h-5" /></div>
              <div>
                <div className="font-bold text-sm">Secure Progress</div>
                <div className="text-xs text-neutral-500">Your AI chat history is encrypted.</div>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-500 shrink-0"><Globe className="w-5 h-5" /></div>
              <div>
                <div className="font-bold text-sm">Global Teachers</div>
                <div className="text-xs text-neutral-500">Access tutors in 5+ world languages.</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Actions */}
        <div className="p-10 md:p-16 flex flex-col justify-center text-center">
          <h2 className="text-2xl font-bold mb-8 uppercase font-mono tracking-tighter">Enter the Arena</h2>
          <p className="text-neutral-500 text-sm mb-10 leading-relaxed">Join 50,000+ learners worldwide using AI to achieve fluency faster than traditional methods.</p>
          
          <div className="flex flex-col gap-4">
            <button 
              onClick={handleGoogleLogin}
              disabled={loading}
              className="w-full py-4 bg-white text-black rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-neutral-200 transition-all active:scale-[0.98]"
            >
              <img src="https://www.google.com/favicon.ico" className="w-5 h-5" alt="" />
              Continue with Google
            </button>
            <button 
              onClick={handleGuestLogin}
              disabled={loading}
              className="w-full py-4 bg-neutral-800 text-white rounded-2xl font-bold hover:bg-neutral-700 transition-all active:scale-[0.98]"
            >
              Learn as Guest
            </button>
            <div className="mt-6 flex items-center gap-4 text-neutral-800">
              <div className="h-px bg-neutral-800 flex-1" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-600">Enterprise Ready</span>
              <div className="h-px bg-neutral-800 flex-1" />
            </div>
            <p className="text-[10px] text-neutral-600 mt-4 px-6">By continuing, you agree to our Terms of Service and Privacy Policy.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
