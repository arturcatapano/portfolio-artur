import { Github, Linkedin, Mail, ExternalLink, Code, ChevronRight } from 'lucide-react';

export default function Portfolio() {
  const projetos = [
    {
      id: 1,
      titulo: 'Savoir Psi | Sistema de Gestão',
      descricao: 'Plataforma SaaS completa para clínicas de psicologia. Inclui agendamento dinâmico em blocos de 50 minutos, gestão de turnos e painel administrativo com controle de acesso (RLS) para múltiplos profissionais.',
      stack: ['React', 'Tailwind', 'Supabase', 'PostgreSQL'],
      imagem: '/public/savoirpsi.png', // Troque pelo seu print do Savoir Psi
      linkLive: 'https://savoir-psi.vercel.app',
      linkGithub: 'https://github.com/arturcatapano/Savoir-Psi'
    },
    {
      id: 2,
      titulo: 'Explorador de Países',
      descricao: 'Aplicação interativa para exploração de dados geográficos e demográficos. Consumo de APIs RESTful para exibir informações detalhadas sobre diversos países em tempo real.',
      stack: ['JavaScript', 'HTML5', 'CSS3', 'APIs'],
      imagem: '/public/exploradorpaises.png', // Troque pelo seu print do Explorador
      linkLive: 'https://explorador-de-paises-pink.vercel.app/', 
      linkGithub: 'https://github.com/arturcatapano/Explorador-de-paises'
    },
    {
      id: 3,
      titulo: 'Conversores Universais',
      descricao: 'Ferramenta utilitária de alta precisão para conversão de temperaturas e moedas. Foco em experiência do usuário (UX) e cálculo de dados no client-side.',
      stack: ['JavaScript', 'Lógica de Programação', 'DOM'],
      imagem: '/public/conversoresuniversais.png', // Troque pelo seu print do Conversor
      linkLive: 'https://conversores-universais.vercel.app/',
      linkGithub: 'https://github.com/arturcatapano/conversores-universais'
    }
  ];

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 font-sans selection:bg-blue-500/30">
      
      {/* HEADER / HERO SECTION */}
      <header className="max-w-5xl mx-auto px-6 py-20 md:py-32">
        <div className="animate-fade-in-up">
          <p className="text-blue-400 font-mono mb-4 flex items-center gap-2">
            <Code size={18} /> Olá, meu nome é
          </p>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 tracking-tight">
            Artur.
          </h1>
          <h2 className="text-3xl md:text-5xl font-bold text-slate-400 mb-8 leading-tight">
            Construo soluções que otimizam rotinas.
          </h2>
          <p className="max-w-2xl text-lg text-slate-400 leading-relaxed mb-10">
            Sou estudante de Análise e Desenvolvimento de Sistemas e atuo na administração pública. 
            Utilizo a tecnologia como ferramenta para desburocratizar processos, transformando regras 
            de negócio em aplicações web eficientes, escaláveis e focadas na experiência do usuário.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <a href="#projetos" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition flex items-center gap-2">
              Ver Projetos <ChevronRight size={18} />
            </a>
            <a href="https://github.com/arturcatapano" target="_blank" rel="noreferrer" className="bg-slate-800 hover:bg-slate-700 text-white px-6 py-3 rounded-lg font-medium transition flex items-center gap-2 border border-slate-700">
              <Github size={18} /> GitHub
            </a>
            <a href="linkedin.com/in/arturcatapano-desenvolvedor-front-end" target="_blank" rel="noreferrer" className="bg-slate-800 hover:bg-slate-700 text-white px-6 py-3 rounded-lg font-medium transition flex items-center gap-2 border border-slate-700">
              <Linkedin size={18} /> LinkedIn
            </a>
          </div>
        </div>
      </header>

      {/* PROJETOS SECTION */}
      <section id="projetos" className="bg-slate-800/50 py-20 border-t border-slate-800">
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex items-center gap-4 mb-12">
            <h3 className="text-3xl font-bold text-white">Alguns Projetos</h3>
            <div className="h-px bg-slate-700 flex-1"></div>
          </div>

          <div className="grid gap-12">
            {projetos.map((projeto) => (
              <div key={projeto.id} className="grid md:grid-cols-2 gap-8 items-center bg-slate-800/30 p-6 md:p-8 rounded-2xl border border-slate-700/50 hover:border-blue-500/30 transition duration-300">
                
                {/* Imagem do Projeto */}
                <div className="rounded-xl overflow-hidden border border-slate-700 shadow-2xl relative group">
                  <div className="absolute inset-0 bg-blue-900/20 group-hover:bg-transparent transition duration-300 z-10"></div>
                  <img src={projeto.imagem} alt={projeto.titulo} className="w-full h-auto object-cover grayscale group-hover:grayscale-0 transition duration-500" />
                </div>

                {/* Info do Projeto */}
                <div>
                  <h4 className="text-2xl font-bold text-white mb-4">{projeto.titulo}</h4>
                  <p className="text-slate-400 mb-6 leading-relaxed">{projeto.descricao}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-8">
                    {projeto.stack.map((tech, idx) => (
                      <span key={idx} className="bg-blue-900/30 text-blue-300 border border-blue-800/50 px-3 py-1 rounded-full text-xs font-mono">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-4">
                    {projeto.linkLive !== '#' && (
                      <a href={projeto.linkLive} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded transition">
                        <ExternalLink size={16} /> Acessar Sistema
                      </a>
                    )}
                    <a href={projeto.linkGithub} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-white transition">
                      <Github size={16} /> Ver Código
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-8 text-center border-t border-slate-800 mt-12">
        <p className="text-slate-500 text-sm font-mono flex items-center justify-center gap-2">
          Desenvolvido com <Code size={14} className="text-blue-400"/> por Artur Catapano
        </p>
      </footer>
    </div>
  );
}