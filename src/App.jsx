import React from 'react';
import { Sidebar } from './components/Sidebar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Resume } from './components/Resume';
import { Services } from './components/Services';
import { Portfolio } from './components/Portfolio';
import { Contact } from './components/Contact';

export default function App() {
  return (
    <div className="font-sans selection:bg-accent-main/30 selection:text-accent-main">
      <Sidebar />
      <main>
        <div id="home">
          <Hero />
        </div>
        <div id="sobre">
          <About />
        </div>
        <div id="resumo">
          <Resume />
        </div>
        <div id="serviços">
          <Services />
        </div>
        <div id="portfólio">
          <Portfolio />
        </div>
        <div id="contato">
          <Contact />
        </div>
      </main>
    </div>
  );
}