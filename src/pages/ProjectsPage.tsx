import React, { useState, useEffect, useRef } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { Project } from '../types';
import { Card, Button, Input, Textarea, Select, SearchBar } from '../components/BrutalistUI';
import { 
  Code2, PlusCircle, Trash2, Edit3, ArrowUp, ArrowDown, ExternalLink, Github, Star, Search, GripVertical, Check 
} from 'lucide-react';

export const ProjectsPage: React.FC = () => {
  const { portfolio, addProject, updateProject, deleteProject, reorderProjects, confirm } = usePortfolio();

  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [techFilter, setTechFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  // Form State
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Individual Field State
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [techInput, setTechInput] = useState(''); // comma-separated
  const [githubUrl, setGithubUrl] = useState('');
  const [liveUrl, setLiveUrl] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [status, setStatus] = useState<Project['status']>('Completed');
  const [featured, setFeatured] = useState(false);

  const titleInputRef = useRef<HTMLInputElement>(null);

  // Keyboard shortcut Ctrl + N
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'n') {
        e.preventDefault();
        openCreatorForm();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const openCreatorForm = () => {
    setEditingId(null);
    setTitle('');
    setDescription('');
    setTechInput('');
    setGithubUrl('');
    setLiveUrl('');
    setImageUrl('');
    setStatus('Completed');
    setFeatured(false);
    setIsFormOpen(true);
    
    // Focus after render
    setTimeout(() => {
      titleInputRef.current?.focus();
    }, 100);
  };

  const startEdit = (p: Project) => {
    setEditingId(p.id);
    setTitle(p.title);
    setDescription(p.description);
    setTechInput(p.technologies.join(', '));
    setGithubUrl(p.githubUrl);
    setLiveUrl(p.liveUrl);
    setImageUrl(p.imageUrl);
    setStatus(p.status);
    setFeatured(p.featured);
    setIsFormOpen(true);
    
    setTimeout(() => {
      titleInputRef.current?.focus();
    }, 100);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const parsedTech = techInput
      .split(',')
      .map((t) => t.trim())
      .filter((t) => t !== '');

    const projectData = {
      title: title.trim(),
      description: description.trim(),
      technologies: parsedTech,
      githubUrl: githubUrl.trim(),
      liveUrl: liveUrl.trim(),
      imageUrl: imageUrl.trim() || 'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?auto=format&fit=crop&q=80&w=600&h=400',
      status,
      featured,
    };

    if (editingId) {
      updateProject(editingId, projectData);
    } else {
      addProject(projectData);
    }

    setIsFormOpen(false);
    setEditingId(null);
  };

  const handleDelete = (id: string, name: string) => {
    confirm({
      title: 'Delete Project?',
      message: `Are you sure you want to permanently delete the project "${name}" from your portfolio?`,
      onConfirm: () => {
        deleteProject(id);
        if (editingId === id) setIsFormOpen(false);
      },
    });
  };

  // Reordering controls
  const handleMoveUp = (index: number) => {
    if (index === 0) return;
    const currentList = sortedProjects;
    const itemA = currentList[index];
    const itemB = currentList[index - 1];
    reorderProjects(itemA.id, itemB.id);
  };

  const handleMoveDown = (index: number) => {
    const currentList = sortedProjects;
    if (index === currentList.length - 1) return;
    const itemA = currentList[index];
    const itemB = currentList[index + 1];
    reorderProjects(itemA.id, itemB.id);
  };

  // HTML5 Drag and Drop Handlers
  const handleDragStart = (e: React.DragEvent, id: string) => {
    e.dataTransfer.setData('text/plain', id);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent, targetId: string) => {
    e.preventDefault();
    const draggedId = e.dataTransfer.getData('text/plain');
    if (draggedId && draggedId !== targetId) {
      reorderProjects(draggedId, targetId);
    }
  };

  // Extract unique tech tags to build filter list
  const allTechnologies = Array.from(
    new Set(portfolio.projects.flatMap((p) => p.technologies))
  ).sort();

  // Sort project list strictly by order index (smaller is top)
  const sortedProjects = [...portfolio.projects].sort((a, b) => a.order - b.order);

  // Filter based on queries
  const filteredProjects = sortedProjects.filter((p) => {
    const matchesSearch =
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTech = techFilter === 'all' || p.technologies.includes(techFilter);
    const matchesStatus = statusFilter === 'all' || p.status === statusFilter;
    return matchesSearch && matchesTech && matchesStatus;
  });

  return (
    <div className="flex flex-col gap-8 p-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b-4 border-black pb-4">
        <div className="flex flex-col gap-1">
          <h1 className="font-heading font-bold text-3xl sm:text-4xl uppercase tracking-wide">
            Portfolio Projects
          </h1>
          <p className="font-mono text-sm text-neutral-600 dark:text-neutral-400">
            Publish, rearrange, and design high-impact project showcases.
          </p>
        </div>
        <Button color="yellow" onClick={openCreatorForm} className="flex items-center gap-2">
          <PlusCircle size={18} className="stroke-[3]" />
          <span>New Project</span>
        </Button>
      </div>

      {/* Editor Modal/Slider Form */}
      {isFormOpen && (
        <Card color="yellow" className="flex flex-col gap-5 border-4 border-black p-6 rounded-2xl relative animate-in fade-in zoom-in duration-150">
          <div className="flex justify-between items-center border-b-2 border-black pb-2 text-black">
            <h3 className="font-heading font-bold text-xl uppercase tracking-wide">
              {editingId ? 'Edit Project Specifications' : 'Publish New Project Record'}
            </h3>
            <span className="font-mono text-xs font-bold border border-black px-2 py-0.5 bg-black text-white rounded-md">
              {editingId ? 'SAVING' : 'CREATING'}
            </span>
          </div>

          <form onSubmit={handleSave} className="grid grid-cols-1 md:grid-cols-2 gap-6 text-black">
            <div className="flex flex-col gap-4">
              <Input
                ref={titleInputRef}
                label="Project Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. PortfolioForge CMS"
                required
                className="bg-white/90"
              />

              <Textarea
                label="Detailed Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="What does your project do? How was it architected?"
                className="min-h-[120px] bg-white/90"
              />

              <Input
                label="Technologies (comma-separated)"
                value={techInput}
                onChange={(e) => setTechInput(e.target.value)}
                placeholder="React, Framer Motion, CSS"
                className="bg-white/90"
              />
            </div>

            <div className="flex flex-col gap-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="GitHub Repository URL"
                  value={githubUrl}
                  onChange={(e) => setGithubUrl(e.target.value)}
                  placeholder="https://github.com/..."
                  className="bg-white/90"
                />
                <Input
                  label="Live Demo Link"
                  value={liveUrl}
                  onChange={(e) => setLiveUrl(e.target.value)}
                  placeholder="https://example.com"
                  className="bg-white/90"
                />
              </div>

              <Input
                label="Thumbnail Image URL"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="https://images.unsplash.com/..."
                className="bg-white/90"
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
                <Select
                  label="Development Status"
                  value={status}
                  onChange={(e) => setStatus(e.target.value as Project['status'])}
                  options={[
                    { value: 'Completed', label: 'Completed' },
                    { value: 'In Progress', label: 'In Progress' },
                    { value: 'Maintenance', label: 'Maintenance' },
                  ]}
                  className="bg-white/90"
                />

                <div className="flex flex-col gap-2 mt-5">
                  <label className="flex items-center gap-3 font-heading font-bold text-sm uppercase cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={featured}
                      onChange={(e) => setFeatured(e.target.checked)}
                      className="w-5 h-5 accent-black border-2 border-black rounded cursor-pointer"
                    />
                    <span>Flag as Featured</span>
                  </label>
                </div>
              </div>

              <div className="flex gap-3 mt-4 justify-end">
                <Button color="white" onClick={() => setIsFormOpen(false)} className="px-4 py-2">
                  Discard
                </Button>
                <Button color="black" type="submit" className="px-5 py-2">
                  <Check size={16} className="inline mr-1 stroke-[3]" />
                  <span>{editingId ? 'Update' : 'Publish'}</span>
                </Button>
              </div>
            </div>
          </form>
        </Card>
      )}

      {/* Filters bar */}
      <Card className="flex flex-col md:flex-row gap-4 items-center">
        <div className="w-full md:flex-1">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search projects by keywords..."
          />
        </div>

        <div className="flex flex-wrap gap-3 w-full md:w-auto">
          <div className="min-w-[140px] flex-1 md:flex-initial">
            <Select
              value={techFilter}
              onChange={(e) => setTechFilter(e.target.value)}
              options={[
                { value: 'all', label: 'All Technologies' },
                ...allTechnologies.map((t) => ({ value: t, label: t })),
              ]}
              className="py-2.5"
            />
          </div>

          <div className="min-w-[140px] flex-1 md:flex-initial">
            <Select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              options={[
                { value: 'all', label: 'All Statuses' },
                { value: 'Completed', label: 'Completed' },
                { value: 'In Progress', label: 'In Progress' },
                { value: 'Maintenance', label: 'Maintenance' },
              ]}
              className="py-2.5"
            />
          </div>
        </div>
      </Card>

      {/* Projects Timeline/Order list */}
      <div className="flex flex-col gap-5">
        <div className="flex items-center justify-between font-heading font-bold text-lg uppercase tracking-wide border-b-2 border-black pb-2">
          <span>Organize Project Grid</span>
          <span className="font-mono text-xs border-2 border-black px-2 py-0.5 bg-black text-white rounded-md">
            Drag rows or click arrows to sort
          </span>
        </div>

        {filteredProjects.length === 0 ? (
          <div className="text-center py-16 border-4 border-dashed border-black rounded-[20px] bg-white dark:bg-[#1E1E1E]">
            <div className="border-3 border-black p-4 bg-yellow-100 rounded-2xl w-fit mx-auto mb-4 text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <Search size={32} />
            </div>
            <h4 className="font-heading font-bold text-xl uppercase mb-1">No matching projects found</h4>
            <p className="font-mono text-xs text-neutral-500 max-w-sm mx-auto">
              Refine your filters, or click "New Project" to publish your very first development project!
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {filteredProjects.map((p, idx) => (
              <div
                key={p.id}
                draggable
                onDragStart={(e) => handleDragStart(e, p.id)}
                onDragOver={handleDragOver}
                onDrop={(e) => handleDrop(e, p.id)}
                className="
                  border-4 border-black p-5 rounded-[20px] bg-white dark:bg-[#1E1E1E] dark:text-white flex flex-col md:flex-row items-center justify-between gap-5
                  shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.15)]
                  hover:scale-[1.005] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] transition-all cursor-grab active:cursor-grabbing
                "
              >
                {/* Drag Handle & Left Thumbnail */}
                <div className="flex items-center gap-4 w-full md:w-auto flex-1">
                  <div className="hidden sm:flex items-center text-neutral-400 cursor-grab">
                    <GripVertical size={20} className="stroke-[3]" />
                  </div>
                  
                  {/* Image thumbnail */}
                  <div className="border-3 border-black w-24 h-16 rounded-xl overflow-hidden shrink-0 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] bg-neutral-100">
                    <img src={p.imageUrl} alt={p.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>

                  <div className="flex flex-col gap-1 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="font-heading font-bold text-lg leading-tight uppercase">{p.title}</h4>
                      {p.featured && (
                        <span className="flex items-center gap-0.5 border border-black bg-[#FFD93D] text-black px-1.5 py-0.5 rounded-md font-mono text-[9px] font-bold">
                          <Star size={10} className="fill-black shrink-0" />
                          <span>FEATURED</span>
                        </span>
                      )}
                      <span className={`border border-black px-1.5 py-0.5 rounded-md font-mono text-[9px] font-bold ${p.status === 'Completed' ? 'bg-[#6BCB77] text-black' : p.status === 'In Progress' ? 'bg-[#5BC0EB]' : 'bg-[#FF6B9E] text-white'}`}>
                        {p.status.toUpperCase()}
                      </span>
                    </div>
                    <p className="font-mono text-xs text-neutral-500 dark:text-neutral-400 line-clamp-1 max-w-xl">
                      {p.description}
                    </p>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {p.technologies.map((t) => (
                        <span key={t} className="border border-black bg-neutral-100 dark:bg-[#2D2D2D] dark:text-neutral-300 px-1.5 py-0.5 rounded-md font-mono text-[10px] font-bold">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right controls */}
                <div className="flex items-center gap-4 justify-between w-full md:w-auto shrink-0 border-t-2 md:border-t-0 border-neutral-100 dark:border-neutral-800 pt-3 md:pt-0">
                  {/* Up/Down buttons */}
                  <div className="flex gap-1.5">
                    <button
                      onClick={() => handleMoveUp(idx)}
                      disabled={idx === 0}
                      className="border-2 border-black p-1.5 bg-white text-black dark:bg-[#2C2C2C] dark:text-white rounded-lg hover:bg-[#FFD93D] disabled:opacity-30 disabled:hover:bg-white transition-all cursor-pointer"
                      title="Move Project Up"
                    >
                      <ArrowUp size={14} />
                    </button>
                    <button
                      onClick={() => handleMoveDown(idx)}
                      disabled={idx === filteredProjects.length - 1}
                      className="border-2 border-black p-1.5 bg-white text-black dark:bg-[#2C2C2C] dark:text-white rounded-lg hover:bg-[#FFD93D] disabled:opacity-30 disabled:hover:bg-white transition-all cursor-pointer"
                      title="Move Project Down"
                    >
                      <ArrowDown size={14} />
                    </button>
                  </div>

                  {/* Actions buttons */}
                  <div className="flex gap-1.5">
                    <button
                      onClick={() => startEdit(p)}
                      className="border-2 border-black p-2 bg-white text-black dark:bg-[#2C2C2C] dark:text-white rounded-xl hover:bg-[#5BC0EB] shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all cursor-pointer"
                      title="Edit project"
                    >
                      <Edit3 size={14} />
                    </button>
                    <button
                      onClick={() => handleDelete(p.id, p.title)}
                      className="border-2 border-black p-2 bg-white text-[#FF6B9E] dark:bg-[#2C2C2C] rounded-xl hover:bg-[#FF6B9E] hover:text-white shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all cursor-pointer"
                      title="Delete project"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
