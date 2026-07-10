import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, Button } from '../components/BrutalistUI';
import { AlertOctagon, Home } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#FFFDF4] dark:bg-[#151515] flex flex-col items-center justify-center p-6 text-center">
      <Card color="pink" className="max-w-md w-full flex flex-col items-center text-center gap-6">
        <div className="border-3 border-black p-4 bg-black text-[#FF6B9E] rounded-2xl w-fit shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
          <AlertOctagon size={48} className="stroke-[2.5]" />
        </div>

        <div className="flex flex-col gap-1.5 text-white">
          <h1 className="font-heading font-bold text-4xl uppercase tracking-tighter">404 ERROR</h1>
          <p className="font-heading font-bold text-lg uppercase tracking-wider text-[#FFD93D]">SPECIFIED ROUTE NOT FORGED</p>
          <p className="font-mono text-xs text-pink-100 mt-2 max-w-xs leading-relaxed">
            The path you followed is either under active development or does not exist on this browser.
          </p>
        </div>

        <Button color="yellow" onClick={() => navigate('/')} className="w-full flex items-center justify-center gap-2 py-3.5 mt-2 text-black">
          <Home size={16} />
          <span>Go to Landing Page</span>
        </Button>
      </Card>
    </div>
  );
};
