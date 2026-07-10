import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AlertTriangle } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { Button } from './BrutalistUI';

export const ConfirmationModal: React.FC = () => {
  const { confirmState, closeConfirm } = usePortfolio();

  return (
    <AnimatePresence>
      {confirmState.isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeConfirm}
            className="absolute inset-0 bg-black/60 backdrop-blur-xs"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 30, rotate: 2 }}
            transition={{ type: 'spring', damping: 20, stiffness: 200 }}
            className="
              relative w-full max-w-md border-4 border-black p-6 bg-white dark:bg-[#1E1E1E] dark:text-white
              shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] dark:shadow-[8px_8px_0px_0px_rgba(255,255,255,0.15)]
              rounded-[20px] z-10 flex flex-col gap-4
            "
          >
            {/* Header */}
            <div className="flex items-start gap-4">
              <div className="border-3 border-black p-2 bg-[#FF6B9E] text-white rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] inline-flex items-center justify-center">
                <AlertTriangle size={24} className="stroke-[3]" />
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="font-heading font-bold text-xl tracking-wide uppercase">
                  {confirmState.title}
                </h3>
                <p className="font-mono text-sm text-neutral-600 dark:text-neutral-400">
                  {confirmState.message}
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 justify-end mt-2">
              <Button
                color="white"
                onClick={closeConfirm}
                className="px-4 py-2 text-sm"
              >
                Cancel
              </Button>
              <Button
                color="pink"
                onClick={confirmState.onConfirm}
                className="px-4 py-2 text-sm"
              >
                Yes, Delete
              </Button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
