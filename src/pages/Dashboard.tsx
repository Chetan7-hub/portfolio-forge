import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Sparkles, Code2, Cpu, GraduationCap, Award, Trophy, ArrowRight, CheckSquare, Square, Eye, Edit3, PlusCircle, Settings
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { Card, Button, ProgressBar } from '../components/BrutalistUI';

export const Dashboard: React.FC = () => {
  const { portfolio } = usePortfolio();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);

  // Loading skeleton simulator
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 450);
    return () => clearTimeout(timer);
  }, []);

  const { profile, skills, projects, experience, education, certificates, achievements } = portfolio;

  // Checklist of portfolio sections
  const checklist = [
    { key: 'name', label: 'Define Name & Headline', done: !!(profile.name && profile.headline), path: '/editor/profile' },
    { key: 'pfp', label: 'Upload Profile Picture', done: !!profile.profilePicture, path: '/editor/profile' },
    { key: 'skills', label: 'Add at least 3 skills', done: skills.length >= 3, path: '/editor/skills', count: skills.length },
    { key: 'projects', label: 'Publish a project', done: projects.length > 0, path: '/editor/projects', count: projects.length },
    { key: 'experience', label: 'Log professional experience', done: experience.length > 0, path: '/editor/experience', count: experience.length },
    { key: 'education', label: 'Add college education details', done: education.length > 0, path: '/editor/education', count: education.length },
    { key: 'certificates', label: 'Upload certificate credentials', done: certificates.length > 0, path: '/editor/certificates', count: certificates.length },
  ];

  const doneCount = checklist.filter(item => item.done).length;
  const scorePercent = Math.round((doneCount / checklist.length) * 100);

  if (isLoading) {
    return (
      <div className="flex flex-col gap-6 p-6 animate-pulse">
        <div className="h-20 w-3/4 bg-neutral-200 dark:bg-neutral-800 border-4 border-black rounded-[20px]" />
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-32 bg-neutral-200 dark:bg-neutral-800 border-4 border-black rounded-[20px]" />
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="col-span-2 h-96 bg-neutral-200 dark:bg-neutral-800 border-4 border-black rounded-[20px]" />
          <div className="h-96 bg-neutral-200 dark:bg-neutral-800 border-4 border-black rounded-[20px]" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8 p-6 max-w-6xl mx-auto">
      {/* Welcome Banner */}
      <Card color="yellow" className="flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col gap-2 text-center md:text-left">
          <div className="flex items-center gap-2 justify-center md:justify-start">
            <h1 className="font-heading font-bold text-3xl sm:text-4xl tracking-tight uppercase">
              Yo, {profile.name || 'Developer'}!
            </h1>
            <Sparkles size={24} className="animate-spin text-[#FF6B9E]" style={{ animationDuration: '6s' }} />
          </div>
          <p className="font-mono text-sm max-w-xl text-neutral-800">
            Welcome to PortfolioForge. Your raw digital canvas is active and sync-ready. Everything is persisted locally in your browser.
          </p>
        </div>
        <div className="flex gap-3 w-full md:w-auto">
          <Button color="black" onClick={() => navigate('/editor/profile')} className="w-full md:w-auto text-xs py-2.5 px-4 flex items-center justify-center gap-1.5 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
            <Edit3 size={14} />
            <span>Edit Bio</span>
          </Button>
          <Button color="pink" onClick={() => navigate('/preview')} className="w-full md:w-auto text-xs py-2.5 px-4 flex items-center justify-center gap-1.5 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] text-white">
            <Eye size={14} />
            <span>Launch View</span>
          </Button>
        </div>
      </Card>

      {/* Stats Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card color="blue" hoverRotate className="flex items-center justify-between">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-xs font-bold uppercase opacity-80">Skills Logged</span>
            <span className="font-heading font-bold text-3xl">{skills.length}</span>
          </div>
          <div className="border-3 border-black p-2.5 bg-black text-white rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
            <Cpu size={24} className="stroke-[3]" />
          </div>
        </Card>

        <Card color="pink" hoverRotate className="flex items-center justify-between">
          <div className="flex flex-col gap-1 text-white">
            <span className="font-mono text-xs font-bold uppercase opacity-80">Projects</span>
            <span className="font-heading font-bold text-3xl">{projects.length}</span>
          </div>
          <div className="border-3 border-black p-2.5 bg-black text-white rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
            <Code2 size={24} className="stroke-[3]" />
          </div>
        </Card>

        <Card color="green" hoverRotate className="flex items-center justify-between">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-xs font-bold uppercase opacity-80">Milestones</span>
            <span className="font-heading font-bold text-3xl">{experience.length + education.length}</span>
          </div>
          <div className="border-3 border-black p-2.5 bg-black text-white rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
            <GraduationCap size={24} className="stroke-[3]" />
          </div>
        </Card>

        <Card color="purple" hoverRotate className="flex items-center justify-between">
          <div className="flex flex-col gap-1 text-white">
            <span className="font-mono text-xs font-bold uppercase opacity-80">Awards & Certs</span>
            <span className="font-heading font-bold text-3xl">{certificates.length + achievements.length}</span>
          </div>
          <div className="border-3 border-black p-2.5 bg-black text-white rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
            <Award size={24} className="stroke-[3]" />
          </div>
        </Card>
      </div>

      {/* Main Grid: Checklist & Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Checklist Section */}
        <Card className="md:col-span-2 flex flex-col gap-5">
          <div className="flex justify-between items-center border-b-3 border-black pb-3">
            <h3 className="font-heading font-bold text-lg tracking-wide uppercase">
              Portfolio Completion Setup
            </h3>
            <span className="border-2 border-black bg-black text-white px-2 py-0.5 rounded-md font-mono text-xs font-bold">
              {scorePercent}% DONE
            </span>
          </div>

          <ProgressBar value={scorePercent} color="green" />

          <div className="flex flex-col gap-3 mt-2">
            {checklist.map((item) => (
              <div
                key={item.key}
                onClick={() => navigate(item.path)}
                className="
                  flex items-center justify-between p-3.5 border-2 border-black rounded-xl bg-neutral-50 dark:bg-[#252525] hover:bg-[#5BC0EB]/10
                  cursor-pointer transition-all duration-150 active:translate-y-[1px]
                "
              >
                <div className="flex items-center gap-3 font-mono text-xs font-bold uppercase">
                  {item.done ? (
                    <span className="text-[#6BCB77]"><CheckSquare size={18} className="stroke-[3]" /></span>
                  ) : (
                    <span className="text-neutral-400"><Square size={18} /></span>
                  )}
                  <span className={item.done ? 'line-through text-neutral-400' : 'text-neutral-800 dark:text-neutral-200'}>
                    {item.label}
                  </span>
                </div>
                {item.count !== undefined && (
                  <span className="font-mono text-xs font-bold border border-black px-1.5 py-0.5 bg-black text-white rounded-md">
                    {item.count} logged
                  </span>
                )}
              </div>
            ))}
          </div>
        </Card>

        {/* Quick Actions Panel */}
        <div className="flex flex-col gap-6">
          <Card color="white" className="flex flex-col gap-4">
            <h3 className="font-heading font-bold text-lg border-b-3 border-black pb-2 uppercase">
              Quick Actions
            </h3>
            <div className="flex flex-col gap-3 font-heading font-bold text-xs uppercase tracking-wider">
              <Button
                color="blue"
                onClick={() => navigate('/editor/projects')}
                className="w-full flex items-center justify-center gap-2 py-3"
              >
                <PlusCircle size={16} />
                <span>Add Project</span>
              </Button>
              <Button
                color="pink"
                onClick={() => navigate('/editor/skills')}
                className="w-full flex items-center justify-center gap-2 py-3 text-white"
              >
                <Cpu size={16} />
                <span>Configure Skills</span>
              </Button>
              <Button
                color="yellow"
                onClick={() => navigate('/editor/settings')}
                className="w-full flex items-center justify-center gap-2 py-3"
              >
                <Settings size={16} />
                <span>Theme Settings</span>
              </Button>
            </div>
          </Card>

          <Card color="purple" className="flex flex-col gap-3 text-white">
            <h3 className="font-heading font-bold text-base uppercase">Keyboard Shortcuts</h3>
            <div className="flex flex-col gap-2 font-mono text-xs">
              <div className="flex justify-between items-center border-b border-purple-400/30 pb-1.5">
                <span>Save state</span>
                <span className="border border-white px-1.5 py-0.5 rounded bg-black/40 text-[10px] font-bold">Ctrl + S</span>
              </div>
              <div className="flex justify-between items-center border-b border-purple-400/30 pb-1.5">
                <span>Create project</span>
                <span className="border border-white px-1.5 py-0.5 rounded bg-black/40 text-[10px] font-bold">Ctrl + N</span>
              </div>
              <div className="flex justify-between items-center">
                <span>Dark mode toggle</span>
                <span className="border border-white px-1.5 py-0.5 rounded bg-black/40 text-[10px] font-bold">Ctrl + D</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
