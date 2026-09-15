import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';

export function ProjectCard({ project, variants }) {
  return (
    <motion.div 
      variants={variants}
      className="group bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 md:p-8 hover:-translate-y-2 hover:border-accent/50 transition-all duration-300 flex flex-col h-full"
    >
      <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-accent transition-colors duration-300">
        {project.title}
      </h3>
      
      <p className="text-gray-400 leading-relaxed mb-6 flex-grow">
        {project.description}
      </p>
      
      <div className="flex flex-wrap gap-2 mb-6">
        {project.tags.map((tag, index) => (
          <span 
            key={index} 
            className="px-3 py-1 text-xs font-medium rounded-full bg-accent/10 text-accent border border-accent/20"
          >
            {tag}
          </span>
        ))}
      </div>
      
      <div className="flex items-center gap-4 mt-auto pt-4 border-t border-white/10">
        {/* Placeholder for links if they exist in the future. The spec didn't explicitly mention URLs, but it's good practice to have them ready. */}
        {project.linkLive ? (
          <a 
            href={project.linkLive}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm font-medium text-white hover:text-accent transition-colors"
          >
            <ExternalLink size={18} />
            Visualizar
          </a>
        ) : (
          <span className="text-sm font-medium text-gray-500 cursor-not-allowed flex items-center gap-2">
             <ExternalLink size={18} className="opacity-50" />
             Uso Interno
          </span>
        )}
        
        {project.linkGithub && (
          <a 
            href={project.linkGithub}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm font-medium text-gray-400 hover:text-white transition-colors"
          >
            <Github size={18} />
            Código
          </a>
        )}
      </div>
    </motion.div>
  );
}
