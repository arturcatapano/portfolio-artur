import React from 'react';
import { motion } from 'framer-motion';
import { ProjectCard } from './ProjectCard';

const projects = [
  {
    id: 1,
    title: 'Pipeline RPA: Integração SEI/SIOP',
    description: 'Automação robótica (Web Scraping) para integração de sistemas governamentais sem API. Triagem em lote de processos RPVs no SEI e data entry automatizado direto no SIOP.',
    tags: ['Python', 'Selenium', 'Automação', 'CSV'],
  },
  {
    id: 2,
    title: 'Motor Orçamentário IA (RAG)',
    description: 'Assistente de inteligência artificial com busca híbrida para análise estruturada de documentação contábil (PCASP/AUDESP) e Notas de Reserva.',
    tags: ['Python', 'FastAPI', 'ChromaDB', 'OpenAI', 'Pandas'],
  },
  {
    id: 3,
    title: 'Savoir Psi | Sistema de Gestão',
    description: 'Plataforma SaaS completa para clínicas de psicologia e saúde. Agendamento dinâmico, gestão de turnos e controle de acesso (RLS) para múltiplos profissionais.',
    tags: ['React', 'Tailwind', 'Supabase', 'PostgreSQL'],
  },
  {
    id: 4,
    title: 'Automação de Decretos Governamentais',
    description: 'Script administrativo que converte bases de dados em massa para geração automática de documentos oficiais e atos normativos.',
    tags: ['Google Apps Script', 'Google Workspace', 'RPA'],
  },
  {
    id: 5,
    title: 'Explorador de Países',
    description: 'Aplicação interativa para exploração de dados geográficos e demográficos via consumo de APIs RESTful em tempo real.',
    tags: ['JavaScript', 'APIs', 'CSS3'],
  },
  {
    id: 6,
    title: 'Conversores Universais',
    description: 'Ferramenta utilitária de alta precisão focada em manipulação de DOM para conversão de temperaturas e moedas.',
    tags: ['JavaScript', 'Lógica de Programação', 'DOM'],
  }
];

export function ProjectsGrid() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  return (
    <section id="projects" className="py-24 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Projetos em Destaque
          </h2>
          <div className="h-1 w-20 bg-accent rounded-full"></div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} variants={itemVariants} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
