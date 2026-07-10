import React from 'react';
import { 
  Github, Linkedin, Globe, Mail, Phone, MapPin, FileText, 
  ExternalLink, Trophy, Send 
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

export const MinimalistTemplate: React.FC<TemplateProps> = ({ portfolio, contactForm }) => {
  const { profile, skills, projects, experience, education, certificates, achievements, themeSettings } = portfolio;
  const { contactName, contactEmail, contactMsg, setContactName, setContactEmail, setContactMsg, handleSendMessage } = contactForm;

  const radiusMap = {
    none: 'rounded-none',
    sm: 'rounded-sm',
    md: 'rounded-md',
    lg: 'rounded-lg',
    xl: 'rounded-2xl',
  };
  const radiusClass = radiusMap[themeSettings.cardRadius] || 'rounded-none';
  const accentColor = themeSettings.accentColor;

  return (
    <div className="max-w-6xl mx-auto px-6 mt-12 pb-16 flex flex-col gap-20 text-neutral-900 dark:text-neutral-100 font-sans">
      
      {/* HEADER SECTION: Big Typography Hero */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-12 border-b border-neutral-300 dark:border-neutral-800 pb-12 items-start">
        <div className="lg:col-span-2 flex flex-col gap-6">
          <span className="font-mono text-xs uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
            [ PORTFOLIO / SPECIFICATION ]
          </span>
          <h1 className="font-heading font-black text-5xl sm:text-7xl uppercase tracking-tighter leading-none text-black dark:text-white">
            {profile.name || 'Anonymous Developer'}
          </h1>
          <p 
            style={{ color: accentColor === '#FFFFFF' ? '#FF6B9E' : accentColor }}
            className="font-mono text-sm sm:text-base font-bold uppercase tracking-wider"
          >
            // {profile.headline || 'Creative Full-Stack Web Architect'}
          </p>
          <p className="text-neutral-600 dark:text-neutral-400 text-base sm:text-lg max-w-2xl leading-relaxed mt-2">
            {profile.about || 'Provide details about your experience inside the CMS.'}
          </p>
        </div>

        {/* Profile Picture with minimalist border framing */}
        <div className="flex justify-start lg:justify-end">
          <div className={`w-64 h-64 border-2 border-neutral-300 dark:border-neutral-800 p-2 bg-neutral-50 dark:bg-[#1A1A1A] ${radiusClass}`}>
            <div className={`w-full h-full overflow-hidden border border-neutral-200 dark:border-neutral-700 bg-neutral-200 dark:bg-neutral-800 ${radiusClass}`}>
              {profile.profilePicture ? (
                <img
                  src={profile.profilePicture}
                  alt={profile.name}
                  className="w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all duration-300"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="w-full h-full bg-[#1A1A1A] flex items-center justify-center font-bold text-5xl text-white">
                  {profile.name?.charAt(0) || 'P'}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* CORE SKILLS & TECH STACK: Dynamic Minimal List */}
      {skills.length > 0 && (
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-8 border-b border-neutral-300 dark:border-neutral-800 pb-12">
          <div className="flex flex-col gap-2">
            <h2 className="font-heading font-black text-3xl uppercase tracking-tight text-black dark:text-white">
              Capabilities
            </h2>
            <p className="font-mono text-xs text-neutral-500">
              Validated technology stack and professional skill levels.
            </p>
          </div>

          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-6">
            {skills.map((skill) => (
              <div key={skill.id} className="flex flex-col gap-1 border-b border-neutral-200 dark:border-neutral-800 pb-3">
                <div className="flex justify-between items-end text-sm">
                  <span className="font-bold text-neutral-800 dark:text-neutral-200">{skill.name}</span>
                  <span className="font-mono text-xs text-neutral-400">{skill.level}%</span>
                </div>
                <div className="w-full bg-neutral-100 dark:bg-neutral-800 h-1 overflow-hidden">
                  <div 
                    className="h-full bg-black dark:bg-white" 
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* RECENT RELEASES: Modern Asymmetric Bento Grid */}
      {projects.length > 0 && (
        <section className="flex flex-col gap-8 border-b border-neutral-300 dark:border-neutral-800 pb-12">
          <div className="flex justify-between items-end">
            <h2 className="font-heading font-black text-3xl uppercase tracking-tight text-black dark:text-white">
              Selected Projects
            </h2>
            <span className="font-mono text-xs text-neutral-500 dark:text-neutral-400 hidden sm:block">
              TOTAL COMPILATIONS: {projects.length}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((proj, idx) => (
              <div 
                key={proj.id} 
                className={`border border-neutral-300 dark:border-neutral-800 overflow-hidden flex flex-col justify-between bg-neutral-50 dark:bg-[#1E1E1E] ${radiusClass}`}
              >
                <div>
                  <div className="h-56 w-full overflow-hidden bg-neutral-200 border-b border-neutral-300 dark:border-neutral-800">
                    <img src={proj.imageUrl} alt={proj.title} className="w-full h-full object-cover filter contrast-110" referrerPolicy="no-referrer" />
                  </div>
                  <div className="p-6 flex flex-col gap-3">
                    <div className="flex justify-between items-start gap-2">
                      <h3 className="font-bold text-lg uppercase text-black dark:text-white">{proj.title}</h3>
                      <span className="text-[9px] font-mono border border-black dark:border-white px-2 py-0.5 rounded">
                        {proj.status}
                      </span>
                    </div>
                    <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed font-mono">
                      {proj.description}
                    </p>
                  </div>
                </div>

                <div className="p-6 border-t border-neutral-200 dark:border-neutral-800 flex justify-between items-center text-xs font-mono">
                  <div className="flex gap-4">
                    {proj.githubUrl && (
                      <a href={proj.githubUrl} target="_blank" rel="noopener noreferrer" className="hover:underline font-bold text-black dark:text-white flex items-center gap-1">
                        <span>Source</span>
                        <ExternalLink size={10} />
                      </a>
                    )}
                    {proj.liveUrl && (
                      <a href={proj.liveUrl} target="_blank" rel="noopener noreferrer" className="hover:underline font-bold text-black dark:text-white flex items-center gap-1">
                        <span>Deploy</span>
                        <ExternalLink size={10} />
                      </a>
                    )}
                  </div>
                  {proj.featured && <span className="font-bold bg-black text-white dark:bg-white dark:text-black px-1.5 py-0.5 text-[9px]">FEATURED</span>}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* MILESTONES & HISTORY */}
      {experience.length > 0 && (
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-8 border-b border-neutral-300 dark:border-neutral-800 pb-12">
          <div className="flex flex-col gap-2">
            <h2 className="font-heading font-black text-3xl uppercase tracking-tight text-black dark:text-white">
              Experience
            </h2>
            <p className="font-mono text-xs text-neutral-500">
              Professional history and contributions.
            </p>
          </div>

          <div className="lg:col-span-2 flex flex-col gap-10">
            {experience.map((exp) => (
              <div key={exp.id} className="flex flex-col gap-2.5">
                <div className="flex justify-between items-baseline flex-wrap gap-2 border-b border-neutral-200 dark:border-neutral-800 pb-2">
                  <h3 className="font-bold text-lg text-black dark:text-white uppercase">{exp.role}</h3>
                  <span className="font-mono text-xs text-neutral-400">{exp.dates}</span>
                </div>
                <div className="font-mono text-xs text-[#FF6B9E] font-bold uppercase">{exp.company}</div>
                <p className="text-sm text-neutral-600 dark:text-neutral-400 whitespace-pre-wrap leading-relaxed">
                  {exp.description}
                </p>
                {exp.skillsUsed.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-1">
                    {exp.skillsUsed.map(skill => (
                      <span key={skill} className="border border-neutral-300 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-800 px-1.5 py-0.5 rounded font-mono text-[9px]">
                        {skill}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* RECENT EDUCATION & CREDENTIALS */}
      {education.length > 0 && (
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-8 border-b border-neutral-300 dark:border-neutral-800 pb-12">
          <div className="flex flex-col gap-2">
            <h2 className="font-heading font-black text-3xl uppercase tracking-tight text-black dark:text-white">
              Education
            </h2>
          </div>

          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-8">
            {education.map((edu) => (
              <div key={edu.id} className="border border-neutral-200 dark:border-neutral-800 p-5 bg-neutral-50 dark:bg-neutral-900 flex flex-col gap-2">
                <div className="border-b border-neutral-200 dark:border-neutral-800 pb-2">
                  <h3 className="font-bold text-sm uppercase text-black dark:text-white">{edu.college}</h3>
                  <span className="font-mono text-xs text-neutral-400">{edu.degree}</span>
                </div>
                <div className="font-mono text-[10px] text-neutral-500 flex justify-between">
                  <span>Grade: {edu.cgpa}</span>
                  <span>{edu.dates}</span>
                </div>
                <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed mt-1">
                  {edu.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* CONTACT DIRECTORY: Swiss Grid */}
      <section className="flex flex-col gap-8 pb-12">
        <h2 className="font-heading font-black text-3xl uppercase tracking-tight text-black dark:text-white">
          Contact Coordinates
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="flex flex-col gap-4 font-mono text-xs text-neutral-600 dark:text-neutral-400">
            <div className="border-b border-neutral-200 dark:border-neutral-800 pb-2">
              <span className="font-bold text-black dark:text-white uppercase block mb-1">Details</span>
              <span>Available for freelance contracts or corporate placements worldwide.</span>
            </div>
            {profile.email && (
              <div>
                <span className="font-bold block text-black dark:text-white">EMAIL:</span>
                <span className="underline">{profile.email}</span>
              </div>
            )}
            {profile.phone && (
              <div>
                <span className="font-bold block text-black dark:text-white">TELEPHONE:</span>
                <span>{profile.phone}</span>
              </div>
            )}
            {profile.location && (
              <div>
                <span className="font-bold block text-black dark:text-white">COORDINATES:</span>
                <span>{profile.location}</span>
              </div>
            )}
          </div>

          <div className="lg:col-span-2">
            <form onSubmit={handleSendMessage} className="flex flex-col gap-4 text-xs font-mono">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="font-bold text-neutral-700 dark:text-neutral-300">SENDER_NAME</label>
                  <input
                    type="text"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    required
                    className="border border-neutral-300 dark:border-neutral-800 p-2.5 bg-neutral-50 dark:bg-neutral-900 text-black dark:text-white focus:outline-none"
                    placeholder="e.g. Satoshi"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="font-bold text-neutral-700 dark:text-neutral-300">SENDER_EMAIL</label>
                  <input
                    type="email"
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    required
                    className="border border-neutral-300 dark:border-neutral-800 p-2.5 bg-neutral-50 dark:bg-neutral-900 text-black dark:text-white focus:outline-none"
                    placeholder="satoshi@bitcoin.org"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-bold text-neutral-700 dark:text-neutral-300">MESSAGE_BODY</label>
                <textarea
                  value={contactMsg}
                  onChange={(e) => setContactMsg(e.target.value)}
                  required
                  className="border border-neutral-300 dark:border-neutral-800 p-2.5 bg-neutral-50 dark:bg-neutral-900 text-black dark:text-white focus:outline-none min-h-[100px]"
                  placeholder="Insert your request..."
                />
              </div>

              <button
                type="submit"
                className="bg-black text-white dark:bg-white dark:text-black py-3 px-6 uppercase font-bold tracking-widest hover:bg-neutral-800 transition-colors cursor-pointer text-center w-full"
              >
                SUBMIT_MESSAGE()
              </button>
            </form>
          </div>
        </div>
      </section>

    </div>
  );
};
