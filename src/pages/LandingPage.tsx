import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, ArrowRight, Zap, Code2, Lock, ShieldCheck, Heart } from 'lucide-react';
import { Card, Button } from '../components/BrutalistUI';

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#FFFDF4] dark:bg-[#151515] dark:text-white relative overflow-hidden flex flex-col justify-between">
      {/* Animated Floating Shapes */}
      <div className="absolute top-12 left-10 w-24 h-24 bg-[#FF6B9E] rounded-full border-4 border-black -rotate-12 animate-bounce opacity-30 select-none pointer-events-none hidden md:block" />
      <div className="absolute bottom-20 right-12 w-28 h-28 bg-[#5BC0EB] border-4 border-black rotate-45 animate-pulse opacity-30 select-none pointer-events-none hidden md:block" />
      <div className="absolute top-1/3 right-1/4 w-16 h-16 bg-[#FFD93D] border-4 border-black rounded-xl -rotate-45 opacity-20 select-none pointer-events-none hidden md:block" />

      {/* Header */}
      <header className="border-b-4 border-black px-6 py-4 flex items-center justify-between bg-[#FFD93D] text-black">
        <div className="flex items-center gap-2 font-heading font-bold text-xl tracking-wider uppercase select-none">
          <span className="border-2 border-black px-2 py-0.5 bg-black text-[#FFD93D] font-mono text-xs rounded-md">PF</span>
          <span>PortfolioForge</span>
        </div>
        <Button color="black" onClick={() => navigate('/dashboard')} className="text-xs py-2 px-4 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
          Launch App
        </Button>
      </header>

      {/* Hero Section */}
      <main className="container mx-auto max-w-6xl px-6 py-12 md:py-20 flex flex-col gap-16 z-10 flex-1 justify-center">
        <div className="flex flex-col items-center text-center gap-8 max-w-4xl mx-auto">
          {/* Tag */}
          <div className="inline-flex items-center gap-2 bg-[#6BCB77] border-3 border-black text-black px-4 py-1.5 rounded-full font-heading font-bold text-xs uppercase tracking-wider shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
            <Sparkles size={14} />
            <span>NEO-BRUTALIST PORTFOLIO CMS</span>
          </div>

          {/* Headline */}
          <h1 className="font-heading font-bold text-4xl sm:text-6xl md:text-7xl tracking-tighter uppercase leading-none text-black dark:text-white drop-shadow-[4px_4px_0px_#FFD93D]">
            Forge Your Dev Brand <br className="hidden md:block" />
            <span className="text-[#FF6B9E]">With Raw Attitude.</span>
          </h1>

          {/* Description */}
          <p className="font-mono text-base md:text-lg text-neutral-700 dark:text-neutral-300 max-w-2xl">
            A beautiful, loud, high-impact Portfolio CMS for developers who hate boring templates. Edit your biography, log skills, draft projects, and watch your portfolio compile instantly!
          </p>

          {/* Call to Actions */}
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <Button
              color="yellow"
              onClick={() => navigate('/dashboard')}
              className="flex items-center justify-center gap-2 text-lg px-8 py-4 w-full sm:w-auto"
            >
              <span>Build Portfolio</span>
              <ArrowRight size={18} className="stroke-[3]" />
            </Button>
            <Button
              color="white"
              onClick={() => navigate('/preview')}
              className="flex items-center justify-center gap-2 text-lg px-8 py-4 w-full sm:w-auto"
            >
              <span>View Sample Portfolio</span>
            </Button>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card color="blue" hoverRotate className="flex flex-col gap-4">
            <div className="border-3 border-black p-2 bg-black text-white w-fit rounded-lg shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <Zap size={22} className="stroke-[3]" />
            </div>
            <h3 className="font-heading font-bold text-xl uppercase tracking-wide">Real-time Compiler</h3>
            <p className="font-mono text-sm text-neutral-800">
              Change your profile picture, adjust a skill slide level, or add educational records and view them render on a responsive canvas in real-time.
            </p>
          </Card>

          <Card color="pink" hoverRotate className="flex flex-col gap-4">
            <div className="border-3 border-black p-2 bg-black text-white w-fit rounded-lg shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <Code2 size={22} className="stroke-[3]" />
            </div>
            <h3 className="font-heading font-bold text-xl uppercase tracking-wide text-white">Full Modular Sections</h3>
            <p className="font-mono text-sm text-pink-50">
              CRUD panels for Profile Bio, Skill Progress-levels, Projects, Professional Timeline Milestones, Certificate Badges, and achievements.
            </p>
          </Card>

          <Card color="green" hoverRotate className="flex flex-col gap-4">
            <div className="border-3 border-black p-2 bg-black text-white w-fit rounded-lg shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <Lock size={22} className="stroke-[3]" />
            </div>
            <h3 className="font-heading font-bold text-xl uppercase tracking-wide">100% Client-Side</h3>
            <p className="font-mono text-sm text-neutral-800">
              Completely powered by localStorage. Autosaves your inputs safely to your browser. Absolute privacy, absolutely no signup walls!
            </p>
          </Card>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t-4 border-black py-8 bg-black text-white px-6 mt-12">
        <div className="container mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 font-heading font-bold text-sm tracking-wide uppercase">
            <span className="border border-white px-1.5 py-0.5 text-xs bg-white text-black font-mono rounded-md">PF</span>
            <span>PortfolioForge CMS</span>
          </div>
          <p className="font-mono text-xs text-neutral-400 flex items-center gap-1.5">
            Crafted in raw Neo-Brutalist fashion using <Heart size={12} className="text-[#FF6B9E] fill-[#FF6B9E]" /> & React 19
          </p>
        </div>
      </footer>
    </div>
  );
};
