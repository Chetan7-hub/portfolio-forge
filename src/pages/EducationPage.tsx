import React, { useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { Education } from '../types';
import { Card, Button, Input, Textarea } from '../components/BrutalistUI';
import { GraduationCap, Calendar, Plus, Trash2, Edit3, Check } from 'lucide-react';

export const EducationPage: React.FC = () => {
  const { portfolio, addEducation, updateEducation, deleteEducation, confirm } = usePortfolio();

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form states
  const [college, setCollege] = useState('');
  const [degree, setDegree] = useState('');
  const [cgpa, setCgpa] = useState('');
  const [dates, setDates] = useState('');
  const [description, setDescription] = useState('');

  const openCreator = () => {
    setEditingId(null);
    setCollege('');
    setDegree('');
    setCgpa('');
    setDates('');
    setDescription('');
    setIsFormOpen(true);
  };

  const startEdit = (edu: Education) => {
    setEditingId(edu.id);
    setCollege(edu.college);
    setDegree(edu.degree);
    setCgpa(edu.cgpa);
    setDates(edu.dates);
    setDescription(edu.description);
    setIsFormOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!college.trim() || !degree.trim()) return;

    const eduData = {
      college: college.trim(),
      degree: degree.trim(),
      cgpa: cgpa.trim() || 'N/A',
      dates: dates.trim() || 'Present',
      description: description.trim(),
    };

    if (editingId) {
      updateEducation(editingId, eduData);
    } else {
      addEducation(eduData);
    }

    setIsFormOpen(false);
    setEditingId(null);
  };

  const handleDelete = (id: string, collegeName: string) => {
    confirm({
      title: 'Delete Education Record?',
      message: `Are you sure you want to permanently delete your educational record at "${collegeName}"?`,
      onConfirm: () => {
        deleteEducation(id);
        if (editingId === id) setIsFormOpen(false);
      },
    });
  };

  return (
    <div className="flex flex-col gap-8 p-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b-4 border-black pb-4">
        <div className="flex flex-col gap-1">
          <h1 className="font-heading font-bold text-3xl sm:text-4xl uppercase tracking-wide">
            Education Milestones
          </h1>
          <p className="font-mono text-sm text-neutral-600 dark:text-neutral-400">
            Log your university majors, degrees, grades, and academic achievements.
          </p>
        </div>
        <Button color="yellow" onClick={openCreator} className="flex items-center gap-2">
          <Plus size={18} className="stroke-[3]" />
          <span>Add Education Record</span>
        </Button>
      </div>

      {/* Creator Panel */}
      {isFormOpen && (
        <Card color="yellow" className="flex flex-col gap-5 animate-in fade-in zoom-in duration-150">
          <div className="flex justify-between items-center border-b-2 border-black pb-2 text-black">
            <h3 className="font-heading font-bold text-xl uppercase tracking-wide">
              {editingId ? 'Edit Educational Record' : 'Record New Academic Milestone'}
            </h3>
            <span className="font-mono text-xs font-bold border border-black px-2 py-0.5 bg-black text-white rounded-md">
              {editingId ? 'SAVING' : 'CREATING'}
            </span>
          </div>

          <form onSubmit={handleSave} className="grid grid-cols-1 md:grid-cols-2 gap-6 text-black">
            <div className="flex flex-col gap-4">
              <Input
                label="College / University"
                value={college}
                onChange={(e) => setCollege(e.target.value)}
                placeholder="e.g. Brutal Arts University"
                required
                className="bg-white/90"
              />
              <Input
                label="Degree / Course of Study"
                value={degree}
                onChange={(e) => setDegree(e.target.value)}
                placeholder="e.g. Bachelor of Creative Computing"
                required
                className="bg-white/90"
              />
            </div>

            <div className="flex flex-col gap-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Grade / CGPA"
                  value={cgpa}
                  onChange={(e) => setCgpa(e.target.value)}
                  placeholder="e.g. 9.8 / 10.0"
                  className="bg-white/90"
                />
                <Input
                  label="Enrollment Dates"
                  value={dates}
                  onChange={(e) => setDates(e.target.value)}
                  placeholder="e.g. 2018 - 2022"
                  className="bg-white/90"
                />
              </div>

              <Textarea
                label="Description & Highlights"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Honors, relevant coursework, major projects, thesis..."
                className="min-h-[100px] bg-white/90"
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

      {/* List Display */}
      <div className="flex flex-col gap-6">
        {portfolio.education.length === 0 ? (
          <div className="text-center py-16 border-4 border-dashed border-black rounded-[20px] bg-white dark:bg-[#1E1E1E]">
            <div className="border-3 border-black p-4 bg-[#6BCB77]/10 rounded-2xl w-fit mx-auto mb-4 text-black dark:text-white shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <GraduationCap size={32} />
            </div>
            <h4 className="font-heading font-bold text-xl uppercase mb-1">No academic history found</h4>
            <p className="font-mono text-xs text-neutral-500 max-w-sm mx-auto">
              You haven't logged any educational milestones yet. Click "Add Education Record" to add your high school or university credits.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {portfolio.education.map((edu) => (
              <Card key={edu.id} hoverRotate className="flex flex-col gap-4 justify-between">
                <div className="flex flex-col gap-2">
                  <div className="flex justify-between items-start border-b border-black/10 pb-2">
                    <div className="flex flex-col flex-1 min-w-0 pr-2">
                      <h3 className="font-heading font-bold text-lg truncate uppercase">{edu.college}</h3>
                      <span className="font-mono text-xs font-bold text-[#FF6B9E]">{edu.degree}</span>
                    </div>

                    <div className="flex gap-1.5 shrink-0">
                      <button
                        onClick={() => startEdit(edu)}
                        className="border-2 border-black p-1 bg-white text-black dark:bg-[#2C2C2C] dark:text-white rounded-lg hover:bg-[#FFD93D] transition-all cursor-pointer"
                        title="Edit"
                      >
                        <Edit3 size={12} />
                      </button>
                      <button
                        onClick={() => handleDelete(edu.id, edu.college)}
                        className="border-2 border-black p-1 bg-white text-[#FF6B9E] dark:bg-[#2C2C2C] rounded-lg hover:bg-[#FF6B9E] hover:text-white transition-all cursor-pointer"
                        title="Delete"
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                  </div>

                  <div className="flex gap-2 font-mono text-[10px] font-bold">
                    <span className="border border-black bg-black text-white dark:bg-white dark:text-black px-1.5 py-0.5 rounded">
                      CGPA: {edu.cgpa}
                    </span>
                    <span className="border border-black bg-neutral-100 dark:bg-[#2A2A2A] text-neutral-700 dark:text-neutral-300 px-1.5 py-0.5 rounded flex items-center gap-1">
                      <Calendar size={10} />
                      {edu.dates}
                    </span>
                  </div>

                  <p className="font-mono text-xs text-neutral-600 dark:text-neutral-400 whitespace-pre-wrap mt-1">
                    {edu.description}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
