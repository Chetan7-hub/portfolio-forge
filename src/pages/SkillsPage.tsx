import React, { useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { Skill, SkillCategory } from '../types';
import { Card, Button, Input, RangeSlider, SkillChip, SearchBar } from '../components/BrutalistUI';
import { Cpu, Plus, Search, Filter, Trash2, Edit3, X } from 'lucide-react';

export const SkillsPage: React.FC = () => {
  const { portfolio, addSkill, updateSkill, deleteSkill, confirm } = usePortfolio();

  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<string>('all');

  // New Skill Form State
  const [newSkillName, setNewSkillName] = useState('');
  const [newSkillLevel, setNewSkillLevel] = useState(80);
  const [newSkillCategory, setNewSkillCategory] = useState<SkillCategory>('frontend');

  // Editing Skill State
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [editLevel, setEditLevel] = useState(80);
  const [editCategory, setEditCategory] = useState<SkillCategory>('frontend');

  const categoryLabels: { value: SkillCategory; label: string; color: 'pink' | 'blue' | 'purple' | 'green' | 'yellow' }[] = [
    { value: 'frontend', label: 'Frontend UI/UX', color: 'pink' },
    { value: 'backend', label: 'Backend & Databases', color: 'blue' },
    { value: 'aiml', label: 'AI & Machine Learning', color: 'purple' },
    { value: 'tools', label: 'Tools & DevOps', color: 'green' },
    { value: 'languages', label: 'Languages', color: 'yellow' },
  ];

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSkillName.trim()) return;
    addSkill({
      name: newSkillName.trim(),
      level: newSkillLevel,
      category: newSkillCategory,
    });
    setNewSkillName('');
    setNewSkillLevel(80);
  };

  const startEdit = (skill: Skill) => {
    setEditingId(skill.id);
    setEditName(skill.name);
    setEditLevel(skill.level);
    setEditCategory(skill.category);
  };

  const handleUpdate = () => {
    if (!editName.trim()) return;
    updateSkill(editingId!, {
      name: editName.trim(),
      level: editLevel,
      category: editCategory,
    });
    setEditingId(null);
  };

  const handleDelete = (id: string, name: string) => {
    confirm({
      title: 'Delete Skill?',
      message: `Are you sure you want to permanently delete the skill "${name}" from your portfolio?`,
      onConfirm: () => {
        deleteSkill(id);
        if (editingId === id) setEditingId(null);
      },
    });
  };

  // Filter skills list
  const filteredSkills = portfolio.skills.filter((skill) => {
    const matchesSearch = skill.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategoryFilter === 'all' || skill.category === selectedCategoryFilter;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="flex flex-col gap-8 p-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex flex-col gap-1 border-b-4 border-black pb-4">
        <h1 className="font-heading font-bold text-3xl sm:text-4xl uppercase tracking-wide">
          Skill Matrix
        </h1>
        <p className="font-mono text-sm text-neutral-600 dark:text-neutral-400">
          Add, adjust, and categorize your tech stack with responsive skill metrics.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Creator Form */}
        <div className="flex flex-col gap-6">
          <Card color="yellow" className="flex flex-col gap-5 sticky top-24">
            <h3 className="font-heading font-bold text-xl uppercase tracking-wider border-b-3 border-black pb-2 flex items-center gap-2 text-black">
              <Cpu size={20} className="stroke-[3]" />
              <span>Add Tech Skill</span>
            </h3>

            <form onSubmit={handleAdd} className="flex flex-col gap-4 text-black">
              <Input
                label="Skill Name"
                value={newSkillName}
                onChange={(e) => setNewSkillName(e.target.value)}
                placeholder="e.g. Next.js, Docker, Python"
                className="bg-white/80 dark:bg-white text-black font-semibold"
              />

              <div className="flex flex-col gap-2">
                <label className="font-heading font-bold text-sm tracking-wide uppercase">
                  Category
                </label>
                <div className="grid grid-cols-2 gap-2 font-heading font-bold text-xs uppercase">
                  {categoryLabels.map((cat) => (
                    <button
                      type="button"
                      key={cat.value}
                      onClick={() => setNewSkillCategory(cat.value)}
                      className={`
                        border-2 border-black p-2.5 rounded-lg text-center transition-all cursor-pointer
                        ${newSkillCategory === cat.value 
                          ? 'bg-black text-white scale-[1.02]' 
                          : 'bg-white text-black hover:bg-neutral-100'
                        }
                      `}
                    >
                      {cat.label.split(' ')[0]}
                    </button>
                  ))}
                </div>
              </div>

              <RangeSlider
                label="Mastery Level"
                value={newSkillLevel}
                onChange={setNewSkillLevel}
                color="pink"
              />

              <Button type="submit" color="black" className="w-full py-3.5 mt-2 flex items-center justify-center gap-2">
                <Plus size={18} className="stroke-[3]" />
                <span>Create Skill</span>
              </Button>
            </form>
          </Card>
        </div>

        {/* Display Grid & Controls */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          {/* Controls Bar */}
          <Card className="flex flex-col sm:flex-row gap-4 items-center">
            <div className="w-full sm:flex-1">
              <SearchBar
                value={searchQuery}
                onChange={setSearchQuery}
                placeholder="Type to filter skills..."
              />
            </div>
            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2 justify-center">
              <button
                onClick={() => setSelectedCategoryFilter('all')}
                className={`
                  border-2 border-black px-3 py-1.5 font-heading font-bold text-xs uppercase tracking-wider rounded-lg transition-all cursor-pointer
                  ${selectedCategoryFilter === 'all'
                    ? 'bg-black text-white'
                    : 'bg-white text-black dark:bg-[#1E1E1E] dark:text-white hover:bg-neutral-100'
                  }
                `}
              >
                All
              </button>
              {categoryLabels.map((cat) => (
                <button
                  key={cat.value}
                  onClick={() => setSelectedCategoryFilter(cat.value)}
                  className={`
                    border-2 border-black px-3 py-1.5 font-heading font-bold text-xs uppercase tracking-wider rounded-lg transition-all cursor-pointer
                    ${selectedCategoryFilter === cat.value
                      ? 'bg-black text-white'
                      : 'bg-white text-black dark:bg-[#1E1E1E] dark:text-white hover:bg-neutral-100'
                    }
                  `}
                >
                  {cat.label.split(' ')[0]}
                </button>
              ))}
            </div>
          </Card>

          {/* Skill items list grouped or singular */}
          <Card className="flex flex-col gap-6">
            <div className="flex justify-between items-center border-b-2 border-black pb-2">
              <h3 className="font-heading font-bold text-lg uppercase tracking-wider">
                My Skills Grid
              </h3>
              <span className="font-mono text-xs font-bold border-2 border-black px-2 py-0.5 bg-black text-white rounded-md">
                {filteredSkills.length} SKILLS FOUND
              </span>
            </div>

            {filteredSkills.length === 0 ? (
              <div className="text-center py-12 flex flex-col items-center justify-center gap-4">
                <div className="border-3 border-black p-4 bg-amber-100 rounded-2xl w-fit shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] text-black">
                  <Search size={32} />
                </div>
                <div className="flex flex-col gap-1">
                  <h4 className="font-heading font-bold text-xl uppercase text-black dark:text-white">No skills match criteria</h4>
                  <p className="font-mono text-xs text-neutral-500">Create a new tech skill or refine your search query.</p>
                </div>
              </div>
            ) : (
              <div className="flex flex-col gap-6">
                {categoryLabels.map((catGroup) => {
                  const groupSkills = filteredSkills.filter((s) => s.category === catGroup.value);
                  if (groupSkills.length === 0) return null;

                  return (
                    <div key={catGroup.value} className="flex flex-col gap-3 border-b border-black/10 last:border-0 pb-5 last:pb-0">
                      <h4 className="font-heading font-bold text-xs uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
                        {catGroup.label}
                      </h4>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {groupSkills.map((skill) => (
                          <div
                            key={skill.id}
                            className="
                              border-3 border-black p-4 bg-white dark:bg-[#1E1E1E] rounded-xl flex items-center justify-between gap-4
                              shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-0.5 transition-all
                            "
                          >
                            {editingId === skill.id ? (
                              /* Inline Editing Mode */
                              <div className="flex flex-col gap-3 w-full">
                                <div className="flex gap-2">
                                  <Input
                                    value={editName}
                                    onChange={(e) => setEditName(e.target.value)}
                                    placeholder="Skill Name"
                                    className="p-1.5 text-xs"
                                  />
                                  <button
                                    onClick={handleUpdate}
                                    className="border-2 border-black bg-[#6BCB77] text-black px-2.5 rounded-md font-mono text-xs font-bold cursor-pointer"
                                  >
                                    SAVE
                                  </button>
                                  <button
                                    onClick={() => setEditingId(null)}
                                    className="border-2 border-black bg-neutral-200 text-black px-2.5 rounded-md font-mono text-xs font-bold cursor-pointer"
                                  >
                                    <X size={14} />
                                  </button>
                                </div>
                                <RangeSlider
                                  label="Level"
                                  value={editLevel}
                                  onChange={setEditLevel}
                                  color={catGroup.color}
                                />
                              </div>
                            ) : (
                              /* Default view mode */
                              <>
                                <div className="flex flex-col gap-2 flex-1">
                                  <div className="flex items-center gap-2">
                                    <span className="font-heading font-bold text-base text-black dark:text-white">{skill.name}</span>
                                    <span className={`text-[10px] uppercase font-heading font-bold px-2 py-0.5 border-2 border-black rounded-full shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] ${catGroup.color === 'pink' ? 'bg-[#FF6B9E] text-white' : catGroup.color === 'blue' ? 'bg-[#5BC0EB]' : catGroup.color === 'purple' ? 'bg-[#9B5DE5] text-white' : catGroup.color === 'green' ? 'bg-[#6BCB77]' : 'bg-[#FFD93D]'}`}>
                                      {skill.level}%
                                    </span>
                                  </div>
                                  {/* Progress bar visual indicator */}
                                  <div className="w-full bg-neutral-100 dark:bg-neutral-800 border-2 border-black h-3.5 rounded-full overflow-hidden">
                                    <div
                                      className={`h-full border-r-2 border-black rounded-l-full ${catGroup.color === 'pink' ? 'bg-[#FF6B9E]' : catGroup.color === 'blue' ? 'bg-[#5BC0EB]' : catGroup.color === 'purple' ? 'bg-[#9B5DE5]' : catGroup.color === 'green' ? 'bg-[#6BCB77]' : 'bg-[#FFD93D]'}`}
                                      style={{ width: `${skill.level}%` }}
                                    />
                                  </div>
                                </div>

                                <div className="flex gap-1.5 shrink-0">
                                  <button
                                    onClick={() => startEdit(skill)}
                                    className="border-2 border-black p-1.5 bg-white text-black rounded-lg shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] hover:bg-[#FFD93D] transition-all cursor-pointer"
                                    title="Edit skill"
                                  >
                                    <Edit3 size={14} />
                                  </button>
                                  <button
                                    onClick={() => handleDelete(skill.id, skill.name)}
                                    className="border-2 border-black p-1.5 bg-white text-[#FF6B9E] rounded-lg shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] hover:bg-[#FF6B9E] hover:text-white transition-all cursor-pointer"
                                    title="Delete skill"
                                  >
                                    <Trash2 size={14} />
                                  </button>
                                </div>
                              </>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
};
