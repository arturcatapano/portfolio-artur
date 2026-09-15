import React from 'react';
import { ExternalLink } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'Pipeline RPA: Integração SEI/SIOP',
    stack: 'Python, Selenium',
    image: 'https://images.unsplash.com/photo-1518432031352-d6fc5c10da5a?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 2,
    title: 'Motor Orçamentário IA - RAG',
    stack: 'FastAPI, ChromaDB',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 3,
    title: 'Savoir Psi | Sistema de Gestão Clínico',
    stack: 'React, Supabase',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 4,
    title: 'Automação de Decretos em Lote',
    stack: 'Apps Script',
    image: 'https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?auto=format&fit=crop&w=800&q=80',
  },
];

export function Portfolio() {
  return (
    <section className="min-h-screen bg-primary-bg text-slate-800 py-24 px-6 flex flex-col justify-center">
      <div className="max-w-6xl mx-auto w-full">
        <div className="mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-slate-800 mb-4">
            Portfólio
          </h2>
          <div className="h-1 w-20 bg-accent-main rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div 
              key={project.id} 
              className="group relative rounded-2xl overflow-hidden shadow-md border border-slate-200 aspect-video bg-slate-100"
            >
              {/* Fallback/Placeholder Image */}
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              
              {/* White Overlay that slides up on hover */}
              <div className="absolute inset-0 bg-white/80 backdrop-blur-md translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out flex flex-col items-center justify-center p-6 text-center">
                <h3 className="text-2xl font-bold text-slate-800 mb-2">
                  {project.title}
                </h3>
                <p className="text-accent-main font-bold mb-6">
                  {project.stack}
                </p>
                
                <button className="px-6 py-2 rounded-full bg-accent-main text-white hover:bg-accent-hover font-bold transition-colors flex items-center gap-2 shadow-sm">
                  Ver Mais <ExternalLink size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
