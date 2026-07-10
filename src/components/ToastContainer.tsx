import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, Info, AlertTriangle, X } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = usePortfolio();

  const typeStyles = {
    success: { bg: 'bg-[#6BCB77]', text: 'text-black', icon: <Check size={18} className="stroke-[3]" /> },
    info: { bg: 'bg-[#5BC0EB]', text: 'text-black', icon: <Info size={18} className="stroke-[3]" /> },
    warning: { bg: 'bg-[#FFD93D]', text: 'text-black', icon: <AlertTriangle size={18} className="stroke-[3]" /> },
    error: { bg: 'bg-[#FF6B9E]', text: 'text-white', icon: <AlertTriangle size={18} className="stroke-[3]" /> },
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 max-w-sm w-full pointer-events-none">
      <AnimatePresence>
        {toasts.map((toast) => {
          const style = typeStyles[toast.type] || typeStyles.success;
          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 30, scale: 0.9, rotate: 2 }}
              animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.8, x: 50, transition: { duration: 0.2 } }}
              className={`
                pointer-events-auto flex items-center justify-between gap-3 p-4
                border-4 border-black ${style.bg} ${style.text}
                shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] rounded-[12px]
                font-mono font-bold text-sm
              `}
            >
              <div className="flex items-center gap-2.5">
                <span className="border-2 border-black p-1 rounded-md bg-white text-black inline-flex items-center justify-center">
                  {style.icon}
                </span>
                <span>{toast.message}</span>
              </div>
              <button
                onClick={() => removeToast(toast.id)}
                className="hover:scale-110 active:scale-90 transition-transform p-1 cursor-pointer bg-black/10 hover:bg-black/20 rounded"
              >
                <X size={16} className="stroke-[3]" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
};
