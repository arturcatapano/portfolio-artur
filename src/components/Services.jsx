import React from 'react';
import { motion } from 'framer-motion';
import { Bot, BrainCircuit, MonitorSmartphone } from 'lucide-react';

export function Services() {
  const services = [
    {
      title: 'RPA & Automação',
      description: 'Integração de sistemas legados e web scraping para otimização de rotinas.',
      icon: <Bot size={40} className="text-accent-main group-hover:text-accent-hover transition-colors" />
    },
    {
      title: 'Inteligência Artificial',
      description: 'Motores RAG e processamento de linguagem natural aplicados a dados estruturados.',
      icon: <BrainCircuit size={40} className="text-accent-main group-hover:text-accent-hover transition-colors" />
    },
    {
      title: 'Desenvolvimento Web',
      description: 'Criação de plataformas SaaS e Single Page Applications responsivas.',
      icon: <MonitorSmartphone size={40} className="text-accent-main group-hover:text-accent-hover transition-colors" />
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <section className="min-h-screen bg-alt-bg text-slate-800 py-24 px-6 flex flex-col justify-center">
      <div className="max-w-6xl mx-auto w-full">
        <div className="mb-16 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-slate-800">
            Meus Serviços
          </h2>
          <div className="h-1 w-20 bg-accent-main rounded-full mx-auto"></div>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-3 gap-8"
        >
          {services.map((service, index) => (
            <motion.div 
              key={index}
              variants={cardVariants}
              className="bg-white p-8 rounded-2xl shadow-md border border-slate-200 hover:-translate-y-2 transition-transform duration-300 text-center flex flex-col items-center group"
            >
              <div className="mb-6 p-4 bg-slate-50 rounded-2xl group-hover:bg-accent-main/10 transition-colors">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold text-slate-800 mb-4">{service.title}</h3>
              <p className="text-slate-600 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
