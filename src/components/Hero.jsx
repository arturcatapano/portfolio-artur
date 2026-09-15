import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

export function Hero() {
  return (
    <section className="min-h-screen bg-primary-bg flex flex-col items-center justify-center px-6 relative">
      <div className="text-center z-10">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl md:text-7xl font-bold text-slate-800 mb-6"
        >
          Artur Babberg Catapano
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-xl md:text-2xl text-slate-600 font-medium"
        >
          Engenheiro de Software | Automação & IA
        </motion.p>
      </div>

      <motion.a 
        href="#sobre"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="absolute bottom-10 p-4 text-accent-main hover:text-accent-hover transition-colors animate-bounce"
        aria-label="Ir para Sobre Mim"
      >
        <ArrowDown size={32} />
      </motion.a>
    </section>
  );
}
