import React from 'react';
import { motion } from 'motion/react';
import { usePortfolio } from '../context/PortfolioContext';

// Standard brutalist colors
export const BRUTAL_COLORS = {
  yellow: 'bg-[#FFD93D] text-black',
  pink: 'bg-[#FF6B9E] text-white',
  blue: 'bg-[#5BC0EB] text-black',
  green: 'bg-[#6BCB77] text-black',
  purple: 'bg-[#9B5DE5] text-white',
  white: 'bg-white text-black dark:bg-[#1E1E1E] dark:text-white',
  black: 'bg-black text-white dark:bg-white dark:text-black',
};

export type BrutalColor = keyof typeof BRUTAL_COLORS;

// Card Component
export const Card: React.FC<{
  children: React.ReactNode;
  color?: BrutalColor;
  className?: string;
  hoverRotate?: boolean;
  onClick?: () => void;
  id?: string;
}> = ({ children, color = 'white', className = '', hoverRotate = false, onClick, id }) => {
  const { portfolio } = usePortfolio();
  const radiusMap = {
    none: 'rounded-none',
    sm: 'rounded-sm',
    md: 'rounded-md',
    lg: 'rounded-lg',
    xl: 'rounded-[20px]',
  };
  const radiusClass = radiusMap[portfolio.themeSettings.cardRadius] || 'rounded-[20px]';

  const handleClick = onClick ? { onClick } : {};

  return (
    <div
      id={id}
      className={`
        border-4 border-black p-6 
        ${BRUTAL_COLORS[color]} 
        shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] dark:shadow-[8px_8px_0px_0px_rgba(255,255,255,0.15)]
        ${radiusClass}
        ${hoverRotate ? 'hover:-rotate-1 hover:scale-[1.01] hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] dark:hover:shadow-[12px_12px_0px_0px_rgba(255,255,255,0.25)] transition-all duration-200' : ''}
        ${onClick ? 'cursor-pointer' : ''}
        ${className}
      `}
      {...handleClick}
    >
      {children}
    </div>
  );
};

