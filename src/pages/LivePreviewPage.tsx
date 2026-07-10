import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePortfolio } from '../context/PortfolioContext';
import { ArrowLeft, Grid, Terminal, Layout, Flame, Check } from 'lucide-react';
import { DefaultTemplate } from '../components/templates/DefaultTemplate';
import { TerminalTemplate } from '../components/templates/TerminalTemplate';
import { MinimalistTemplate } from '../components/templates/MinimalistTemplate';
import { ComicTemplate } from '../components/templates/ComicTemplate';

export const LivePreviewPage: React.FC = () => {
  const { portfolio, updateThemeSettings, addToast } = usePortfolio();
  const navigate = useNavigate();

  const { themeSettings } = portfolio;
  const currentTemplate = themeSettings.templateId || 'default';

  // Contact form state
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMsg, setContactMsg] = useState('');

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactEmail.trim() || !contactMsg.trim()) return;
    addToast(`Message from ${contactName} simulated successfully!`, 'success');
    setContactName('');
    setContactEmail('');
    setContactMsg('');
  };

  const contactForm = {
    contactName,
    contactEmail,
    contactMsg,
    setContactName,
    setContactEmail,
    setContactMsg,
    handleSendMessage
  };

  // Switch template from top bar
  const handleTemplateSwitch = (templateId: 'default' | 'retro-terminal' | 'bold-minimalist' | 'comic-pop') => {
    updateThemeSettings({ templateId });
    addToast(`Instantly compiled: switched to ${templateId === 'default' ? 'Stacked Grid' : templateId === 'retro-terminal' ? 'Hacker Terminal' : templateId === 'bold-minimalist' ? 'Swiss Poster' : 'Comic Pop'} layout!`, 'info');
  };

  const templates = [
    { id: 'default' as const, name: 'Stacked Grid', icon: Grid, color: 'hover:bg-[#FFD93D]' },
    { id: 'retro-terminal' as const, name: 'Hacker Terminal', icon: Terminal, color: 'hover:bg-[#6BCB77]' },
    { id: 'bold-minimalist' as const, name: 'Swiss Poster', icon: Layout, color: 'hover:bg-[#5BC0EB]' },
    { id: 'comic-pop' as const, name: 'Comic Pop', icon: Flame, color: 'hover:bg-[#FF6B9E]' }
  ];

  const sizeMap = {
    sm: 'text-sm font-mono tracking-tight',
    base: 'text-base font-sans leading-relaxed',
    lg: 'text-lg font-sans leading-relaxed',
  };
  const textClass = sizeMap[themeSettings.fontSize] || 'text-base font-sans';

  // Determine background color based on template
  const getPageBg = () => {
    if (themeSettings.isDarkMode) return 'bg-[#121212] text-white';
    if (currentTemplate === 'retro-terminal') return 'bg-[#060A0C] text-green-400';
    if (currentTemplate === 'bold-minimalist') return 'bg-white text-neutral-900';
    if (currentTemplate === 'comic-pop') return 'bg-[#FFFDF4] text-black';
    return 'bg-[#FFFDF4] text-black'; // default
  };

  return (
    <div className={`min-h-screen transition-colors duration-200 pb-20 ${getPageBg()} ${textClass}`}>
      
      {/* CMS Control Banner */}
      <div className="sticky top-0 z-50 bg-[#111111] text-white p-4 border-b-4 border-black flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex flex-col sm:flex-row items-center gap-3.5">
          <div className="flex items-center gap-2">
            <span className="border-2 border-white px-2 py-0.5 bg-white text-black font-mono text-xs font-bold rounded-md">LIVE PREVIEW</span>
            <span className="hidden sm:inline font-mono text-xs text-neutral-400">Instantly compiles updates. Try swapping layouts:</span>
          </div>

          {/* Quick template selector pills */}
          <div className="flex flex-wrap gap-1.5 bg-neutral-900 p-1 rounded-xl border border-neutral-800">
            {templates.map((tpl) => {
              const Icon = tpl.icon;
              const isSelected = currentTemplate === tpl.id;
              return (
                <button
                  key={tpl.id}
                  onClick={() => handleTemplateSwitch(tpl.id)}
                  className={`
                    px-2.5 py-1 rounded-lg font-heading font-bold text-[10px] uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer
                    ${isSelected 
                      ? 'bg-white text-black border-2 border-white' 
                      : `text-neutral-400 ${tpl.color} hover:text-black`
                    }
                  `}
                >
                  <Icon size={10} className={isSelected ? 'stroke-[3]' : ''} />
                  <span>{tpl.name}</span>
                  {isSelected && <Check size={8} className="stroke-[3]" />}
                </button>
              );
            })}
          </div>
        </div>

        <button
          onClick={() => navigate('/dashboard')}
          className="
            border-2 border-white px-4 py-1.5 bg-white text-black font-heading font-bold text-xs uppercase tracking-wide
            hover:bg-[#FFD93D] hover:border-[#FFD93D] transition-colors rounded-lg cursor-pointer flex items-center gap-2 shrink-0
          "
        >
          <ArrowLeft size={14} className="stroke-[2.5]" />
          <span>Back to CMS Editor</span>
        </button>
      </div>

      {/* Dynamic Template Rendering */}
      {currentTemplate === 'default' && <DefaultTemplate portfolio={portfolio} contactForm={contactForm} />}
      {currentTemplate === 'retro-terminal' && <TerminalTemplate portfolio={portfolio} contactForm={contactForm} />}
      {currentTemplate === 'bold-minimalist' && <MinimalistTemplate portfolio={portfolio} contactForm={contactForm} />}
      {currentTemplate === 'comic-pop' && <ComicTemplate portfolio={portfolio} contactForm={contactForm} />}

    </div>
  );
};
