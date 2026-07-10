import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, User, Cpu, Code2, Calendar, 
  GraduationCap, Award, Trophy, Settings, Eye, ChevronLeft, ChevronRight
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

interface SidebarProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, setIsOpen }) => {
  const { portfolio } = usePortfolio();

  const menuItems = [
    { path: '/dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { path: '/editor/profile', label: 'Profile Editor', icon: <User size={20} /> },
    { path: '/editor/skills', label: 'Skills', icon: <Cpu size={20} /> },
    { path: '/editor/projects', label: 'Projects', icon: <Code2 size={20} /> },
    { path: '/editor/experience', label: 'Experience', icon: <Calendar size={20} /> },
    { path: '/editor/education', label: 'Education', icon: <GraduationCap size={20} /> },
    { path: '/editor/certificates', label: 'Certificates', icon: <Award size={20} /> },
    { path: '/editor/achievements', label: 'Achievements', icon: <Trophy size={20} /> },
    { path: '/editor/settings', label: 'Theme Settings', icon: <Settings size={20} /> },
  ];

  // Calculate completion percentage
  const calculateCompletion = () => {
    let score = 0;
    const total = 7;

    if (portfolio.profile.name && portfolio.profile.headline && portfolio.profile.about) score += 1;
    if (portfolio.skills.length > 0) score += 1;
    if (portfolio.projects.length > 0) score += 1;
    if (portfolio.experience.length > 0) score += 1;
    if (portfolio.education.length > 0) score += 1;
    if (portfolio.certificates.length > 0) score += 1;
    if (portfolio.achievements.length > 0) score += 1;

    return Math.round((score / total) * 100);
  };

  const completion = calculateCompletion();

  const hoverColors = [
    'hover:bg-[#FF6B9E]', // Pink
    'hover:bg-[#5BC0EB]', // Blue
    'hover:bg-[#9B5DE5]', // Purple
    'hover:bg-[#6BCB77]', // Green
    'hover:bg-[#FFD93D]', // Yellow
  ];

  const activeShadows = [
    'shadow-[4px_4px_0px_0px_#5BC0EB]',
    'shadow-[4px_4px_0px_0px_#FF6B9E]',
    'shadow-[4px_4px_0px_0px_#9B5DE5]',
    'shadow-[4px_4px_0px_0px_#6BCB77]',
    'shadow-[4px_4px_0px_0px_#FFD93D]',
  ];

  return (
    <aside
      className={`
        fixed top-0 left-0 z-40 h-screen border-r-4 border-black bg-[#FFD93D] text-black dark:bg-[#1E1E1E] dark:text-white
        transition-all duration-300 flex flex-col justify-between
        ${isOpen ? 'w-72 translate-x-0' : 'w-20 -translate-x-full md:translate-x-0'}
      `}
    >
      {/* Upper Section */}
      <div className="flex flex-col flex-1 overflow-y-auto">
        {/* Brand Header */}
        <div className="p-6 border-b-4 border-black flex items-center justify-between bg-[#FFD93D] text-black dark:bg-[#252525] dark:text-white">
          {isOpen ? (
            <NavLink to="/" className="flex flex-col select-none group">
              <h1 className="text-3xl font-black italic tracking-tighter uppercase leading-none group-hover:text-[#FF6B9E] transition-colors">
                Portfolio<br/>Forge
              </h1>
            </NavLink>
          ) : (
            <NavLink to="/" className="mx-auto border-3 border-black p-1 bg-black text-[#FFD93D] font-mono text-xs rounded-md font-bold">
              PF
            </NavLink>
          )}

          {/* Toggle Button for desktop */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="hidden md:flex border-3 border-black p-1 bg-white hover:bg-[#FF6B9E] transition-colors rounded-md cursor-pointer text-black"
          >
            {isOpen ? <ChevronLeft size={16} className="stroke-[3]" /> : <ChevronRight size={16} className="stroke-[3]" />}
          </button>
        </div>

        {/* Menu Items */}
        <nav className="p-4 flex flex-col gap-3">
          {menuItems.map((item, index) => {
            const hColor = hoverColors[index % hoverColors.length];
            const aShadow = activeShadows[index % activeShadows.length];
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) => `
                  flex items-center gap-3.5 px-4 py-3 border-4 border-black font-heading font-bold text-sm tracking-wide uppercase
                  rounded-xl transition-all duration-150 cursor-pointer
                  ${isActive 
                    ? `bg-black text-white dark:bg-white dark:text-black -translate-y-1 ${aShadow}` 
                    : `bg-white text-black hover:-translate-y-0.5 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] ${hColor} dark:bg-[#252525] dark:text-white dark:hover:text-black`
                  }
                `}
              >
                <span className="shrink-0">{item.icon}</span>
                {isOpen && <span className="truncate">{item.label}</span>}
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Completion & Preview Footer */}
      <div className="p-5 border-t-4 border-black bg-white dark:bg-[#1E1E1E] flex flex-col gap-4">
        {isOpen ? (
          <div className="bg-[#6BCB77] text-black p-4 border-4 border-black rounded-[20px] shadow-[4px_4px_0px_0px_#000]">
            <p className="text-[10px] font-black uppercase mb-1 tracking-wider">Completion</p>
            <div className="h-4 bg-white border-2 border-black rounded-full overflow-hidden">
              <div
                className="h-full bg-black transition-all duration-500"
                style={{ width: `${completion}%` }}
              />
            </div>
          </div>
        ) : (
          <div className="mx-auto w-10 bg-white dark:bg-[#2D2D2D] border-3 border-black h-10 rounded-full overflow-hidden relative shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]" title={`CMS Completion: ${completion}%`}>
            <div
              className="absolute bottom-0 left-0 right-0 bg-[#6BCB77] border-t-2 border-black transition-all duration-500"
              style={{ height: `${completion}%` }}
            />
          </div>
        )}

        <NavLink
          to="/preview"
          className={({ isActive }) => `
            flex items-center gap-3 border-4 border-black font-heading font-bold text-sm tracking-wide uppercase
            shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] rounded-xl py-3 px-4 transition-all duration-150 cursor-pointer
            ${isActive 
              ? 'bg-[#6BCB77] text-black -translate-y-1 shadow-[5px_5px_0px_0px_rgba(0,0,0,1)]' 
              : 'bg-[#9B5DE5] text-white hover:bg-[#6BCB77] hover:text-black hover:-translate-y-0.5 hover:shadow-[5px_5px_0px_0px_rgba(0,0,0,1)]'
            }
            ${isOpen ? 'justify-start' : 'justify-center'}
          `}
        >
          <Eye size={20} className="shrink-0 stroke-[2.5]" />
          {isOpen && <span>Live Preview</span>}
        </NavLink>
      </div>
    </aside>
  );
};
