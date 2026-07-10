import React from 'react';
import { 
  Github, Linkedin, Globe, Mail, Phone, MapPin, FileText, 
  ExternalLink, Calendar, Trophy, Star, Sparkles, Send 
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

export const DefaultTemplate: React.FC<TemplateProps> = ({ portfolio, contactForm }) => {
  const { profile, skills, projects, experience, education, certificates, achievements, themeSettings } = portfolio;
  const { contactName, contactEmail, contactMsg, setContactName, setContactEmail, setContactMsg, handleSendMessage } = contactForm;

  const radiusMap = {
    none: 'rounded-none',
    sm: 'rounded-sm',
    md: 'rounded-md',
    lg: 'rounded-lg',
    xl: 'rounded-[20px]',
  };
  const radiusClass = radiusMap[themeSettings.cardRadius] || 'rounded-[20px]';
  const accentColorClass = themeSettings.accentColor;

  return (
    <div className="max-w-5xl mx-auto px-6 mt-12 flex flex-col gap-16">
      
      {/* HERO SECTION */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center border-b-4 border-black dark:border-white/20 pb-12">
        <div className="flex justify-center md:justify-start">
          <div 
            className={`
              relative border-4 border-black dark:border-white w-56 h-56 overflow-hidden 
              shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] dark:shadow-[6px_6px_0px_0px_rgba(255,255,255,0.15)]
              ${radiusClass} bg-white dark:bg-neutral-800
            `}
          >
            {profile.profilePicture ? (
              <img
                src={profile.profilePicture}
                alt={profile.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200';
                }}
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="w-full h-full bg-[#9B5DE5] flex items-center justify-center font-heading font-bold text-6xl text-white">
                {profile.name ? profile.name.charAt(0).toUpperCase() : 'D'}
              </div>
            )}
          </div>
        </div>

        <div className="md:col-span-2 flex flex-col gap-5 text-center md:text-left">
          <div className="flex flex-col gap-2">
            <h1 className="font-heading font-bold text-4xl sm:text-5xl uppercase tracking-tighter text-black dark:text-white leading-none">
              {profile.name || 'Anonymous Developer'}
            </h1>
            <p 
              style={{ color: accentColorClass === '#FFFFFF' ? '#FF6B9E' : accentColorClass }}
              className="font-mono text-sm sm:text-base font-bold uppercase tracking-wider"
            >
              {profile.headline || 'Creative Full-Stack Web Architect'}
            </p>
          </div>

          <p className="text-neutral-700 dark:text-neutral-300 max-w-xl text-sm sm:text-base">
            {profile.about || 'Provide details about your experience, interests, and motivations inside the CMS Profile Editor tab.'}
          </p>

          <div className="flex flex-wrap gap-2.5 justify-center md:justify-start mt-2">
            {profile.email && (
              <a
                href={`mailto:${profile.email}`}
                className="border-2 border-black dark:border-white px-3.5 py-1.5 bg-white hover:bg-[#FFD93D] dark:bg-[#1E1E1E] dark:hover:bg-[#FFD93D] dark:hover:text-black text-black dark:text-white font-mono text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.15)] transition-all"
              >
                <Mail size={12} />
                <span>Email</span>
              </a>
            )}
            {profile.github && (
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="border-2 border-black dark:border-white px-3.5 py-1.5 bg-white hover:bg-[#5BC0EB] dark:bg-[#1E1E1E] dark:hover:bg-[#5BC0EB] dark:hover:text-black text-black dark:text-white font-mono text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.15)] transition-all"
              >
                <Github size={12} />
                <span>GitHub</span>
              </a>
            )}
            {profile.linkedin && (
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="border-2 border-black dark:border-white px-3.5 py-1.5 bg-white hover:bg-[#FF6B9E] dark:bg-[#1E1E1E] dark:hover:bg-[#FF6B9E] dark:hover:text-black text-black dark:text-white font-mono text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.15)] transition-all"
              >
                <Linkedin size={12} />
                <span>LinkedIn</span>
              </a>
            )}
            {profile.resumeLink && (
              <a
                href={profile.resumeLink}
                target="_blank"
                rel="noopener noreferrer"
                className="border-2 border-black dark:border-white px-3.5 py-1.5 bg-white hover:bg-[#6BCB77] dark:bg-[#1E1E1E] dark:hover:bg-[#6BCB77] dark:hover:text-black text-black dark:text-white font-mono text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.15)] transition-all"
              >
                <FileText size={12} />
                <span>Resume</span>
              </a>
            )}
          </div>
        </div>
      </section>

      {/* CORE SKILLS */}
      {skills.length > 0 && (
        <section className="flex flex-col gap-6">
          <h2 className="font-heading font-bold text-2xl uppercase border-b-3 border-black dark:border-white/20 pb-2 text-black dark:text-white w-fit tracking-wide">
            Technical Stack
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {skills.map((skill) => (
              <div 
                key={skill.id}
                className={`
                  border-3 border-black dark:border-white p-4 bg-white dark:bg-[#1E1E1E] rounded-xl flex items-center justify-between gap-4
                  shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] dark:shadow-[3px_3px_0px_0px_rgba(255,255,255,0.1)]
                `}
              >
                <div className="flex flex-col gap-2 w-full">
                  <div className="flex items-center justify-between">
                    <span className="font-heading font-bold text-base text-black dark:text-white">{skill.name}</span>
                    <span className="font-mono text-xs font-bold opacity-80 text-neutral-600 dark:text-neutral-400">{skill.level}% Mastery</span>
                  </div>
                  <div className="w-full bg-neutral-100 dark:bg-neutral-800 border-2 border-black dark:border-white h-3.5 rounded-full overflow-hidden relative">
                    <div
                      className="h-full border-r-2 border-black dark:border-white rounded-l-full"
                      style={{ 
                        width: `${skill.level}%`, 
                        backgroundColor: accentColorClass === '#FFFFFF' ? '#FF6B9E' : accentColorClass 
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* PROJECTS PORTFOLIO */}
      {projects.length > 0 && (
        <section className="flex flex-col gap-6">
          <h2 className="font-heading font-bold text-2xl uppercase border-b-3 border-black dark:border-white/20 pb-2 text-black dark:text-white w-fit tracking-wide">
            Featured Projects
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((proj) => (
              <div
                key={proj.id}
                className={`
                  border-4 border-black dark:border-white rounded-[20px] bg-white dark:bg-[#1E1E1E] overflow-hidden flex flex-col justify-between
                  shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.15)]
                  hover:-rotate-1 hover:scale-[1.01] transition-all duration-200
                `}
              >
                <div>
                  <div className="border-b-4 border-black dark:border-white h-48 w-full overflow-hidden bg-neutral-100 dark:bg-neutral-800">
                    <img src={proj.imageUrl} alt={proj.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>

                  <div className="p-5 flex flex-col gap-3">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <h3 className="font-heading font-bold text-xl uppercase tracking-wide text-black dark:text-white">
                        {proj.title}
                      </h3>
                      <span className={`border border-black dark:border-white px-1.5 py-0.5 rounded-md font-mono text-[9px] font-bold ${proj.status === 'Completed' ? 'bg-[#6BCB77] text-black' : proj.status === 'In Progress' ? 'bg-[#5BC0EB] text-black' : 'bg-[#FF6B9E] text-white'}`}>
                        {proj.status.toUpperCase()}
                      </span>
                    </div>

                    <p className="font-mono text-xs text-neutral-600 dark:text-neutral-400 line-clamp-3 leading-relaxed">
                      {proj.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mt-1">
                      {proj.technologies.map((t) => (
                        <span key={t} className="border border-black dark:border-white bg-neutral-50 dark:bg-[#2C2C2C] px-1.5 py-0.5 rounded-md font-mono text-[9px] font-bold text-neutral-700 dark:text-neutral-300">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-5 border-t border-black/10 dark:border-white/10 flex justify-between items-center bg-neutral-50 dark:bg-[#252525]">
                  <div className="flex gap-3">
                    {proj.githubUrl && (
                      <a
                        href={proj.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-heading font-bold text-xs uppercase tracking-wide inline-flex items-center gap-1 hover:underline text-black dark:text-white"
                      >
                        <Github size={12} />
                        <span>Code</span>
                      </a>
                    )}
                    {proj.liveUrl && (
                      <a
                        href={proj.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-heading font-bold text-xs uppercase tracking-wide inline-flex items-center gap-1 hover:underline text-black dark:text-white"
                      >
                        <Globe size={12} />
                        <span>Demo</span>
                      </a>
                    )}
                  </div>
                  {proj.featured && (
                    <span className="flex items-center gap-0.5 border border-black bg-[#FFD93D] text-black px-1.5 py-0.5 rounded-md font-mono text-[9px] font-bold">
                      <Star size={10} className="fill-black" />
                      <span>TOP</span>
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* EXPERIENCE TIMELINE */}
      {experience.length > 0 && (
        <section className="flex flex-col gap-6">
          <h2 className="font-heading font-bold text-2xl uppercase border-b-3 border-black dark:border-white/20 pb-2 text-black dark:text-white w-fit tracking-wide">
            Work Milestones
          </h2>

          <div className="relative border-l-4 border-black dark:border-white pl-6 ml-4 flex flex-col gap-6">
            {experience.map((exp) => (
              <div key={exp.id} className="relative">
                <div 
                  style={{ backgroundColor: accentColorClass }}
                  className="absolute -left-[38px] top-1 border-4 border-black dark:border-white w-6 h-6 rounded-full shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] z-10" 
                />

                <div 
                  className={`
                    border-4 border-black dark:border-white p-5 rounded-[20px] bg-white dark:bg-[#1E1E1E] flex flex-col gap-3
                    shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] dark:shadow-[3px_3px_0px_0px_rgba(255,255,255,0.15)]
                  `}
                >
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-black/10 dark:border-white/10 pb-2">
                    <div className="flex flex-col">
                      <h3 className="font-heading font-bold text-lg text-black dark:text-white uppercase leading-snug">{exp.role}</h3>
                      <span className="font-mono text-xs font-bold text-[#FF6B9E]">{exp.company}</span>
                    </div>
                    <span className="font-mono text-xs font-bold border-2 border-black dark:border-white px-2 py-0.5 bg-black text-white dark:bg-white dark:text-black rounded-md">
                      {exp.dates}
                    </span>
                  </div>

                  <p className="font-mono text-xs text-neutral-600 dark:text-neutral-400 whitespace-pre-wrap leading-relaxed">
                    {exp.description}
                  </p>

                  {exp.skillsUsed.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-1">
                      {exp.skillsUsed.map((skill) => (
                        <span key={skill} className="border border-black dark:border-white bg-neutral-100 dark:bg-[#2D2D2D] dark:text-neutral-300 px-1.5 py-0.5 rounded font-mono text-[9px] font-bold">
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* EDUCATION */}
      {education.length > 0 && (
        <section className="flex flex-col gap-6">
          <h2 className="font-heading font-bold text-2xl uppercase border-b-3 border-black dark:border-white/20 pb-2 text-black dark:text-white w-fit tracking-wide">
            Education & Degrees
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {education.map((edu) => (
              <div
                key={edu.id}
                className={`
                  border-4 border-black dark:border-white p-5 rounded-[20px] bg-white dark:bg-[#1E1E1E] flex flex-col gap-3 justify-between
                  shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] dark:shadow-[3px_3px_0px_0px_rgba(255,255,255,0.15)]
                `}
              >
                <div className="flex flex-col gap-2">
                  <div className="border-b border-black/10 dark:border-white/10 pb-2">
                    <h3 className="font-heading font-bold text-lg text-black dark:text-white uppercase line-clamp-1 leading-snug">{edu.college}</h3>
                    <span className="font-mono text-xs font-bold text-[#FF6B9E]">{edu.degree}</span>
                  </div>

                  <div className="flex gap-2 font-mono text-[10px] font-bold mt-1">
                    <span className="border border-black dark:border-white bg-black text-white dark:bg-white dark:text-black px-1.5 py-0.5 rounded">
                      Grade: {edu.cgpa}
                    </span>
                    <span className="border border-black dark:border-white bg-neutral-100 dark:bg-[#2D2D2D] dark:text-neutral-300 px-1.5 py-0.5 rounded flex items-center gap-1">
                      <Calendar size={10} />
                      {edu.dates}
                    </span>
                  </div>

                  <p className="font-mono text-xs text-neutral-500 dark:text-neutral-400 whitespace-pre-wrap mt-1 leading-relaxed">
                    {edu.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* CERTIFICATIONS */}
      {certificates.length > 0 && (
        <section className="flex flex-col gap-6">
          <h2 className="font-heading font-bold text-2xl uppercase border-b-3 border-black dark:border-white/20 pb-2 text-black dark:text-white w-fit tracking-wide">
            Certifications
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {certificates.map((cert) => (
              <div
                key={cert.id}
                className={`
                  border-3 border-black dark:border-white rounded-xl bg-white dark:bg-[#1E1E1E] p-4 flex flex-col gap-3 justify-between
                  shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] dark:shadow-[3px_3px_0px_0px_rgba(255,255,255,0.15)]
                `}
              >
                <div className="flex flex-col gap-3">
                  <div className="border-2 border-black dark:border-white w-full h-32 rounded-lg overflow-hidden bg-neutral-100 dark:bg-neutral-800">
                    <img src={cert.imageUrl} alt={cert.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>

                  <div className="flex flex-col gap-0.5">
                    <h3 className="font-heading font-bold text-sm leading-snug uppercase line-clamp-1 text-black dark:text-white">
                      {cert.title}
                    </h3>
                    <span className="font-mono text-[10px] font-bold text-[#FF6B9E]">{cert.issuer}</span>
                    <span className="font-mono text-[9px] text-neutral-400">{cert.date}</span>
                  </div>
                </div>

                {cert.credentialLink && (
                  <a
                    href={cert.credentialLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-heading font-bold text-[10px] uppercase text-[#5BC0EB] hover:underline pt-2 border-t border-black/10 dark:border-white/10 mt-1"
                  >
                    <span>Verify</span>
                    <ExternalLink size={10} />
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ACHIEVEMENTS */}
      {achievements.length > 0 && (
        <section className="flex flex-col gap-6">
          <h2 className="font-heading font-bold text-2xl uppercase border-b-3 border-black dark:border-white/20 pb-2 text-black dark:text-white w-fit tracking-wide">
            Achievements & Awards
          </h2>

          <div className="relative border-l-4 border-black dark:border-white pl-6 ml-4 flex flex-col gap-6">
            {achievements.map((ach) => (
              <div key={ach.id} className="relative">
                <div className="absolute -left-[38px] top-1 border-4 border-black dark:border-white w-6 h-6 rounded-full bg-[#FFD93D] shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] z-10" />

                <div 
                  className={`
                    border-4 border-black dark:border-white p-5 rounded-[20px] bg-white dark:bg-[#1E1E1E] flex flex-col gap-2
                    shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] dark:shadow-[3px_3px_0px_0px_rgba(255,255,255,0.15)]
                  `}
                >
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-black/10 dark:border-white/10 pb-2">
                    <div className="flex items-center gap-2">
                      <Trophy size={14} className="text-[#FFD93D] stroke-[3]" />
                      <h3 className="font-heading font-bold text-base uppercase text-black dark:text-white leading-snug">{ach.title}</h3>
                    </div>
                    <span className="font-mono text-[10px] font-bold border-2 border-black dark:border-white px-2 py-0.5 bg-black text-white dark:bg-white dark:text-black rounded-lg">
                      {ach.date}
                    </span>
                  </div>

                  <p className="font-mono text-xs text-neutral-500 dark:text-neutral-400 whitespace-pre-wrap leading-relaxed">
                    {ach.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* CONTACT BOX */}
      <section className="flex flex-col gap-6 pb-12">
        <h2 className="font-heading font-bold text-2xl uppercase border-b-3 border-black dark:border-white/20 pb-2 text-black dark:text-white w-fit tracking-wide">
          Get In Touch
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div 
            style={{ backgroundColor: accentColorClass }}
            className={`
              border-4 border-black p-6 rounded-[20px] text-black flex flex-col gap-4 justify-between
              shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]
            `}
          >
            <div className="flex flex-col gap-1.5">
              <h3 className="font-heading font-bold text-2xl uppercase leading-none">Coordinates</h3>
              <span className="font-mono text-xs opacity-80">Feel free to ring, mail, or locate me.</span>
            </div>

            <div className="flex flex-col gap-3 font-mono text-xs mt-4">
              {profile.email && (
                <div className="flex items-center gap-2">
                  <Mail size={14} className="shrink-0" />
                  <span className="truncate">{profile.email}</span>
                </div>
              )}
              {profile.phone && (
                <div className="flex items-center gap-2">
                  <Phone size={14} className="shrink-0" />
                  <span>{profile.phone}</span>
                </div>
              )}
              {profile.location && (
                <div className="flex items-center gap-2">
                  <MapPin size={14} className="shrink-0" />
                  <span>{profile.location}</span>
                </div>
              )}
            </div>

            <div className="font-heading font-bold text-xs uppercase border border-black bg-black text-white text-center py-2 rounded-lg">
              READY TO COLLABORATE
            </div>
          </div>

          <div 
            className={`
              md:col-span-2 border-4 border-black dark:border-white p-6 rounded-[20px] bg-white dark:bg-[#1E1E1E] flex flex-col gap-4
              shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.15)]
            `}
          >
            <form onSubmit={handleSendMessage} className="flex flex-col gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="font-heading font-bold text-xs uppercase text-neutral-800 dark:text-neutral-200">Your Name</label>
                  <input
                    type="text"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="e.g. Satoshi"
                    required
                    className="border-2 border-black dark:border-white p-2.5 font-mono text-xs rounded-xl bg-white dark:bg-[#252525] text-black dark:text-white"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="font-heading font-bold text-xs uppercase text-neutral-800 dark:text-neutral-200">Your Email</label>
                  <input
                    type="email"
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    placeholder="satoshi@domain.com"
                    required
                    className="border-2 border-black dark:border-white p-2.5 font-mono text-xs rounded-xl bg-white dark:bg-[#252525] text-black dark:text-white"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-heading font-bold text-xs uppercase text-neutral-800 dark:text-neutral-200">Message / Request</label>
                <textarea
                  value={contactMsg}
                  onChange={(e) => setContactMsg(e.target.value)}
                  placeholder="Describe your project guidelines..."
                  required
                  className="border-2 border-black dark:border-white p-2.5 font-mono text-xs rounded-xl min-h-[90px] bg-white dark:bg-[#252525] text-black dark:text-white"
                />
              </div>

              <button
                type="submit"
                style={{ backgroundColor: accentColorClass }}
                className="
                  border-3 border-black dark:border-white px-5 py-3 text-black font-heading font-bold text-xs uppercase tracking-wider rounded-xl
                  shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-[1px] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]
                  active:translate-y-[1px] transition-all cursor-pointer flex items-center justify-center gap-1.5
                "
              >
                <Send size={12} className="stroke-[2.5]" />
                <span>Send Simulated Message</span>
              </button>
            </form>
          </div>
        </div>
      </section>

    </div>
  );
};
