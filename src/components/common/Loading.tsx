import React from 'react';
import { motion } from 'motion/react';

export function LoadingScreen() {
  return (
    <div className="fixed inset-0 z-[100] bg-neutral-950 flex flex-col items-center justify-center p-6 text-center">
      <div className="absolute inset-0 bg-radial-[at_50%_50%] from-orange-500/5 via-transparent to-transparent opacity-50" />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="relative"
      >
        <div className="text-4xl font-bold tracking-tighter mb-8 bg-clip-text text-transparent bg-gradient-to-b from-white to-neutral-500">
          LINGUA<span className="text-orange-500 italic">AI</span>
        </div>
        
        <div className="flex gap-2 justify-center mb-8">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              initial={{ scale: 0.5, opacity: 0.3 }}
              animate={{ scale: [0.5, 1.2, 0.5], opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
              className="w-3 h-3 rounded-full bg-orange-500"
            />
          ))}
        </div>
        
        <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-neutral-600 animate-pulse">
          Synchronizing Learning Environment
        </div>
      </motion.div>
    </div>
  );
}
