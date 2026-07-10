import React from 'react';
import { 
  Github, Linkedin, Globe, Mail, Phone, MapPin, FileText, 
  ExternalLink, Calendar, Trophy, Star, Send 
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

export const ComicTemplate: React.FC<TemplateProps> = ({ portfolio, contactForm }) => {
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
  const accentColor = themeSettings.accentColor;

  return (
    <div className="max-w-5xl mx-auto px-6 mt-12 flex flex-col gap-16 pb-20 text-black dark:text-neutral-100">
      
      {/* Comic Hero Spotlight Banner */}
      <section className="relative border-4 border-black dark:border-white p-8 bg-[#FFD93D] dark:bg-neutral-800 text-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] rounded-[24px] -rotate-1 hover:rotate-0 transition-transform duration-300">
        <div className="absolute -top-5 -left-3 border-4 border-black bg-[#FF6B9E] text-white px-4 py-1.5 font-heading font-black text-sm uppercase tracking-wider rounded-lg shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] z-10 rotate-[-4deg]">
          BAM! WHO'S ALEX?
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center mt-4">
          {/* Pop art avatar frame */}
          <div className="flex justify-center md:justify-start">
            <div className="relative border-4 border-black w-48 h-48 overflow-hidden shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] bg-white rounded-2xl rotate-3 hover:scale-105 transition-all duration-200">
              {profile.profilePicture ? (
                <img
                  src={profile.profilePicture}
                  alt={profile.name}
                  className="w-full h-full object-cover filter brightness-110 contrast-125"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="w-full h-full bg-[#5BC0EB] flex items-center justify-center font-heading font-black text-6xl text-black">
                  {profile.name?.charAt(0) || 'A'}
                </div>
              )}
            </div>
          </div>

          <div className="md:col-span-2 flex flex-col gap-4 text-center md:text-left">
            <div className="flex flex-col gap-1.5">
              <h1 className="font-heading font-black text-4xl sm:text-5xl uppercase tracking-tight text-black leading-none">
                {profile.name || 'Anonymous Developer'}
              </h1>
              <span className="font-heading font-extrabold text-sm text-neutral-800 uppercase tracking-widest bg-white border-2 border-black px-3 py-1 rounded-md w-fit mx-auto md:mx-0 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] rotate-[-1deg]">
                💥 {profile.headline || 'Creative Full-Stack Web Architect'}
              </span>
            </div>

            <p className="text-black font-medium leading-relaxed max-w-xl text-xs sm:text-sm border-2 border-black p-4 bg-white rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] relative">
              <span className="absolute -left-2 top-6 w-0 h-0 border-t-8 border-t-transparent border-r-8 border-r-black border-b-8 border-b-transparent hidden md:block" />
              "{profile.about || 'Provide details about your experience inside the CMS Profile Editor tab.'}"
            </p>

            {/* Quick contact commands */}
            <div className="flex flex-wrap gap-2.5 justify-center md:justify-start mt-2">
              {profile.email && (
                <a
                  href={`mailto:${profile.email}`}
                  className="border-2 border-black px-3 py-1.5 bg-white hover:bg-[#FF6B9E] hover:text-white text-black font-heading font-bold text-xs uppercase rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-y-[1px]"
                >
                  Email Me
                </a>
              )}
              {profile.github && (
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-2 border-black px-3 py-1.5 bg-white hover:bg-[#5BC0EB] text-black font-heading font-bold text-xs uppercase rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-y-[1px]"
                >
                  GitHub
                </a>
              )}
              {profile.linkedin && (
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-2 border-black px-3 py-1.5 bg-white hover:bg-[#9B5DE5] hover:text-white text-black font-heading font-bold text-xs uppercase rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-y-[1px]"
                >
                  LinkedIn
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Comic Panels Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* SKILLS PANEL */}
        {skills.length > 0 && (
          <div className="border-4 border-black rounded-[24px] bg-white dark:bg-neutral-800 p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] rotate-1 hover:rotate-0 transition-transform">
            <h2 className="font-heading font-black text-xl uppercase tracking-wider bg-[#5BC0EB] text-black border-3 border-black px-4 py-1 w-fit rounded-lg shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] -rotate-2 mb-6">
              POW! POWER STATS
            </h2>

            <div className="flex flex-col gap-4">
              {skills.slice(0, 6).map((skill) => (
                <div key={skill.id} className="flex flex-col gap-1">
                  <div className="flex justify-between items-center text-xs font-heading font-extrabold text-black dark:text-white">
                    <span>{skill.name}</span>
                    <span>{skill.level}%</span>
                  </div>
                  <div className="w-full bg-neutral-100 border-2 border-black h-3.5 rounded-md overflow-hidden relative shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                    <div 
                      className="h-full bg-[#FF6B9E] border-r-2 border-black" 
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ACHIEVEMENTS / RECOGNITION PANEL */}
        {achievements.length > 0 && (
          <div className="border-4 border-black rounded-[24px] bg-[#9B5DE5] dark:bg-neutral-800 text-black dark:text-white p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] -rotate-1 hover:rotate-0 transition-transform">
            <h2 className="font-heading font-black text-xl uppercase bg-[#FF6B9E] text-white border-3 border-black px-4 py-1 w-fit rounded-lg shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] rotate-2 mb-6">
              WOAH! TROPHY LOGS
            </h2>

            <div className="flex flex-col gap-4">
              {achievements.map((ach) => (
                <div key={ach.id} className="border-2 border-black p-4 bg-white text-black rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
                  <div className="flex items-center gap-1.5 font-heading font-black text-sm uppercase">
                    <Trophy size={14} className="text-[#FFD93D] stroke-[2.5]" />
                    <span>{ach.title}</span>
                  </div>
                  <p className="text-[11px] font-medium text-neutral-700 mt-1">
                    {ach.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* PROJECTS PORTFOLIO: Wide Comic strip */}
      {projects.length > 0 && (
        <section className="flex flex-col gap-6">
          <h2 className="font-heading font-black text-2xl uppercase border-b-4 border-black pb-2 text-black dark:text-white w-fit tracking-wide">
            💥 ACTION STORYBOARDS
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((proj, i) => (
              <div
                key={proj.id}
                className={`
                  border-4 border-black rounded-[20px] bg-white dark:bg-neutral-800 overflow-hidden flex flex-col justify-between
                  shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] dark:shadow-[5px_5px_0px_0px_rgba(255,255,255,0.15)]
                  hover:scale-102 transition-transform duration-200
                  ${i % 2 === 0 ? '-rotate-1' : 'rotate-1'}
                `}
              >
                <div>
                  <div className="border-b-4 border-black h-40 w-full overflow-hidden bg-neutral-100">
                    <img src={proj.imageUrl} alt={proj.title} className="w-full h-full object-cover filter saturate-125 hover:scale-105 transition-transform" referrerPolicy="no-referrer" />
                  </div>

                  <div className="p-4 flex flex-col gap-2.5">
                    <div className="flex justify-between items-start gap-2">
                      <h3 className="font-heading font-black text-base uppercase tracking-tight text-black dark:text-white">
                        {proj.title}
                      </h3>
                      <span className="border-2 border-black bg-[#6BCB77] text-black px-1.5 py-0.5 rounded font-heading font-bold text-[9px]">
                        {proj.status.toUpperCase()}
                      </span>
                    </div>

                    <p className="font-medium text-xs text-neutral-700 dark:text-neutral-300 line-clamp-3">
                      {proj.description}
                    </p>
                  </div>
                </div>

                <div className="p-4 border-t-2 border-black flex justify-between items-center bg-neutral-50 dark:bg-neutral-900 text-xs font-heading font-bold">
                  <div className="flex gap-3">
                    {proj.githubUrl && (
                      <a href={proj.githubUrl} target="_blank" rel="noopener noreferrer" className="hover:underline text-black dark:text-white">
                        [CODE]
                      </a>
                    )}
                    {proj.liveUrl && (
                      <a href={proj.liveUrl} target="_blank" rel="noopener noreferrer" className="hover:underline text-[#FF6B9E]">
                        [DEMO]
                      </a>
                    )}
                  </div>
                  {proj.featured && <span className="bg-[#FFD93D] text-black border border-black px-1 rounded text-[8px]">TOP FEATURE</span>}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* MILESTONES TIMELINE & EDUCATION */}
      {experience.length > 0 && (
        <section className="flex flex-col gap-6">
          <h2 className="font-heading font-black text-2xl uppercase border-b-4 border-black pb-2 text-black dark:text-white w-fit tracking-wide">
            ⚡️ CAPTAIN'S LOG
          </h2>

          <div className="relative border-l-4 border-black pl-6 ml-4 flex flex-col gap-8">
            {experience.map((exp, i) => (
              <div key={exp.id} className="relative">
                <div className="absolute -left-[38px] top-1 border-4 border-black bg-[#FFD93D] w-6 h-6 rounded-full shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] z-10" />

                <div className={`border-4 border-black p-5 rounded-2xl bg-white dark:bg-neutral-800 flex flex-col gap-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] ${i % 2 === 0 ? 'rotate-[0.5deg]' : '-rotate-[0.5deg]'}`}>
                  <div className="flex justify-between items-center border-b-2 border-black/10 pb-2 flex-wrap gap-2">
                    <div>
                      <h3 className="font-heading font-black text-base uppercase text-black dark:text-white">{exp.role}</h3>
                      <span className="font-heading font-bold text-xs text-[#FF6B9E]">{exp.company}</span>
                    </div>
                    <span className="border-2 border-black px-2 py-0.5 bg-black text-white font-heading font-black text-[10px] uppercase rounded">
                      {exp.dates}
                    </span>
                  </div>

                  <p className="text-xs text-neutral-700 dark:text-neutral-300 font-medium whitespace-pre-wrap leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* CONTACT BOX: Pop Art Callout */}
      <section className="flex flex-col gap-6">
        <h2 className="font-heading font-black text-2xl uppercase border-b-4 border-black pb-2 text-black dark:text-white w-fit tracking-wide">
          ☎️ CONNECT UPLINK
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="border-4 border-black p-6 rounded-[24px] bg-[#5BC0EB] text-black flex flex-col gap-4 justify-between shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] rotate-[-1deg]">
            <div className="flex flex-col gap-1.5">
              <h3 className="font-heading font-black text-xl uppercase leading-none">SIGNALS</h3>
              <span className="font-heading font-bold text-xs">Reach out for prompt communications.</span>
            </div>

            <div className="flex flex-col gap-2.5 font-heading font-extrabold text-xs mt-2 border-t border-black/10 pt-3">
              {profile.email && <div>MAIL: {profile.email}</div>}
              {profile.phone && <div>CALL: {profile.phone}</div>}
              {profile.location && <div>ZONE: {profile.location}</div>}
            </div>

            <div className="font-heading font-black text-xs uppercase border-2 border-black bg-white text-black text-center py-2 rounded-lg shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              STANDBY...
            </div>
          </div>

          <div className="md:col-span-2 border-4 border-black p-6 rounded-[24px] bg-white dark:bg-neutral-800 flex flex-col gap-4 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] rotate-1">
            <form onSubmit={handleSendMessage} className="flex flex-col gap-4 text-xs font-heading font-bold">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="uppercase text-neutral-800 dark:text-neutral-200">Name</label>
                  <input
                    type="text"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="e.g. Satoshi"
                    required
                    className="border-2 border-black p-2.5 rounded-xl bg-white dark:bg-[#252525] text-black dark:text-white"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="uppercase text-neutral-800 dark:text-neutral-200">Email Address</label>
                  <input
                    type="email"
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    placeholder="satoshi@bitcoin.org"
                    required
                    className="border-2 border-black p-2.5 rounded-xl bg-white dark:bg-[#252525] text-black dark:text-white"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="uppercase text-neutral-800 dark:text-neutral-200">Brief Message</label>
                <textarea
                  value={contactMsg}
                  onChange={(e) => setContactMsg(e.target.value)}
                  placeholder="Describe your request..."
                  required
                  className="border-2 border-black p-2.5 rounded-xl min-h-[90px] bg-white dark:bg-[#252525] text-black dark:text-white"
                />
              </div>

              <button
                type="submit"
                className="
                  border-3 border-black bg-[#FF6B9E] text-white px-5 py-3 font-heading font-black text-xs uppercase tracking-wider rounded-xl
                  shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-[1px] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]
                  active:translate-y-[1px] transition-all cursor-pointer flex items-center justify-center gap-1.5
                "
              >
                <Send size={12} className="stroke-[2.5]" />
                <span>Shoot Simulated Message</span>
              </button>
            </form>
          </div>
        </div>
      </section>

    </div>
  );
};
