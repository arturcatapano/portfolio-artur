import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Briefcase } from 'lucide-react';

export function Resume() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.3 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <section className="min-h-screen bg-primary-bg text-slate-800 py-24 px-6 flex flex-col justify-center">
      <div className="max-w-4xl mx-auto w-full">
        <div className="mb-16 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-slate-800 mb-4">
            Resumo
          </h2>
          <div className="h-1 w-20 bg-accent-main rounded-full mx-auto"></div>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="relative border-l-2 border-slate-200 ml-4 md:ml-0 md:pl-0"
        >
          {/* Education Item */}
          <motion.div variants={itemVariants} className="mb-12 relative pl-8 md:pl-12">
            <div className="absolute -left-[17px] top-1 bg-accent-main rounded-full p-2 text-white shadow-md shadow-accent-main/20">
              <GraduationCap size={20} />
            </div>
            
            <h3 className="text-2xl font-bold text-slate-800 mb-2">Análise e Desenvolvimento de Sistemas</h3>
            <span className="inline-block px-3 py-1 bg-slate-100 border border-slate-200 rounded-full text-sm font-medium text-accent-main mb-4">
              Formação Acadêmica Central
            </span>
            <p className="text-slate-600 leading-relaxed">
              Base sólida em engenharia de software, modelagem de dados e arquitetura de sistemas, 
              aplicando teoria acadêmica diretamente na resolução de problemas reais do setor público.
            </p>
          </motion.div>

          {/* Experience Item */}
          <motion.div variants={itemVariants} className="relative pl-8 md:pl-12">
            <div className="absolute -left-[17px] top-1 bg-slate-800 rounded-full p-2 text-white shadow-md">
              <Briefcase size={20} />
            </div>
            
            <h3 className="text-2xl font-bold text-slate-800 mb-2">Servidor Público & Desenvolvedor</h3>
            <span className="inline-block px-3 py-1 bg-slate-100 border border-slate-200 rounded-full text-sm font-medium text-slate-600 mb-4">
              Experiência Profissional
            </span>
            <p className="text-slate-600 leading-relaxed">
              Foco em gestão pública e otimização operacional. Desenvolvimento de esteiras de automação 
              para processos governamentais (SEI/SIOP), construção de motores de IA (RAG) e engenharia de 
              software voltada para modernização e desburocratização de rotinas diárias.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
