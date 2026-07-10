import React from 'react';
import { Menu, Sun, Moon, RefreshCw, Save, CheckCircle2, Undo2, Redo2 } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

interface NavbarProps {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ sidebarOpen, setSidebarOpen }) => {
  const { portfolio, isSaving, updateThemeSettings, resetToDefault, confirm, undo, redo, canUndo, canRedo } = usePortfolio();

  const toggleDarkMode = () => {
    updateThemeSettings({ isDarkMode: !portfolio.themeSettings.isDarkMode });
  };

  const handleReset = () => {
    confirm({
      title: 'Reset Portfolio Data?',
      message: 'This will revert all your customized profile settings, skills, and projects back to the original template defaults. This action cannot be undone!',
      onConfirm: () => {
        resetToDefault();
      },
    });
  };

  return (
    <header className="sticky top-0 right-0 z-30 h-20 border-b-4 border-black bg-white dark:bg-[#1E1E1E] dark:text-white flex items-center justify-between px-8">
      {/* Mobile Menu & Active View */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="md:hidden border-4 border-black p-2 bg-white text-black hover:bg-[#FFD93D] active:translate-y-[1px] rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] cursor-pointer"
        >
          <Menu size={20} />
        </button>

        {/* Current status info */}
        <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase bg-black text-white dark:bg-white dark:text-black px-3 py-1.5 rounded-md border-3 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
          {isSaving ? (
            <>
              <RefreshCw size={12} className="animate-spin text-[#FFD93D]" />
              <span>Autosaving...</span>
            </>
          ) : (
            <>
              <CheckCircle2 size={12} className="text-[#6BCB77]" />
              <span>Sync Live</span>
            </>
          )}
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex items-center gap-3">
        {/* Undo Button */}
        <button
          onClick={undo}
          disabled={!canUndo}
          className={`
            border-4 border-black p-2 rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer
            ${canUndo 
              ? 'bg-white text-black hover:-translate-y-[1px] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-y-[1px] active:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]' 
              : 'bg-neutral-100 text-neutral-400 border-neutral-300 shadow-none cursor-not-allowed dark:bg-[#2A2A2A] dark:text-neutral-600 dark:border-neutral-800'
            }
          `}
          title="Undo last change (Ctrl + Z)"
        >
          <Undo2 size={16} className="stroke-[2.5]" />
          <span className="hidden sm:inline font-heading font-bold text-xs uppercase">Undo</span>
        </button>

        {/* Redo Button */}
        <button
          onClick={redo}
          disabled={!canRedo}
          className={`
            border-4 border-black p-2 rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer mr-2
            ${canRedo 
              ? 'bg-white text-black hover:-translate-y-[1px] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-y-[1px] active:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]' 
              : 'bg-neutral-100 text-neutral-400 border-neutral-300 shadow-none cursor-not-allowed dark:bg-[#2A2A2A] dark:text-neutral-600 dark:border-neutral-800'
            }
          `}
          title="Redo undone change (Ctrl + Y or Ctrl + Shift + Z)"
        >
          <Redo2 size={16} className="stroke-[2.5]" />
          <span className="hidden sm:inline font-heading font-bold text-xs uppercase">Redo</span>
        </button>

        {/* Reset button */}
        <button
          onClick={handleReset}
          className="
            hidden sm:flex items-center gap-2 border-4 border-black px-4 py-2 bg-[#FF6B9E] text-white font-heading font-bold text-xs uppercase tracking-wider
            shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] active:translate-y-[1px] active:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]
            hover:-translate-y-[1px] hover:shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] transition-all rounded-xl cursor-pointer
          "
          title="Reset CMS to defaults"
        >
          <RefreshCw size={14} />
          <span>Reset CMS</span>
        </button>

        {/* Theme Switcher Button */}
        <button
          onClick={toggleDarkMode}
          className="
            border-4 border-black p-2 bg-white text-black dark:bg-[#2A2A2A] dark:text-white
            shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] active:translate-y-[1px] active:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]
            hover:-translate-y-[1px] hover:shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] transition-all rounded-xl cursor-pointer
          "
          title={portfolio.themeSettings.isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        >
          {portfolio.themeSettings.isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        {/* Quick Save Indicator Button */}
        <div className="hidden lg:flex items-center gap-1 bg-[#EAEAEA] dark:bg-[#1E1E1E] border-3 border-black p-2 rounded-lg font-mono text-[10px] text-neutral-800 dark:text-neutral-300 font-bold uppercase shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
          <span>Ctrl + S</span>
        </div>
      </div>
    </header>
  );
};
