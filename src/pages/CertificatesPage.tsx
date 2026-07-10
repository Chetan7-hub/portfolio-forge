import React, { useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { Certificate } from '../types';
import { Card, Button, Input } from '../components/BrutalistUI';
import { Award, Plus, Trash2, Edit3, Check, ExternalLink } from 'lucide-react';

export const CertificatesPage: React.FC = () => {
  const { portfolio, addCertificate, updateCertificate, deleteCertificate, confirm } = usePortfolio();

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form states
  const [title, setTitle] = useState('');
  const [issuer, setIssuer] = useState('');
  const [date, setDate] = useState('');
  const [credentialLink, setCredentialLink] = useState('');
  const [imageUrl, setImageUrl] = useState('');

  const openCreator = () => {
    setEditingId(null);
    setTitle('');
    setIssuer('');
    setDate('');
    setCredentialLink('');
    setImageUrl('');
    setIsFormOpen(true);
  };

  const startEdit = (cert: Certificate) => {
    setEditingId(cert.id);
    setTitle(cert.title);
    setIssuer(cert.issuer);
    setDate(cert.date);
    setCredentialLink(cert.credentialLink);
    setImageUrl(cert.imageUrl);
    setIsFormOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !issuer.trim()) return;

    const certData = {
      title: title.trim(),
      issuer: issuer.trim(),
      date: date.trim() || 'August 2025',
      credentialLink: credentialLink.trim(),
      imageUrl: imageUrl.trim() || 'https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&q=80&w=400&h=300',
    };

    if (editingId) {
      updateCertificate(editingId, certData);
    } else {
      addCertificate(certData);
    }

    setIsFormOpen(false);
    setEditingId(null);
  };

  const handleDelete = (id: string, name: string) => {
    confirm({
      title: 'Delete Certificate?',
      message: `Are you sure you want to permanently delete your certificate credential for "${name}"?`,
      onConfirm: () => {
        deleteCertificate(id);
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
            Certifications & Badges
          </h1>
          <p className="font-mono text-sm text-neutral-600 dark:text-neutral-400">
            Log external badges, training courses, and verified credential links.
          </p>
        </div>
        <Button color="yellow" onClick={openCreator} className="flex items-center gap-2">
          <Plus size={18} className="stroke-[3]" />
          <span>Add Certificate</span>
        </Button>
      </div>

      {/* Creator Form */}
      {isFormOpen && (
        <Card color="yellow" className="flex flex-col gap-5 animate-in fade-in zoom-in duration-150">
          <div className="flex justify-between items-center border-b-2 border-black pb-2 text-black">
            <h3 className="font-heading font-bold text-xl uppercase tracking-wide">
              {editingId ? 'Edit Certificate Record' : 'Record New Certification Badges'}
            </h3>
            <span className="font-mono text-xs font-bold border border-black px-2 py-0.5 bg-black text-white rounded-md">
              {editingId ? 'SAVING' : 'CREATING'}
            </span>
          </div>

          <form onSubmit={handleSave} className="grid grid-cols-1 md:grid-cols-2 gap-6 text-black">
            <div className="flex flex-col gap-4">
              <Input
                label="Certificate Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Advanced Interaction Design"
                required
                className="bg-white/90"
              />
              <Input
                label="Issuing Authority"
                value={issuer}
                onChange={(e) => setIssuer(e.target.value)}
                placeholder="e.g. Brutal Academy"
                required
                className="bg-white/90"
              />
              <Input
                label="Issue Date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                placeholder="e.g. August 2023"
                className="bg-white/90"
              />
            </div>

            <div className="flex flex-col gap-4">
              <Input
                label="Credential URL / Verification Link"
                value={credentialLink}
                onChange={(e) => setCredentialLink(e.target.value)}
                placeholder="https://example.com/credentials/..."
                className="bg-white/90"
              />
              <Input
                label="Badge Image URL"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="https://images.unsplash.com/..."
                className="bg-white/90"
              />

              <div className="flex gap-3 justify-end mt-4">
                <Button color="white" onClick={() => setIsFormOpen(false)} className="px-4 py-2">
                  Discard
                </Button>
                <Button color="black" type="submit" className="px-5 py-2">
                  <Check size={16} className="inline mr-1 stroke-[3]" />
                  <span>{editingId ? 'Save Certificate' : 'Publish Certificate'}</span>
                </Button>
              </div>
            </div>
          </form>
        </Card>
      )}

      {/* Certificates Grid */}
      <div className="flex flex-col gap-6">
        {portfolio.certificates.length === 0 ? (
          <div className="text-center py-16 border-4 border-dashed border-black rounded-[20px] bg-white dark:bg-[#1E1E1E]">
            <div className="border-3 border-black p-4 bg-purple-100 rounded-2xl w-fit mx-auto mb-4 text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <Award size={32} />
            </div>
            <h4 className="font-heading font-bold text-xl uppercase mb-1">No certificates logged</h4>
            <p className="font-mono text-xs text-neutral-500 max-w-sm mx-auto">
              Your professional credential dashboard is currently empty. Click "Add Certificate" to register your badges!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {portfolio.certificates.map((cert) => (
              <Card key={cert.id} hoverRotate className="flex flex-col justify-between gap-4">
                <div className="flex flex-col gap-3">
                  {/* Badge image */}
                  <div className="border-3 border-black w-full h-40 rounded-xl overflow-hidden shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] bg-neutral-100">
                    <img src={cert.imageUrl} alt={cert.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>

                  <div className="flex flex-col gap-1">
                    <h3 className="font-heading font-bold text-lg leading-tight uppercase line-clamp-1">{cert.title}</h3>
                    <span className="font-mono text-xs font-bold text-[#FF6B9E]">{cert.issuer}</span>
                    <span className="font-mono text-[10px] text-neutral-500">{cert.date}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-black/10 pt-3 mt-1">
                  {cert.credentialLink ? (
                    <a
                      href={cert.credentialLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-heading font-bold text-xs uppercase text-[#5BC0EB] hover:underline"
                    >
                      <span>Verify Link</span>
                      <ExternalLink size={12} />
                    </a>
                  ) : (
                    <span className="font-mono text-[10px] text-neutral-400">No verification URL</span>
                  )}

                  <div className="flex gap-1.5">
                    <button
                      onClick={() => startEdit(cert)}
                      className="border-2 border-black p-1 bg-white text-black dark:bg-[#2C2C2C] dark:text-white rounded-lg hover:bg-[#FFD93D] transition-all cursor-pointer"
                      title="Edit"
                    >
                      <Edit3 size={12} />
                    </button>
                    <button
                      onClick={() => handleDelete(cert.id, cert.title)}
                      className="border-2 border-black p-1 bg-white text-[#FF6B9E] dark:bg-[#2C2C2C] rounded-lg hover:bg-[#FF6B9E] hover:text-white transition-all cursor-pointer"
                      title="Delete"
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