// Button Component
export const Button: React.FC<{
  children: React.ReactNode;
  color?: BrutalColor;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
  disabled?: boolean;
  id?: string;
}> = ({ children, color = 'yellow', onClick, type = 'button', className = '', disabled = false, id }) => {
  const { portfolio } = usePortfolio();
  const radiusMap = {
    none: 'rounded-none',
    sm: 'rounded-sm',
    md: 'rounded-md',
    lg: 'rounded-lg',
    xl: 'rounded-[20px]',
  };
  const radiusClass = radiusMap[portfolio.themeSettings.cardRadius] || 'rounded-[20px]';

  return (
    <button
      id={id}
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        border-4 border-black px-5 py-3 
        font-heading font-bold text-base tracking-wider uppercase
        ${BRUTAL_COLORS[color]}
        shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.15)]
        ${radiusClass}
        active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]
        hover:-translate-y-[2px] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]
        transition-all duration-150
        disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none
        cursor-pointer select-none
        ${className}
      `}
    >
      {children}
    </button>
  );
};

// Input Component
export const Input: React.FC<React.InputHTMLAttributes<HTMLInputElement> & { label?: string; id?: string }> = ({
  label,
  id,
  className = '',
  ...props
}) => {
  const { portfolio } = usePortfolio();
  const radiusMap = {
    none: 'rounded-none',
    sm: 'rounded-sm',
    md: 'rounded-md',
    lg: 'rounded-lg',
    xl: 'rounded-[12px]', // slightly smaller radius for form elements to look balanced
  };
  const radiusClass = radiusMap[portfolio.themeSettings.cardRadius] || 'rounded-[12px]';

  return (
    <div className="flex flex-col gap-2 w-full">
      {label && (
        <label htmlFor={id} className="font-heading font-bold text-sm tracking-wide uppercase text-neutral-800 dark:text-neutral-200">
          {label}
        </label>
      )}
      <input
        id={id}
        className={`
          border-4 border-black p-3 font-mono text-sm bg-[#EAEAEA] dark:bg-[#252525] text-black dark:text-white
          focus:outline-none focus:bg-[#FFD93D] focus:text-black
          shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.1)]
          ${radiusClass}
          ${className}
        `}
        {...props}
      />
    </div>
  );
};

// Textarea Component
export const Textarea: React.FC<React.TextareaHTMLAttributes<HTMLTextAreaElement> & { label?: string; id?: string }> = ({
  label,
  id,
  className = '',
  ...props
}) => {
  const { portfolio } = usePortfolio();
  const radiusMap = {
    none: 'rounded-none',
    sm: 'rounded-sm',
    md: 'rounded-md',
    lg: 'rounded-lg',
    xl: 'rounded-[12px]',
  };
  const radiusClass = radiusMap[portfolio.themeSettings.cardRadius] || 'rounded-[12px]';

  return (
    <div className="flex flex-col gap-2 w-full">
      {label && (
        <label htmlFor={id} className="font-heading font-bold text-sm tracking-wide uppercase text-neutral-800 dark:text-neutral-200">
          {label}
        </label>
      )}
      <textarea
        id={id}
        className={`
          border-4 border-black p-3 font-mono text-sm bg-[#EAEAEA] dark:bg-[#252525] text-black dark:text-white min-h-[100px]
          focus:outline-none focus:bg-[#FFD93D] focus:text-black
          shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.1)]
          ${radiusClass}
          ${className}
        `}
        {...props}
      />
    </div>
  );
};

// Select Component
export const Select: React.FC<React.SelectHTMLAttributes<HTMLSelectElement> & { label?: string; id?: string; options: { value: string; label: string }[] }> = ({
  label,
  id,
  options,
  className = '',
  ...props
}) => {
  const { portfolio } = usePortfolio();
  const radiusMap = {
    none: 'rounded-none',
    sm: 'rounded-sm',
    md: 'rounded-md',
    lg: 'rounded-lg',
    xl: 'rounded-[12px]',
  };
  const radiusClass = radiusMap[portfolio.themeSettings.cardRadius] || 'rounded-[12px]';

  return (
    <div className="flex flex-col gap-2 w-full">
      {label && (
        <label htmlFor={id} className="font-heading font-bold text-sm tracking-wide uppercase text-neutral-800 dark:text-neutral-200">
          {label}
        </label>
      )}
      <select
        id={id}
        className={`
          border-4 border-black p-3 font-mono text-sm bg-[#EAEAEA] dark:bg-[#252525] text-black dark:text-white
          focus:outline-none focus:bg-[#FFD93D] focus:text-black cursor-pointer
          shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.1)]
          ${radiusClass}
          ${className}
        `}
        {...props}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value} className="bg-white dark:bg-[#252525] text-black dark:text-white">
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
};

// Progress bar slider
export const RangeSlider: React.FC<{
  label: string;
  value: number;
  onChange: (val: number) => void;
  color?: BrutalColor;
  id?: string;
}> = ({ label, value, onChange, color = 'yellow', id }) => {
  return (
    <div className="flex flex-col gap-2 w-full" id={id}>
      <div className="flex justify-between items-center font-mono text-sm font-bold">
        <span className="uppercase">{label}</span>
        <span className="border-2 border-black px-2 py-0.5 bg-black text-white dark:bg-white dark:text-black rounded-md">{value}%</span>
      </div>
      <div className="relative flex items-center h-8">
        <input
          type="range"
          min="0"
          max="100"
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="
            w-full h-4 appearance-none bg-white border-3 border-black rounded-full cursor-pointer outline-none
            accent-black focus:ring-2 focus:ring-offset-2 focus:ring-black
          "
        />
        {/* Visual brutalist colored background fill behind track */}
        <div 
          className={`absolute left-0 top-[10px] h-3 border-r-2 border-black rounded-l-full pointer-events-none ${BRUTAL_COLORS[color]}`}
          style={{ width: `calc(${value}% - 4px)` }}
        />
      </div>
    </div>
  );
};

// Brutalist progress bar (static)
export const ProgressBar: React.FC<{
  value: number;
  color?: BrutalColor;
  id?: string;
}> = ({ value, color = 'yellow', id }) => {
  return (
    <div id={id} className="w-full bg-white dark:bg-[#2D2D2D] border-3 border-black h-6 rounded-full overflow-hidden shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] relative">
      <div
        className={`h-full ${BRUTAL_COLORS[color]} border-r-3 border-black transition-all duration-500`}
        style={{ width: `${value}%` }}
      />
      <span className="absolute inset-0 flex items-center justify-center font-mono text-xs font-bold text-black drop-shadow-[0_1px_1px_rgba(255,255,255,0.8)]">
        {value}%
      </span>
    </div>
  );
};

// Skill Badge/Chip
export const SkillChip: React.FC<{
  name: string;
  level?: number;
  color?: BrutalColor;
  onDelete?: () => void;
  id?: string;
}> = ({ name, level, color = 'blue', onDelete, id }) => {
  return (
    <div
      id={id}
      className={`
        inline-flex items-center gap-2 border-3 border-black px-3 py-1.5 font-heading font-bold text-sm tracking-wide
        ${BRUTAL_COLORS[color]} shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] rounded-xl
      `}
    >
      <span>{name}</span>
      {level !== undefined && (
        <span className="border-l-2 border-black pl-2 font-mono text-xs opacity-80">{level}%</span>
      )}
      {onDelete && (
        <button
          onClick={onDelete}
          className="hover:text-[#FF6B9E] transition-colors ml-1 font-mono font-bold cursor-pointer hover:scale-110"
          title="Delete skill"
        >
          &times;
        </button>
      )}
    </div>
  );
};

// Search bar component
export const SearchBar: React.FC<{
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  id?: string;
}> = ({ value, onChange, placeholder = "Search...", id }) => {
  return (
    <div className="relative w-full" id={id}>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="
          w-full border-3 border-black p-4 font-mono text-sm bg-white dark:bg-[#1E1E1E] dark:text-white rounded-[12px]
          shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] dark:shadow-[3px_3px_0px_0px_rgba(255,255,255,0.1)]
          focus:outline-none focus:ring-4 focus:ring-[#FF6B9E]
        "
      />
      <span className="absolute right-4 top-1/2 -translate-y-1/2 font-mono text-xs font-bold border-2 border-black px-2 py-0.5 bg-black text-white dark:bg-white dark:text-black rounded-md pointer-events-none">
        FIND
      </span>
    </div>
  );
};
