import React, { useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { Card, Button, Input, Textarea } from '../components/BrutalistUI';
import { User, Image, Link, Mail, Phone, MapPin, FileText, Globe, Github, Linkedin, Check } from 'lucide-react';

export const ProfileEditor: React.FC = () => {
  const { portfolio, updateProfile, addToast } = usePortfolio();
  const [form, setForm] = useState(portfolio.profile);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    const updated = { ...form, [name]: value };
    setForm(updated);
    updateProfile({ [name]: value });
  };

  const handleSave = () => {
    updateProfile(form);
    addToast("Profile details updated successfully!", "success");
  };

  return (
    <div className="flex flex-col gap-8 p-6 max-w-5xl mx-auto">
      {/* Title Header */}
      <div className="flex flex-col gap-1 border-b-4 border-black pb-4">
        <h1 className="font-heading font-bold text-3xl sm:text-4xl uppercase tracking-wide">
          Biography & Socials
        </h1>
        <p className="font-mono text-sm text-neutral-600 dark:text-neutral-400">
          Define your digital persona, biography details, resume, and active socials.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form Editor Columns */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          <Card className="flex flex-col gap-5">
            <h3 className="font-heading font-bold text-lg uppercase tracking-wider border-b-2 border-black pb-2 flex items-center gap-2">
              <User size={18} className="stroke-[3]" />
              <span>Identity Profile</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Full Name"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="e.g. Alex Brutal"
              />
              <Input
                label="Profile Picture URL"
                name="profilePicture"
                value={form.profilePicture}
                onChange={handleChange}
                placeholder="https://images.unsplash.com/..."
              />
            </div>

            <Input
              label="Professional Headline"
              name="headline"
              value={form.headline}
              onChange={handleChange}
              placeholder="e.g. Creative Full-Stack Developer crafting bold layouts"
            />

            <Textarea
              label="About / Biography"
              name="about"
              value={form.about}
              onChange={handleChange}
              placeholder="Write a small intro about yourself..."
              className="min-h-[140px]"
            />
          </Card>

          <Card className="flex flex-col gap-5">
            <h3 className="font-heading font-bold text-lg uppercase tracking-wider border-b-2 border-black pb-2 flex items-center gap-2">
              <Mail size={18} className="stroke-[3]" />
              <span>Contact & Locations</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Email Address"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="hello@example.com"
              />
              <Input
                label="Phone Number"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="+1 (555) 019-2834"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Location Coordinates"
                name="location"
                value={form.location}
                onChange={handleChange}
                placeholder="San Francisco, CA"
              />
              <Input
                label="Resume URL / GDrive Link"
                name="resumeLink"
                value={form.resumeLink}
                onChange={handleChange}
                placeholder="https://drive.google.com/..."
              />
            </div>
          </Card>

          <Card className="flex flex-col gap-5">
            <h3 className="font-heading font-bold text-lg uppercase tracking-wider border-b-2 border-black pb-2 flex items-center gap-2">
              <Link size={18} className="stroke-[3]" />
              <span>Social Links</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Input
                label="GitHub Link"
                name="github"
                value={form.github}
                onChange={handleChange}
                placeholder="https://github.com/..."
              />
              <Input
                label="LinkedIn URL"
                name="linkedin"
                value={form.linkedin}
                onChange={handleChange}
                placeholder="https://linkedin.com/in/..."
              />
              <Input
                label="Personal Website"
                name="website"
                value={form.website}
                onChange={handleChange}
                placeholder="https://mywebsite.io"
              />
            </div>
          </Card>

          <div className="flex justify-end gap-3">
            <Button color="green" onClick={handleSave} className="flex items-center gap-2 px-6 py-3.5">
              <Check size={18} className="stroke-[3]" />
              <span>Save Profile</span>
            </Button>
          </div>
        </div>

        {/* Visual Live Avatar Card Preview */}
        <div className="flex flex-col gap-6">
          <Card color="yellow" className="flex flex-col items-center text-center gap-5 sticky top-24">
            <div className="font-heading font-bold text-xs uppercase tracking-widest border border-black bg-black text-[#FFD93D] px-2.5 py-0.5 rounded-full">
              Avatar Preview
            </div>

            <div className="relative border-4 border-black w-40 h-40 overflow-hidden shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] rounded-[20px] bg-white">
              {form.profilePicture ? (
                <img
                  src={form.profilePicture}
                  alt="Avatar preview"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    // fallbacks
                    (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200';
                  }}
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="w-full h-full bg-[#FF6B9E] flex items-center justify-center font-heading font-bold text-4xl text-white">
                  {form.name ? form.name.charAt(0).toUpperCase() : 'U'}
                </div>
              )}
            </div>

            <div className="flex flex-col gap-1.5 w-full">
              <h4 className="font-heading font-bold text-2xl truncate px-2 text-black">{form.name || 'Anonymous Dev'}</h4>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-neutral-700 max-w-xs mx-auto line-clamp-2 px-4">
                {form.headline || 'No headline set yet'}
              </p>
            </div>

            {/* Micro Details */}
            <div className="w-full border-t-2 border-black pt-4 flex flex-col gap-2 font-mono text-xs text-left text-black">
              {form.email && (
                <div className="flex items-center gap-2 truncate">
                  <Mail size={14} className="shrink-0" />
                  <span>{form.email}</span>
                </div>
              )}
              {form.location && (
                <div className="flex items-center gap-2 truncate">
                  <MapPin size={14} className="shrink-0" />
                  <span>{form.location}</span>
                </div>
              )}
              <div className="flex justify-center gap-3 mt-1 pt-1 border-t border-black/10">
                {form.github && <Github size={16} className="text-black hover:scale-110 transition-transform" />}
                {form.linkedin && <Linkedin size={16} className="text-black hover:scale-110 transition-transform" />}
                {form.website && <Globe size={16} className="text-black hover:scale-110 transition-transform" />}
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
