import React from 'react';
import { MapPin, Mail, Github, Linkedin, Send } from 'lucide-react';

export function Contact() {
  return (
    <section className="bg-alt-bg text-slate-800 py-24 px-6 border-t border-slate-200">
      <div className="max-w-4xl mx-auto w-full">
        
        <div className="mb-16 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-slate-800 mb-4">
            Vamos Conversar
          </h2>
          <div className="h-1 w-20 bg-accent-main rounded-full mx-auto"></div>
          <p className="mt-6 text-slate-600">
            Tem um projeto em mente ou precisa otimizar processos? Envie uma mensagem.
          </p>
        </div>

        {/* Contact Form */}
        <div className="bg-white/70 backdrop-blur-md border border-slate-200 p-8 rounded-2xl shadow-md mb-16">
          <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-slate-600 mb-2">Nome Completo</label>
                <input 
                  type="text" 
                  id="name" 
                  className="w-full bg-white border border-slate-200 rounded-lg px-4 py-3 text-slate-800 focus:outline-none focus:border-accent-main transition-colors"
                  placeholder="Seu nome"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-600 mb-2">Email</label>
                <input 
                  type="email" 
                  id="email" 
                  className="w-full bg-white border border-slate-200 rounded-lg px-4 py-3 text-slate-800 focus:outline-none focus:border-accent-main transition-colors"
                  placeholder="seu@email.com"
                />
              </div>
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-slate-600 mb-2">Mensagem</label>
              <textarea 
                id="message" 
                rows="4" 
                className="w-full bg-white border border-slate-200 rounded-lg px-4 py-3 text-slate-800 focus:outline-none focus:border-accent-main transition-colors resize-none"
                placeholder="Como posso te ajudar?"
              ></textarea>
            </div>
            <button 
              type="submit"
              className="w-full bg-accent-main text-white font-bold py-4 rounded-lg hover:bg-accent-hover transition-colors flex items-center justify-center gap-2"
            >
              Enviar Mensagem <Send size={18} />
            </button>
          </form>
        </div>

        {/* 3 Columns Below with Icons */}
        <div className="grid md:grid-cols-3 gap-8 text-center border-t border-slate-200 pt-16">
          <div className="flex flex-col items-center">
            <div className="p-4 bg-white rounded-full text-accent-main border border-slate-200 mb-4 inline-block shadow-sm">
              <MapPin size={24} />
            </div>
            <h4 className="text-lg font-bold text-slate-800 mb-2">Localização</h4>
            <p className="text-slate-600">Brasil</p>
          </div>

          <div className="flex flex-col items-center">
            <div className="p-4 bg-white rounded-full text-accent-main border border-slate-200 mb-4 inline-block shadow-sm">
              <Mail size={24} />
            </div>
            <h4 className="text-lg font-bold text-slate-800 mb-2">Email</h4>
            <p className="text-slate-600">contato@arturcatapano.com</p>
          </div>

          <div className="flex flex-col items-center">
            <div className="p-4 bg-white rounded-full text-accent-main border border-slate-200 mb-4 inline-flex gap-4 shadow-sm">
              <a href="https://github.com/arturcatapano" target="_blank" rel="noopener noreferrer" className="text-slate-600 hover:text-accent-main transition-colors" aria-label="GitHub">
                <Github size={24} />
              </a>
              <a href="https://linkedin.com/in/arturcatapano" target="_blank" rel="noopener noreferrer" className="text-slate-600 hover:text-accent-main transition-colors" aria-label="LinkedIn">
                <Linkedin size={24} />
              </a>
            </div>
            <h4 className="text-lg font-bold text-slate-800 mb-2">Redes Sociais</h4>
            <p className="text-slate-600">GitHub / LinkedIn</p>
          </div>
        </div>

      </div>
    </section>
  );
}
