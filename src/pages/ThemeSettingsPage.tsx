import React from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { Card, Button, Select } from '../components/BrutalistUI';
import { Settings, Eye, Sliders, Palette, Type, Shield, Sparkles, Layout, Terminal, Grid, Flame } from 'lucide-react';

export const ThemeSettingsPage: React.FC = () => {
  const { portfolio, updateThemeSettings, addToast } = usePortfolio();
  const { themeSettings } = portfolio;
  const currentTemplate = themeSettings.templateId || 'default';

  const accentColors = [
    { code: '#FFD93D', name: 'Yellow', label: 'bg-[#FFD93D] text-black' },
    { code: '#FF6B9E', name: 'Pink', label: 'bg-[#FF6B9E] text-white' },
    { code: '#5BC0EB', name: 'Blue', label: 'bg-[#5BC0EB] text-black' },
    { code: '#6BCB77', name: 'Green', label: 'bg-[#6BCB77] text-black' },
    { code: '#9B5DE5', name: 'Purple', label: 'bg-[#9B5DE5] text-white' },
    { code: '#FFFFFF', name: 'White', label: 'bg-white text-black border border-neutral-300' },
    { code: '#000000', name: 'Black', label: 'bg-black text-white dark:bg-white dark:text-black' },
  ];

  const templatesList = [
    {
      id: 'default' as const,
      name: 'Default Stacked Grid',
      desc: 'Classic Neo-Brutalist structure with balanced grid blocks, heavy shadows, and stacked card rhythms.',
      color: 'bg-[#FFD93D]',
      icon: Grid
    },
    {
      id: 'retro-terminal' as const,
      name: 'Retro Coder Terminal',
      desc: 'Interactive monospace dashboard designed as a developer command terminal with a files tree and output shell.',
      color: 'bg-[#6BCB77]',
      icon: Terminal
    },
    {
      id: 'bold-minimalist' as const,
      name: 'Swiss Bold Poster',
      desc: 'High-contrast asymmetrical grid system utilizing stark off-whites, bold fonts, and thin clean layout guides.',
      color: 'bg-[#5BC0EB]',
      icon: Layout
    },
    {
      id: 'comic-pop' as const,
      name: 'Comic Pop Explosion',
      desc: 'Playful cartoon styling, speech bubble highlights, hand-drawn skewed angles, and bright clashing layers.',
      color: 'bg-[#FF6B9E]',
      icon: Flame
    },
  ];

  const handleTemplateSelect = (templateId: typeof themeSettings.templateId) => {
    updateThemeSettings({ templateId });
    addToast(`Layout updated to ${templateId === 'default' ? 'Stacked Grid' : templateId === 'retro-terminal' ? 'Hacker Terminal' : templateId === 'bold-minimalist' ? 'Swiss Poster' : 'Comic Pop'}!`, "success");
  };

  const handleColorSelect = (code: string) => {
    updateThemeSettings({ accentColor: code });
    addToast(`Accent Color updated to ${code}!`, "success");
  };

  const handleRadiusSelect = (radius: typeof themeSettings.cardRadius) => {
    updateThemeSettings({ cardRadius: radius });
    addToast(`Card corners updated to ${radius}!`, "success");
  };

  const handleSizeSelect = (size: typeof themeSettings.fontSize) => {
    updateThemeSettings({ fontSize: size });
    addToast(`Base Typography updated to ${size}!`, "success");
  };

  const handleSpeedSelect = (speed: typeof themeSettings.animationSpeed) => {
    updateThemeSettings({ animationSpeed: speed });
    addToast(`Transitions updated to ${speed}!`, "success");
  };

  const toggleDarkMode = () => {
    updateThemeSettings({ isDarkMode: !themeSettings.isDarkMode });
    addToast(`Switched to ${!themeSettings.isDarkMode ? 'Dark' : 'Light'} Mode!`, "info");
  };

  // Convert settings back to preview classes
  const radiusMap = {
    none: 'rounded-none',
    sm: 'rounded-sm',
    md: 'rounded-md',
    lg: 'rounded-lg',
    xl: 'rounded-[20px]',
  };
  const sizeMap = {
    sm: 'text-sm font-mono',
    base: 'text-base font-sans',
    lg: 'text-lg font-sans font-medium',
  };

  return (
    <div className="flex flex-col gap-8 p-6 max-w-5xl mx-auto">
      {/* Title Header */}
      <div className="flex flex-col gap-1 border-b-4 border-black pb-4">
        <h1 className="font-heading font-bold text-3xl sm:text-4xl uppercase tracking-wide">
          Brutalist Style Settings
        </h1>
        <p className="font-mono text-sm text-neutral-600 dark:text-neutral-400">
          Fine-tune the theme parameters of your live public-facing developer portfolio.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Settings Form Controls */}
        <div className="flex flex-col gap-6">
          <Card className="flex flex-col gap-5">
            <h3 className="font-heading font-bold text-lg uppercase border-b-2 border-black pb-2 flex items-center gap-2">
              <Palette size={18} className="stroke-[3]" />
              <span>Accent & Mode Colorways</span>
            </h3>

            {/* Dark mode card */}
            <div className="flex items-center justify-between border-2 border-black p-4 rounded-xl bg-neutral-50 dark:bg-[#1E1E1E]">
              <div className="flex flex-col gap-0.5">
                <span className="font-heading font-bold text-sm uppercase">Active Mode Preference</span>
                <span className="font-mono text-xs text-neutral-500">Toggle dark vs light theme context</span>
              </div>
              <button
                onClick={toggleDarkMode}
                className="border-3 border-black px-4 py-2 bg-black text-white dark:bg-white dark:text-black font-heading font-bold text-xs uppercase tracking-wide rounded-lg cursor-pointer"
              >
                {themeSettings.isDarkMode ? 'Go Light Mode' : 'Go Dark Mode'}
              </button>
            </div>

            {/* Colors array */}
            <div className="flex flex-col gap-2.5">
              <span className="font-heading font-bold text-sm uppercase">Accent Branding Tone</span>
              <div className="flex flex-wrap gap-2.5">
                {accentColors.map((color) => (
                  <button
                    key={color.code}
                    onClick={() => handleColorSelect(color.code)}
                    className={`
                      w-11 h-11 rounded-xl border-3 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]
                      hover:scale-105 active:translate-y-[1px] transition-all cursor-pointer relative
                      ${color.label}
                    `}
                    title={color.name}
                  >
                    {themeSettings.accentColor === color.code && (
                      <span className="absolute inset-0 flex items-center justify-center font-mono font-bold text-lg leading-none">
                        ✓
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </Card>

          {/* Structural templates selection card */}
          <Card className="flex flex-col gap-5">
            <h3 className="font-heading font-bold text-lg uppercase border-b-2 border-black pb-2 flex items-center gap-2">
              <Layout size={18} className="stroke-[3]" />
              <span>Structural Portfolio Layouts</span>
            </h3>

            <div className="flex flex-col gap-3">
              {templatesList.map((tpl) => {
                const IconComp = tpl.icon;
                const isSelected = currentTemplate === tpl.id;
                return (
                  <button
                    key={tpl.id}
                    onClick={() => handleTemplateSelect(tpl.id)}
                    className={`
                      border-3 border-black p-4 rounded-xl text-left cursor-pointer transition-all flex items-start gap-4
                      shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-[1px] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]
                      active:translate-y-[1px]
                      ${isSelected 
                        ? 'bg-[#FFD93D]/25 dark:bg-[#FFD93D]/10 border-4 border-black ring-4 ring-[#FFD93D]/30' 
                        : 'bg-white dark:bg-[#1E1E1E] hover:bg-neutral-50 dark:hover:bg-neutral-800'
                      }
                    `}
                  >
                    <div className={`p-2 rounded-lg border-2 border-black ${tpl.color} text-black shrink-0`}>
                      <IconComp size={18} className="stroke-[2.5]" />
                    </div>
                    <div className="flex flex-col gap-0.5">
                      <div className="flex items-center gap-2">
                        <span className="font-heading font-black text-sm uppercase text-black dark:text-white">
                          {tpl.name}
                        </span>
                        {isSelected && (
                          <span className="border border-black bg-black text-white dark:bg-white dark:text-black font-mono text-[8px] font-bold px-1.5 py-0.5 uppercase rounded">
                            ACTIVE
                          </span>
                        )}
                      </div>
                      <p className="font-mono text-[10px] text-neutral-500 dark:text-neutral-400 leading-normal">
                        {tpl.desc}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </Card>

          <Card className="flex flex-col gap-5">
            <h3 className="font-heading font-bold text-lg uppercase border-b-2 border-black pb-2 flex items-center gap-2">
              <Sliders size={18} className="stroke-[3]" />
              <span>Layout & Animation Dynamics</span>
            </h3>

            {/* Radius Selection */}
            <div className="flex flex-col gap-2">
              <span className="font-heading font-bold text-sm uppercase">Corner Brutalist Radius</span>
              <div className="grid grid-cols-5 gap-2 font-heading font-bold text-xs uppercase">
                {(['none', 'sm', 'md', 'lg', 'xl'] as const).map((r) => (
                  <button
                    key={r}
                    onClick={() => handleRadiusSelect(r)}
                    className={`
                      border-2 border-black py-2.5 rounded-lg text-center cursor-pointer transition-all
                      ${themeSettings.cardRadius === r 
                        ? 'bg-black text-white' 
                        : 'bg-white text-black dark:bg-[#1E1E1E] dark:text-white hover:bg-neutral-50'
                      }
                    `}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            {/* Font Size Selection */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Select
                label="Base Typography Scale"
                value={themeSettings.fontSize}
                onChange={(e) => handleSizeSelect(e.target.value as typeof themeSettings.fontSize)}
                options={[
                  { value: 'sm', label: 'Compact / Mono (Small)' },
                  { value: 'base', label: 'Standard Inter (Medium)' },
                  { value: 'lg', label: 'Slightly Generous (Large)' },
                ]}
              />

              <Select
                label="Transition Velocities"
                value={themeSettings.animationSpeed}
                onChange={(e) => handleSpeedSelect(e.target.value as typeof themeSettings.animationSpeed)}
                options={[
                  { value: 'slow', label: 'Cinematic Slate (Slow)' },
                  { value: 'normal', label: 'Tactile Bounce (Medium)' },
                  { value: 'fast', label: 'Snappy Warp (Fast)' },
                ]}
              />
            </div>
          </Card>
        </div>

        {/* Live Playground Preview Widget */}
        <div className="flex flex-col gap-6">
          <Card className="flex flex-col gap-5 sticky top-24 bg-neutral-50 dark:bg-[#1A1A1A]">
            <div className="flex justify-between items-center border-b-2 border-black pb-2">
              <span className="font-heading font-bold text-sm uppercase tracking-wider flex items-center gap-2">
                <Eye size={16} />
                <span>Immediate View Sample</span>
              </span>
              <span className="font-mono text-[10px] font-bold border border-black px-1.5 py-0.5 bg-black text-white rounded">
                LIVE COMPILING
              </span>
            </div>

            {/* Visual Example Card using settings */}
            <div
              className={`
                border-4 border-black p-6 
                shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] dark:shadow-[6px_6px_0px_0px_rgba(255,255,255,0.15)]
                ${radiusMap[themeSettings.cardRadius]}
                transition-all duration-300 bg-white dark:bg-[#252525] dark:text-white
              `}
            >
              <div className="flex justify-between items-start border-b border-black/10 pb-3 mb-3">
                <div className="flex flex-col">
                  <h4 className="font-heading font-bold text-xl uppercase tracking-tight text-black dark:text-white">
                    Alex Brutal
                  </h4>
                  <span className="font-mono text-xs font-bold text-[#FF6B9E]">Creative Developer</span>
                </div>
                <div
                  style={{ backgroundColor: themeSettings.accentColor }}
                  className="w-10 h-10 rounded-full border-2 border-black flex items-center justify-center text-black"
                >
                  <Sparkles size={16} className="animate-pulse" />
                </div>
              </div>

              {/* Sample Paragraph with typography change */}
              <p className={`text-neutral-700 dark:text-neutral-300 ${sizeMap[themeSettings.fontSize]}`}>
                "This sample block immediately displays your font scaling selections, corner radiuses, and active color values. Edit anything on the left to see this card update!"
              </p>

              {/* Buttons with radius and speed changes */}
              <div className="flex gap-2.5 mt-5 font-heading font-bold text-xs uppercase tracking-wider">
                <button
                  style={{ backgroundColor: themeSettings.accentColor }}
                  className={`
                    border-3 border-black px-4 py-2.5 text-black font-heading font-bold rounded-lg
                    shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-y-[1px]
                    hover:-translate-y-[1px] hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]
                    ${radiusMap[themeSettings.cardRadius]}
                    transition-all
                  `}
                  title="Hover animation preview"
                >
                  Branding Action
                </button>
                <button
                  className={`
                    border-3 border-black px-4 py-2.5 bg-white text-black dark:bg-[#333333] dark:text-white font-heading font-bold rounded-lg
                    shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]
                    ${radiusMap[themeSettings.cardRadius]}
                    transition-all
                  `}
                >
                  Sub-Action
                </button>
              </div>
            </div>

            {/* Specs read-out */}
            <div className="border border-black p-3 rounded-lg bg-white dark:bg-[#252525] font-mono text-[10px] text-neutral-500 dark:text-neutral-400 flex flex-col gap-1">
              <div>ACCENT: <span className="font-bold text-black dark:text-white">{themeSettings.accentColor}</span></div>
              <div>RADIUS: <span className="font-bold text-black dark:text-white">{themeSettings.cardRadius} ({radiusMap[themeSettings.cardRadius]})</span></div>
              <div>TYPO SCALE: <span className="font-bold text-black dark:text-white">{themeSettings.fontSize}</span></div>
              <div>TRANSITIONS: <span className="font-bold text-black dark:text-white">{themeSettings.animationSpeed}</span></div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
