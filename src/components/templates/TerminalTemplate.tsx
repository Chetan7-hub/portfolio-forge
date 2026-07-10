import React, { useState } from 'react';
import { 
  Github, Linkedin, Globe, Mail, Phone, MapPin, FileText, 
  ExternalLink, Calendar, Trophy, Star, Send, Folder, Terminal, Eye, File, ChevronRight
} from 'lucide-react';
import { PortfolioData } from '../../types';

interface TemplateProps {
  portfolio: PortfolioData;
  contactForm: {
    contactName: string;
    contactEmail: string;
    contactMsg: string;
    setContactName: (val: string) => void;
    setContactEmail: (val: string) => void;
    setContactMsg: (val: string) => void;
    handleSendMessage: (e: React.FormEvent) => void;
  };
}

export const TerminalTemplate: React.FC<TemplateProps> = ({ portfolio, contactForm }) => {
  const { profile, skills, projects, experience, education, certificates, achievements, themeSettings } = portfolio;
  const { contactName, contactEmail, contactMsg, setContactName, setContactEmail, setContactMsg, handleSendMessage } = contactForm;

  const [activeTab, setActiveTab] = useState<'all' | 'profile' | 'skills' | 'projects' | 'experience' | 'contact'>('all');
  const [terminalLogs, setTerminalLogs] = useState<string[]>([
    'Initializing BrutalShell v4.2...',
    'Loading core dev environment configuration...',
    'Syncing local storage state...',
    'System ready. Enter commands or select files.'
  ]);

  const addLog = (cmd: string, output: string[]) => {
    setTerminalLogs((prev) => [...prev, `alex@brutal-os:~$ ${cmd}`, ...output]);
  };

  const handleFileClick = (tab: 'all' | 'profile' | 'skills' | 'projects' | 'experience' | 'contact', fileName: string) => {
    setActiveTab(tab);
    addLog(`cat ./${fileName}`, [
      `Reading file content: ${fileName}...`,
      `Rendered successfully in active viewport.`
    ]);
  };

  const accentColor = themeSettings.accentColor;

  return (
    <div className="max-w-6xl mx-auto px-4 mt-8 font-mono pb-12 text-green-400">
      
      {/* Main Terminal Window Frame */}
      <div className="border-4 border-black bg-[#0B0F12] rounded-2xl overflow-hidden shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] dark:shadow-[8px_8px_0px_0px_rgba(255,255,255,0.1)] flex flex-col">
        
        {/* Terminal Header Bar */}
        <div className="bg-black border-b-4 border-black p-3 flex items-center justify-between text-white">
          <div className="flex items-center gap-2">
            <div className="w-3.5 h-3.5 rounded-full bg-red-500 border border-black" />
            <div className="w-3.5 h-3.5 rounded-full bg-yellow-400 border border-black" />
            <div className="w-3.5 h-3.5 rounded-full bg-green-500 border border-black" />
            <span className="text-xs font-bold uppercase tracking-wider ml-2 flex items-center gap-1.5 opacity-80 text-neutral-300">
              <Terminal size={14} className="text-green-400" />
              <span>brutal-os - portfolio_viewer.sh</span>
            </span>
          </div>
          <div className="flex items-center gap-1 bg-neutral-900 border border-neutral-700 px-2 py-0.5 rounded text-[10px] text-green-400">
            <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-ping" />
            <span>SHELL_ONLINE</span>
          </div>
        </div>

        {/* Dynamic Dual Panel Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-4 min-h-[600px]">
          
          {/* Left Panel: Sidebar File Explorer */}
          <div className="lg:col-span-1 border-r-4 lg:border-r-4 border-black p-4 bg-[#11161B] flex flex-col gap-5 select-none">
            <div className="flex flex-col gap-1">
              <span className="text-xs text-neutral-500 font-bold uppercase tracking-wide">Workspace Root</span>
              <div className="flex items-center gap-1.5 text-yellow-500 font-bold text-sm">
                <Folder size={14} />
                <span>/alexbrutal_dev</span>
              </div>
            </div>

            {/* Tree listing */}
            <div className="flex flex-col gap-2.5 text-xs text-neutral-300">
              <button 
                onClick={() => handleFileClick('all', 'index.html')}
                className={`flex items-center gap-2 w-full text-left p-1.5 rounded transition-colors ${activeTab === 'all' ? 'bg-green-950 text-green-400 border border-green-800' : 'hover:bg-neutral-800'}`}
              >
                <ChevronRight size={12} className={activeTab === 'all' ? 'rotate-95 text-green-400' : ''} />
                <File size={13} className="text-[#5BC0EB]" />
                <span className="font-bold">index.html (All)</span>
              </button>

              <button 
                onClick={() => handleFileClick('profile', 'profile.sh')}
                className={`flex items-center gap-2 w-full text-left p-1.5 rounded transition-colors ${activeTab === 'profile' ? 'bg-green-950 text-green-400 border border-green-800' : 'hover:bg-neutral-800'}`}
              >
                <ChevronRight size={12} className={activeTab === 'profile' ? 'rotate-95 text-green-400' : ''} />
                <Terminal size={13} className="text-[#FF6B9E]" />
                <span>profile.sh</span>
              </button>

              <button 
                onClick={() => handleFileClick('skills', 'skills.txt')}
                className={`flex items-center gap-2 w-full text-left p-1.5 rounded transition-colors ${activeTab === 'skills' ? 'bg-green-950 text-green-400 border border-green-800' : 'hover:bg-neutral-800'}`}
              >
                <ChevronRight size={12} className={activeTab === 'skills' ? 'rotate-95 text-green-400' : ''} />
                <FileText size={13} className="text-[#FFD93D]" />
                <span>skills.txt</span>
              </button>

              <button 
                onClick={() => handleFileClick('projects', 'projects.bin')}
                className={`flex items-center gap-2 w-full text-left p-1.5 rounded transition-colors ${activeTab === 'projects' ? 'bg-green-950 text-green-400 border border-green-800' : 'hover:bg-neutral-800'}`}
              >
                <ChevronRight size={12} className={activeTab === 'projects' ? 'rotate-95 text-green-400' : ''} />
                <Terminal size={13} className="text-[#6BCB77]" />
                <span>projects.bin</span>
              </button>

              <button 
                onClick={() => handleFileClick('experience', 'milestones.log')}
                className={`flex items-center gap-2 w-full text-left p-1.5 rounded transition-colors ${activeTab === 'experience' ? 'bg-green-950 text-green-400 border border-green-800' : 'hover:bg-neutral-800'}`}
              >
                <ChevronRight size={12} className={activeTab === 'experience' ? 'rotate-95 text-green-400' : ''} />
                <FileText size={13} className="text-[#9B5DE5]" />
                <span>milestones.log</span>
              </button>

              <button 
                onClick={() => handleFileClick('contact', 'contact.cfg')}
                className={`flex items-center gap-2 w-full text-left p-1.5 rounded transition-colors ${activeTab === 'contact' ? 'bg-green-950 text-green-400 border border-green-800' : 'hover:bg-neutral-800'}`}
              >
                <ChevronRight size={12} className={activeTab === 'contact' ? 'rotate-95 text-green-400' : ''} />
                <FileText size={13} className="text-white" />
                <span>contact.cfg</span>
              </button>
            </div>

            {/* Quick logs preview pane */}
            <div className="mt-auto border-t-2 border-black pt-3">
              <span className="text-[10px] text-neutral-500 uppercase tracking-wider block mb-1">Process Monitor</span>
              <div className="h-24 bg-black border border-green-900 rounded p-1.5 text-[9px] text-green-500 overflow-y-auto font-mono flex flex-col gap-1 scrollbar-thin">
                {terminalLogs.slice(-6).map((log, i) => (
                  <div key={i} className="truncate">{log}</div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Panel: Code Workspace Render */}
          <div className="lg:col-span-3 p-6 flex flex-col gap-8 bg-[#090D10] overflow-y-auto max-h-[750px]">
            
            {/* PROFILE / HERO SECTION */}
            {(activeTab === 'all' || activeTab === 'profile') && (
              <div className="border border-green-900 rounded-lg p-5 bg-[#0C1216] flex flex-col gap-5 relative">
                <div className="absolute top-2 right-2 border border-green-900 px-1.5 py-0.5 rounded text-[9px] bg-black text-green-400 uppercase">
                  SECTION: PROFILE
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-6">
                  {/* Avatar box styled as green radar screen */}
                  <div className="relative w-36 h-36 border-2 border-green-500 p-1 bg-black rounded-lg shrink-0 flex items-center justify-center">
                    <div className="absolute inset-0 bg-gradient-to-t from-green-500/10 to-transparent pointer-events-none" />
                    {profile.profilePicture ? (
                      <img 
                        src={profile.profilePicture} 
                        alt={profile.name} 
                        className="w-full h-full object-cover filter grayscale sepia brightness-90 contrast-125 rounded"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <span className="font-bold text-4xl">{profile.name?.charAt(0) || 'A'}</span>
                    )}
                  </div>

                  <div className="flex flex-col gap-2 text-center sm:text-left w-full">
                    <div className="font-bold text-2xl uppercase tracking-wider text-white">
                      {profile.name || 'Anonymous Developer'}
                    </div>
                    <div className="text-xs text-[#FF6B9E] font-bold uppercase">
                      &gt; {profile.headline || 'Creative Full-Stack Web Architect'}
                    </div>
                    <p className="text-xs text-neutral-300 leading-relaxed mt-1">
                      {profile.about || 'Provide details about your experience inside the CMS.'}
                    </p>
                  </div>
                </div>

                {/* Social links styled as terminal commands */}
                <div className="border-t border-green-900/30 pt-4 flex flex-wrap gap-3 justify-center sm:justify-start">
                  {profile.email && (
                    <a href={`mailto:${profile.email}`} className="text-xs text-neutral-300 hover:text-green-400 flex items-center gap-1.5">
                      <Mail size={12} />
                      <span className="underline">mail_to({profile.email})</span>
                    </a>
                  )}
                  {profile.github && (
                    <a href={profile.github} target="_blank" rel="noopener noreferrer" className="text-xs text-neutral-300 hover:text-[#5BC0EB] flex items-center gap-1.5">
                      <Github size={12} />
                      <span className="underline">github.com/{profile.github.split('/').pop()}</span>
                    </a>
                  )}
                  {profile.linkedin && (
                    <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="text-xs text-neutral-300 hover:text-[#FF6B9E] flex items-center gap-1.5">
                      <Linkedin size={12} />
                      <span className="underline">linkedin_id</span>
                    </a>
                  )}
                </div>
              </div>
            )}

            {/* TECHNICAL STACK / SKILLS */}
            {(activeTab === 'all' || activeTab === 'skills') && skills.length > 0 && (
              <div className="border border-green-900 rounded-lg p-5 bg-[#0C1216] flex flex-col gap-4 relative">
                <div className="absolute top-2 right-2 border border-green-900 px-1.5 py-0.5 rounded text-[9px] bg-black text-green-400 uppercase">
                  SECTION: TECH_STACK
                </div>
                <h3 className="font-bold text-sm text-white uppercase border-b border-green-900 pb-1.5 w-fit">
                  [skills.txt] - Compiled Skill Sets
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {skills.map((skill) => (
                    <div key={skill.id} className="border border-green-900/40 p-3 bg-black rounded flex flex-col gap-1">
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-white font-bold">{skill.name}</span>
                        <span className="text-neutral-500 font-mono text-[10px]">{skill.level}/100 pts</span>
                      </div>
                      <div className="w-full bg-neutral-900 h-2.5 rounded overflow-hidden relative border border-green-900">
                        <div 
                          className="h-full bg-green-500"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* FEATURED PROJECTS */}
            {(activeTab === 'all' || activeTab === 'projects') && projects.length > 0 && (
              <div className="border border-green-900 rounded-lg p-5 bg-[#0C1216] flex flex-col gap-4 relative">
                <div className="absolute top-2 right-2 border border-green-900 px-1.5 py-0.5 rounded text-[9px] bg-black text-green-400 uppercase">
                  SECTION: REPOSITORIES
                </div>
                <h3 className="font-bold text-sm text-white uppercase border-b border-green-900 pb-1.5 w-fit">
                  [projects.bin] - Binary Executables
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {projects.map((proj) => (
                    <div key={proj.id} className="border border-green-900 bg-black rounded-lg overflow-hidden flex flex-col justify-between p-3.5 gap-3.5">
                      <div className="flex flex-col gap-2">
                        <div className="flex justify-between items-start gap-2">
                          <span className="text-white font-bold text-sm uppercase truncate">{proj.title}</span>
                          <span className="border border-green-900 text-[8px] px-1 bg-green-950 font-bold rounded">
                            {proj.status.toUpperCase()}
                          </span>
                        </div>
                        <p className="text-[11px] text-neutral-400 leading-relaxed min-h-[45px]">
                          {proj.description}
                        </p>
                        <div className="flex flex-wrap gap-1">
                          {proj.technologies.map(t => (
                            <span key={t} className="border border-green-900 text-[8px] text-green-400 px-1 py-0.5 rounded bg-neutral-950">
                              #{t.toLowerCase()}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center justify-between border-t border-green-900/30 pt-2 text-[10px]">
                        <div className="flex gap-2">
                          {proj.githubUrl && (
                            <a href={proj.githubUrl} target="_blank" rel="noopener noreferrer" className="hover:underline text-green-400 flex items-center gap-1">
                              <Github size={10} />
                              <span>[source]</span>
                            </a>
                          )}
                          {proj.liveUrl && (
                            <a href={proj.liveUrl} target="_blank" rel="noopener noreferrer" className="hover:underline text-[#5BC0EB] flex items-center gap-1">
                              <Globe size={10} />
                              <span>[run]</span>
                            </a>
                          )}
                        </div>
                        {proj.featured && <span className="text-yellow-400 text-[8px] font-bold">★ FEATURED</span>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* MILESTONES / WORK HISTORY */}
            {(activeTab === 'all' || activeTab === 'experience') && (experience.length > 0 || education.length > 0) && (
              <div className="border border-green-900 rounded-lg p-5 bg-[#0C1216] flex flex-col gap-4 relative">
                <div className="absolute top-2 right-2 border border-green-900 px-1.5 py-0.5 rounded text-[9px] bg-black text-green-400 uppercase">
                  SECTION: HISTORY
                </div>
                <h3 className="font-bold text-sm text-white uppercase border-b border-green-900 pb-1.5 w-fit">
                  [milestones.log] - Logged Career Milestones
                </h3>

                <div className="flex flex-col gap-4 text-xs">
                  {experience.map((exp) => (
                    <div key={exp.id} className="border-l-2 border-green-900 pl-4 py-1 flex flex-col gap-1.5">
                      <div className="flex justify-between items-start flex-wrap gap-2">
                        <div>
                          <span className="text-white font-bold">{exp.role}</span>
                          <span className="text-neutral-500"> @ {exp.company}</span>
                        </div>
                        <span className="text-green-500 font-mono text-[10px] bg-green-950 px-1 rounded border border-green-900">
                          {exp.dates}
                        </span>
                      </div>
                      <p className="text-neutral-400 text-[11px] leading-relaxed">
                        {exp.description}
                      </p>
                    </div>
                  ))}

                  {education.map((edu) => (
                    <div key={edu.id} className="border-l-2 border-green-900 pl-4 py-1 flex flex-col gap-1.5">
                      <div className="flex justify-between items-start flex-wrap gap-2">
                        <div>
                          <span className="text-white font-bold">{edu.college}</span>
                          <span className="text-[#FF6B9E]"> [{edu.degree}]</span>
                        </div>
                        <span className="text-green-500 font-mono text-[10px] bg-green-950 px-1 rounded border border-green-900">
                          GPA: {edu.cgpa}
                        </span>
                      </div>
                      <p className="text-neutral-400 text-[11px] leading-relaxed">
                        {edu.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* CONTACT / CONFIG FORM */}
            {(activeTab === 'all' || activeTab === 'contact') && (
              <div className="border border-green-900 rounded-lg p-5 bg-[#0C1216] flex flex-col gap-4 relative">
                <div className="absolute top-2 right-2 border border-green-900 px-1.5 py-0.5 rounded text-[9px] bg-black text-green-400 uppercase">
                  SECTION: COMMUNICATIONS
                </div>
                <h3 className="font-bold text-sm text-white uppercase border-b border-green-900 pb-1.5 w-fit">
                  [contact.cfg] - Direct Communication Uplink
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  <div className="border border-green-900/60 p-4 rounded bg-black flex flex-col gap-3 justify-between">
                    <div>
                      <div className="text-xs text-white font-bold uppercase mb-2">Host Coordinates</div>
                      <div className="flex flex-col gap-2 text-[11px] text-neutral-400">
                        {profile.email && <div>EMAIL: {profile.email}</div>}
                        {profile.phone && <div>PHONE: {profile.phone}</div>}
                        {profile.location && <div>LOCATION: {profile.location}</div>}
                      </div>
                    </div>
                    <div className="text-[9px] border border-green-900 text-green-400 text-center p-1 uppercase">
                      SOCKET_STATUS: LISTEN
                    </div>
                  </div>

                  <div className="md:col-span-2 border border-green-900 p-4 rounded bg-black">
                    <form onSubmit={handleSendMessage} className="flex flex-col gap-3.5 text-xs text-neutral-300">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="flex flex-col gap-1">
                          <label className="font-bold text-[10px] uppercase text-green-400">sender_name.val</label>
                          <input 
                            type="text" 
                            value={contactName}
                            onChange={e => setContactName(e.target.value)}
                            required
                            placeholder="e.g. Satoshi"
                            className="bg-neutral-900 border border-green-950 p-2 text-xs rounded text-green-400 focus:border-green-500 focus:outline-none font-mono"
                          />
                        </div>
                        <div className="flex flex-col gap-1">
                          <label className="font-bold text-[10px] uppercase text-green-400">sender_email.val</label>
                          <input 
                            type="email" 
                            value={contactEmail}
                            onChange={e => setContactEmail(e.target.value)}
                            required
                            placeholder="satoshi@bitcoin.org"
                            className="bg-neutral-900 border border-green-950 p-2 text-xs rounded text-green-400 focus:border-green-500 focus:outline-none font-mono"
                          />
                        </div>
                      </div>

                      <div className="flex flex-col gap-1">
                        <label className="font-bold text-[10px] uppercase text-green-400">message_payload.str</label>
                        <textarea 
                          value={contactMsg}
                          onChange={e => setContactMsg(e.target.value)}
                          required
                          placeholder="Describe your request..."
                          className="bg-neutral-900 border border-green-950 p-2 text-xs rounded text-green-400 focus:border-green-500 focus:outline-none font-mono min-h-[80px]"
                        />
                      </div>

                      <button 
                        type="submit"
                        className="bg-green-950 hover:bg-green-900 text-green-400 border-2 border-green-400 p-2.5 font-bold uppercase tracking-wider rounded cursor-pointer transition-colors text-center w-full"
                      >
                        &gt; execute_send_message_sim()
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
};
