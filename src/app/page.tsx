import React from 'react';
import { Mail, Code2, Database, ArrowRight } from 'lucide-react';

const GitHubIcon = () => (
  <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="20" width="20" xmlns="http://www.w3.org/2000/svg">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
  </svg>
);

export default function Portfolio() {
  return (
    <div className="bg-navy min-h-screen text-slate font-sans selection:bg-mint selection:text-navy overflow-x-hidden">
      {/* 1. Navigation Header */}
      <nav className="fixed top-0 w-full z-50 bg-navy/80 backdrop-blur-xl border-b border-white/5 px-6 md:px-16 py-5 flex justify-between items-center">
        <div className="text-mint font-mono font-bold text-2xl tracking-tighter cursor-default">GR.</div>
        <div className="hidden md:flex gap-10 items-center text-[11px] font-mono uppercase tracking-widest">
          <a href="#about" className="text-white hover:text-mint transition-all">01. About</a>
          <a href="#projects" className="text-white hover:text-mint transition-all">02. Projects</a>
          <a href="#contact" className="text-white hover:text-mint transition-all">03. Contact</a>
          <a href="mailto:raogirish29@gmail.com" className="border border-mint text-mint px-5 py-2.5 rounded-sm hover:bg-mint/10 transition-all font-bold">Connect</a>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-6 md:px-12">
        {/* 2. Hero Component */}
        <section id="about" className="min-h-screen flex flex-col justify-center">
          <p className="text-mint font-mono mb-6 text-sm tracking-[0.3em]">FULL-STACK DEVELOPER</p>
          <h1 className="text-5xl md:text-8xl font-bold text-white mb-4 leading-tight">Girish Rao.</h1>
          <h2 className="text-3xl md:text-6xl font-bold text-slate/50 mb-10">Engineering web solutions.</h2>
          <p className="max-w-lg text-lg text-slate/80 leading-relaxed mb-12">
            Third-year Computer Science student specializing in Java Backend architecture and dynamic MERN stack applications. Focused on developing highly interactive and deployed systems.
          </p>
          <a href="#projects" className="group flex items-center gap-3 w-fit border-2 border-mint text-mint px-10 py-5 rounded-sm font-mono text-sm uppercase tracking-widest hover:bg-mint/10 transition-all">
            View Project Deployments <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
          </a>
        </section>

        {/* 3. Featured Projects Grid */}
        <section id="projects" className="py-32">
          <div className="flex items-center gap-6 mb-16">
            <h2 className="text-3xl font-bold text-white"><span className="text-mint font-mono text-xl mr-3">02.</span> Production Portfolio</h2>
            <div className="h-[1px] bg-white/10 flex-grow"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Project Card 1 */}
            <div className="group relative bg-navyLight p-10 rounded-2xl border border-white/5 hover:border-mint/20 hover:shadow-[0_20px_50px_rgba(10,25,47,0.5)] transition-all duration-500">
              <div className="flex justify-between items-center mb-10">
                <div className="p-4 bg-navy rounded-xl text-mint ring-1 ring-white/5"><Code2 size={36} /></div>
                <a href="https://github.com/girish240605/MERN-Booking-App.git" target="_blank" rel="noreferrer" className="text-slate hover:text-mint transition-transform hover:scale-125">
                  <GitHubIcon />
                </a>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-mint transition-all">MERN Booking App</h3>
              <p className="text-slate leading-relaxed mb-8">A production-ready reservation system utilizing MongoDB for flexible schema tracking and optimized via Vite for high-speed client rendering.</p>
              <div className="flex flex-wrap gap-3 font-mono text-[10px] text-mint/60 uppercase tracking-tighter">
                <span className="bg-navy px-3 py-1 rounded-full">React</span>
                <span className="bg-navy px-3 py-1 rounded-full">Node.js</span>
                <span className="bg-navy px-3 py-1 rounded-full">MongoDB</span>
              </div>
            </div>

            {/* Project Card 2 */}
            <div className="group relative bg-navyLight p-10 rounded-2xl border border-white/5 hover:border-mint/20 hover:shadow-[0_20px_50px_rgba(10,25,47,0.5)] transition-all duration-500">
              <div className="flex justify-between items-center mb-10">
                <div className="p-4 bg-navy rounded-xl text-mint ring-1 ring-white/5"><Database size={36} /></div>
                <a href="https://github.com/girish240605/Parking-Slot.git" target="_blank" rel="noreferrer" className="text-slate hover:text-mint transition-transform hover:scale-125">
                  <GitHubIcon />
                </a>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-mint transition-all">Parking Slot System</h3>
              <p className="text-slate leading-relaxed mb-8">An enterprise-level Java application utilizing strict MVC design patterns to handle real-time database state changes for parking management.</p>
              <div className="flex flex-wrap gap-3 font-mono text-[10px] text-mint/60 uppercase tracking-tighter">
                <span className="bg-navy px-3 py-1 rounded-full">Java</span>
                <span className="bg-navy px-3 py-1 rounded-full">JSP</span>
                <span className="bg-navy px-3 py-1 rounded-full">SQL</span>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Interactive Call To Action */}
        <section id="contact" className="py-40 text-center">
          <div className="bg-navyLight/40 py-20 px-10 rounded-3xl border border-white/5">
            <p className="text-mint font-mono mb-6 uppercase tracking-[0.4em] text-xs">Let's Connect</p>
            <h2 className="text-5xl md:text-7xl font-bold text-white mb-8">Start A Project?</h2>
            <p className="max-w-md mx-auto text-slate mb-12 text-lg">My inbox is always open. Whether you want to discuss full-stack engineering or internship tracks, let's chat.</p>
            <a href="mailto:raogirish29@gmail.com" className="bg-mint text-navy px-12 py-5 rounded-sm font-bold uppercase tracking-widest hover:bg-white hover:text-navy transition-all shadow-[0_10px_30px_-10px_rgba(100,255,218,0.3)]">
              Ping My Inbox
            </a>
          </div>
        </section>
      </main>

      <footer className="py-12 border-t border-white/5 text-center text-[10px] font-mono text-slate/30 uppercase tracking-[0.5em]">
        Girish Rao &copy; 2026 | Advanced Frontend Track
      </footer>
    </div>
  );
}