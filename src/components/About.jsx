import React from 'react';
import { motion } from 'framer-motion';
import { Download, Mail } from 'lucide-react';

export function About() {
  const skills = [
    { name: 'Python', level: 95 },
    { name: 'React', level: 85 },
    { name: 'Integração de Sistemas/RPA', level: 90 },
    { name: 'Bancos de Dados', level: 85 },
  ];

  return (
    <section className="min-h-screen bg-alt-bg text-slate-800 py-24 px-6 flex items-center">
      <div className="max-w-6xl mx-auto w-full">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-5xl font-bold mb-16 text-center text-slate-800"
        >
          Vou contar um pouco sobre meu trabalho...
        </motion.h2>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center lg:items-start text-center lg:text-left"
          >
            <div className="w-56 h-56 rounded-full bg-slate-300 border-4 border-white shadow-xl mb-8 overflow-hidden relative">
              {/* Profile Picture Placeholder */}
              <div className="absolute inset-0 flex items-center justify-center text-slate-500 font-medium">
                Foto
              </div>
            </div>
            
            <p className="text-lg md:text-xl leading-relaxed text-slate-600 mb-8 max-w-lg">
              Atuo na administração pública e utilizo a tecnologia como ferramenta para desburocratizar processos. Transformo regras de negócio em aplicações escaláveis, criando esteiras de automação (RPA) e Inteligência Artificial.
            </p>

            <div className="flex flex-wrap justify-center lg:justify-start gap-4">
              <a 
                href="/cv.pdf" 
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-lg bg-accent-main text-white hover:bg-accent-hover font-bold transition-colors flex items-center gap-2 shadow-lg shadow-accent-main/20"
              >
                <Download size={20} />
                Download CV
              </a>
              <a 
                href="#contato"
                className="px-6 py-3 rounded-lg bg-slate-800 text-white hover:bg-slate-700 font-bold transition-colors flex items-center gap-2 shadow-lg"
              >
                <Mail size={20} />
                Entre em Contato
              </a>
            </div>
          </motion.div>

          {/* Right Column (Skills & Info) */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-12 bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
              <ul className="space-y-4 text-lg">
                <li className="flex flex-col sm:flex-row sm:items-center gap-2">
                  <strong className="text-slate-800 min-w-[80px]">Nome:</strong> 
                  <span className="text-slate-600">Artur Babberg Catapano</span>
                </li>
                <li className="flex flex-col sm:flex-row sm:items-center gap-2">
                  <strong className="text-slate-800 min-w-[80px]">Perfil:</strong> 
                  <span className="text-slate-600">Analista de Sistemas</span>
                </li>
              </ul>
            </div>

            <div className="space-y-6">
              {skills.map((skill, index) => (
                <div key={skill.name}>
                  <div className="flex justify-between mb-2">
                    <span className="font-semibold text-slate-800">{skill.name}</span>
                    <span className="font-bold text-accent-main">{skill.level}%</span>
                  </div>
                  <div className="h-3 w-full bg-slate-200 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-accent-hover"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true, margin: "-50px" }}
                      transition={{ duration: 1, delay: 0.2 + (index * 0.1), ease: "easeOut" }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
