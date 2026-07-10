import React, { useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { Experience } from '../types';
import { Card, Button, Input, Textarea } from '../components/BrutalistUI';
import { Briefcase, Calendar, Plus, Trash2, Edit3, Check, Award } from 'lucide-react';

export const ExperiencePage: React.FC = () => {
  const { portfolio, addExperience, updateExperience, deleteExperience, confirm } = usePortfolio();

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form Field States
  const [company, setCompany] = useState('');
  const [role, setRole] = useState('');
  const [dates, setDates] = useState('');
  const [description, setDescription] = useState('');
  const [skillsUsedInput, setSkillsUsedInput] = useState(''); // comma-separated

  const openCreator = () => {
    setEditingId(null);
    setCompany('');
    setRole('');
    setDates('');
    setDescription('');
    setSkillsUsedInput('');
    setIsFormOpen(true);
  };

  const startEdit = (exp: Experience) => {
    setEditingId(exp.id);
    setCompany(exp.company);
    setRole(exp.role);
    setDates(exp.dates);
    setDescription(exp.description);
    setSkillsUsedInput(exp.skillsUsed.join(', '));
    setIsFormOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!company.trim() || !role.trim()) return;

    const parsedSkills = skillsUsedInput
      .split(',')
      .map((s) => s.trim())
      .filter((s) => s !== '');

    const expData = {
      company: company.trim(),
      role: role.trim(),
      dates: dates.trim() || 'Present',
      description: description.trim(),
      skillsUsed: parsedSkills,
    };

    if (editingId) {
      updateExperience(editingId, expData);
    } else {
      addExperience(expData);
    }

    setIsFormOpen(false);
    setEditingId(null);
  };

  const handleDelete = (id: string, companyName: string) => {
    confirm({
      title: 'Delete Experience?',
      message: `Are you sure you want to permanently delete your work experience record at "${companyName}"?`,
      onConfirm: () => {
        deleteExperience(id);
        if (editingId === id) setIsFormOpen(false);
      },
    });
  };

  return (
    <div className="flex flex-col gap-8 p-6 max-w-5xl mx-auto">
      {/* Title Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b-4 border-black pb-4">
        <div className="flex flex-col gap-1">
          <h1 className="font-heading font-bold text-3xl sm:text-4xl uppercase tracking-wide">
            Work Experience
          </h1>
          <p className="font-mono text-sm text-neutral-600 dark:text-neutral-400">
            Log your professional career milestones, dates, roles, and major contributions.
          </p>
        </div>
        <Button color="yellow" onClick={openCreator} className="flex items-center gap-2">
          <Plus size={18} className="stroke-[3]" />
          <span>Add Career Record</span>
        </Button>
      </div>

      {/* Editor Block */}
      {isFormOpen && (
        <Card color="yellow" className="flex flex-col gap-5 animate-in fade-in zoom-in duration-150">
          <div className="flex justify-between items-center border-b-2 border-black pb-2 text-black">
            <h3 className="font-heading font-bold text-xl uppercase tracking-wide">
              {editingId ? 'Edit Experience Log' : 'Create Career Log'}
            </h3>
            <span className="font-mono text-xs font-bold border border-black px-2 py-0.5 bg-black text-white rounded-md">
              {editingId ? 'SAVING' : 'CREATING'}
            </span>
          </div>

          <form onSubmit={handleSave} className="grid grid-cols-1 md:grid-cols-2 gap-6 text-black">
            <div className="flex flex-col gap-4">
              <Input
                label="Company / Employer"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="e.g. Brutal Studio Inc."
                required
                className="bg-white/90"
              />
              <Input
                label="Role Title"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder="e.g. Lead Developer"
                required
                className="bg-white/90"
              />
              <Input
                label="Dates / Duration"
                value={dates}
                onChange={(e) => setDates(e.target.value)}
                placeholder="e.g. Jan 2024 - Present"
                className="bg-white/90"
              />
            </div>

            <div className="flex flex-col gap-4">
              <Textarea
                label="Job Description & Accomplishments"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="List major features built, metrics moved, or tech led..."
                className="min-h-[110px] bg-white/90"
              />

              <Input
                label="Skills Utilized (comma-separated)"
                value={skillsUsedInput}
                onChange={(e) => setSkillsUsedInput(e.target.value)}
                placeholder="React, Framer Motion, TypeScript"
                className="bg-white/90"
              />

              <div className="flex gap-3 justify-end mt-2">
                <Button color="white" onClick={() => setIsFormOpen(false)} className="px-4 py-2">
                  Discard
                </Button>
                <Button color="black" type="submit" className="px-5 py-2">
                  <Check size={16} className="inline mr-1 stroke-[3]" />
                  <span>{editingId ? 'Save Record' : 'Publish Record'}</span>
                </Button>
              </div>
            </div>
          </form>
        </Card>
      )}

      {/* Main List */}
      <div className="flex flex-col gap-6">
        {portfolio.experience.length === 0 ? (
          <div className="text-center py-16 border-4 border-dashed border-black rounded-[20px] bg-white dark:bg-[#1E1E1E]">
            <div className="border-3 border-black p-4 bg-[#5BC0EB]/10 rounded-2xl w-fit mx-auto mb-4 text-black dark:text-white shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <Briefcase size={32} />
            </div>
            <h4 className="font-heading font-bold text-xl uppercase mb-1">No career history found</h4>
            <p className="font-mono text-xs text-neutral-500 max-w-sm mx-auto">
              Your professional experience timeline is currently empty. Click "Add Career Record" to create your first employer slot.
            </p>
          </div>
        ) : (
          <div className="relative border-l-4 border-black pl-6 ml-4 flex flex-col gap-8">
            {portfolio.experience.map((exp, idx) => (
              <div key={exp.id} className="relative">
                {/* Node Dot marker */}
                <div className="absolute -left-[38px] top-1.5 border-4 border-black w-6 h-6 rounded-full bg-[#5BC0EB] shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] z-10" />

                <Card className="flex flex-col gap-4">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-black/10 pb-3">
                    <div className="flex flex-col">
                      <h3 className="font-heading font-bold text-xl uppercase">{exp.role}</h3>
                      <span className="font-mono text-xs font-bold text-[#FF6B9E]">{exp.company}</span>
                    </div>

                    <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-start">
                      <div className="flex items-center gap-1.5 font-mono text-xs font-bold border-2 border-black px-2.5 py-1 bg-black text-white dark:bg-white dark:text-black rounded-lg shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]">
                        <Calendar size={12} />
                        <span>{exp.dates}</span>
                      </div>

                      <div className="flex gap-1.5">
                        <button
                          onClick={() => startEdit(exp)}
                          className="border-2 border-black p-1.5 bg-white text-black dark:bg-[#2C2C2C] dark:text-white rounded-lg shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] hover:bg-[#FFD93D] transition-all cursor-pointer"
                          title="Edit"
                        >
                          <Edit3 size={12} />
                        </button>
                        <button
                          onClick={() => handleDelete(exp.id, exp.company)}
                          className="border-2 border-black p-1.5 bg-white text-[#FF6B9E] dark:bg-[#2C2C2C] rounded-lg shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] hover:bg-[#FF6B9E] hover:text-white transition-all cursor-pointer"
                          title="Delete"
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>
                    </div>
                  </div>

                  <p className="font-mono text-sm text-neutral-700 dark:text-neutral-300 whitespace-pre-wrap">
                    {exp.description}
                  </p>

                  {exp.skillsUsed.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 border-t border-black/10 pt-3">
                      {exp.skillsUsed.map((skill) => (
                        <span key={skill} className="border border-black bg-[#5BC0EB]/10 dark:bg-[#5BC0EB]/20 dark:text-[#5BC0EB] text-neutral-800 px-2 py-0.5 rounded-md font-mono text-[10px] font-bold">
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}
                </Card>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
