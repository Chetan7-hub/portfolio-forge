import React, { useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { Achievement } from '../types';
import { Card, Button, Input, Textarea } from '../components/BrutalistUI';
import { Trophy, Calendar, Plus, Trash2, Edit3, Check } from 'lucide-react';

export const AchievementsPage: React.FC = () => {
  const { portfolio, addAchievement, updateAchievement, deleteAchievement, confirm } = usePortfolio();

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form states
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [description, setDescription] = useState('');

  const openCreator = () => {
    setEditingId(null);
    setTitle('');
    setDate('');
    setDescription('');
    setIsFormOpen(true);
  };

  const startEdit = (ach: Achievement) => {
    setEditingId(ach.id);
    setTitle(ach.title);
    setDate(ach.date);
    setDescription(ach.description);
    setIsFormOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const achData = {
      title: title.trim(),
      date: date.trim() || '2025',
      description: description.trim(),
    };

    if (editingId) {
      updateAchievement(editingId, achData);
    } else {
      addAchievement(achData);
    }

    setIsFormOpen(false);
    setEditingId(null);
  };

  const handleDelete = (id: string, name: string) => {
    confirm({
      title: 'Delete Achievement?',
      message: `Are you sure you want to permanently delete the achievement record "${name}" from your timeline?`,
      onConfirm: () => {
        deleteAchievement(id);
        if (editingId === id) setIsFormOpen(false);
      },
    });
  };

  return (
    <div className="flex flex-col gap-8 p-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b-4 border-black pb-4">
        <div className="flex flex-col gap-1">
          <h1 className="font-heading font-bold text-3xl sm:text-4xl uppercase tracking-wide">
            Timeline Achievements
          </h1>
          <p className="font-mono text-sm text-neutral-600 dark:text-neutral-400">
            Log your major awards, hackathons, open-source highlights, and core releases.
          </p>
        </div>
        <Button color="yellow" onClick={openCreator} className="flex items-center gap-2">
          <Plus size={18} className="stroke-[3]" />
          <span>Add Achievement</span>
        </Button>
      </div>

      {/* Editor Modal */}
      {isFormOpen && (
        <Card color="yellow" className="flex flex-col gap-5 animate-in fade-in zoom-in duration-150">
          <div className="flex justify-between items-center border-b-2 border-black pb-2 text-black">
            <h3 className="font-heading font-bold text-xl uppercase tracking-wide">
              {editingId ? 'Edit Achievement Details' : 'Record Academic/Industry Honor'}
            </h3>
            <span className="font-mono text-xs font-bold border border-black px-2 py-0.5 bg-black text-white rounded-md">
              {editingId ? 'SAVING' : 'CREATING'}
            </span>
          </div>

          <form onSubmit={handleSave} className="grid grid-cols-1 md:grid-cols-2 gap-6 text-black">
            <div className="flex flex-col gap-4">
              <Input
                label="Achievement Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Won #1 Brutalism UI/UX Web Design Award"
                required
                className="bg-white/90"
              />
              <Input
                label="Date Achieved"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                placeholder="e.g. Nov 2025"
                className="bg-white/90"
              />
            </div>

            <div className="flex flex-col gap-4">
              <Textarea
                label="Description & Context"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Details of the accolade, stars gathered, or jury review..."
                className="min-h-[100px] bg-white/90"
              />

              <div className="flex gap-3 justify-end mt-2">
                <Button color="white" onClick={() => setIsFormOpen(false)} className="px-4 py-2">
                  Discard
                </Button>
                <Button color="black" type="submit" className="px-5 py-2">
                  <Check size={16} className="inline mr-1 stroke-[3]" />
                  <span>{editingId ? 'Save Honor' : 'Publish Honor'}</span>
                </Button>
              </div>
            </div>
          </form>
        </Card>
      )}

      {/* Vertical Timeline */}
      <div className="flex flex-col gap-6">
        {portfolio.achievements.length === 0 ? (
          <div className="text-center py-16 border-4 border-dashed border-black rounded-[20px] bg-white dark:bg-[#1E1E1E]">
            <div className="border-3 border-black p-4 bg-[#6BCB77]/10 rounded-2xl w-fit mx-auto mb-4 text-black dark:text-white shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <Trophy size={32} />
            </div>
            <h4 className="font-heading font-bold text-xl uppercase mb-1">No awards tracked yet</h4>
            <p className="font-mono text-xs text-neutral-500 max-w-sm mx-auto">
              Your career highlights timeline is currently blank. Click "Add Achievement" to log your trophies!
            </p>
          </div>
        ) : (
          <div className="relative border-l-4 border-black pl-6 ml-4 flex flex-col gap-8">
            {portfolio.achievements.map((ach) => (
              <div key={ach.id} className="relative">
                {/* Visual Circle Marker with Trophy */}
                <div className="absolute -left-[38px] top-1.5 border-4 border-black w-6 h-6 rounded-full bg-[#FFD93D] shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] z-10" />

                <Card className="flex flex-col gap-3">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-black/10 pb-3">
                    <div className="flex items-center gap-2">
                      <div className="border-2 border-black p-1 bg-[#FFD93D] text-black rounded shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] inline-flex items-center justify-center shrink-0">
                        <Trophy size={14} className="stroke-[3.5]" />
                      </div>
                      <h3 className="font-heading font-bold text-lg uppercase">{ach.title}</h3>
                    </div>

                    <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-start">
                      <span className="font-mono text-xs font-bold border-2 border-black px-2.5 py-1 bg-black text-white dark:bg-white dark:text-black rounded-lg">
                        {ach.date}
                      </span>

                      <div className="flex gap-1.5">
                        <button
                          onClick={() => startEdit(ach)}
                          className="border-2 border-black p-1.5 bg-white text-black dark:bg-[#2C2C2C] dark:text-white rounded-lg shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] hover:bg-[#FFD93D] transition-all cursor-pointer"
                          title="Edit"
                        >
                          <Edit3 size={12} />
                        </button>
                        <button
                          onClick={() => handleDelete(ach.id, ach.title)}
                          className="border-2 border-black p-1.5 bg-white text-[#FF6B9E] dark:bg-[#2C2C2C] rounded-lg shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] hover:bg-[#FF6B9E] hover:text-white transition-all cursor-pointer"
                          title="Delete"
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>
                    </div>
                  </div>

                  <p className="font-mono text-sm text-neutral-600 dark:text-neutral-400 whitespace-pre-wrap">
                    {ach.description}
                  </p>
                </Card>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
