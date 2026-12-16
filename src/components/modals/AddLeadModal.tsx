import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { X, Plus, UserPlus, CheckCircle2 } from 'lucide-react';
import { LeadQuality, FunnelStatus, StageName } from '../../types';

export const AddLeadModal: React.FC = () => {
  const { isAddLeadModalOpen, setIsAddLeadModalOpen, addLead } = useApp();

  const [name, setName] = useState<string>('');
  const [title, setTitle] = useState<string>('');
  const [company, setCompany] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [phone, setPhone] = useState<string>('+880 ');
  const [sector, setSector] = useState<string>('Fashion');
  const [leadQuality, setLeadQuality] = useState<LeadQuality>('Highly Qualified');
  const [estimatedValue, setEstimatedValue] = useState<string>('35,000 BDT');
  const [nextFollowUp, setNextFollowUp] = useState<string>('Tomorrow, 03:00 PM');
  const [assignedAgent, setAssignedAgent] = useState<string>('Syed Hasib Zaman');

  if (!isAddLeadModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !title.trim()) {
      alert('Please provide at least the Client Name and Professional Title.');
      return;
    }

    addLead({
      name: name.trim(),
      alias: name.trim(),
      title: title.trim(),
      company: company.trim() || 'Undisclosed Corp.',
      email: email.trim() || 'contact@client.com',
      phone: phone.trim() || '+880 1700-000000',
      category: 'Lead',
      stage: 'Contacted' as StageName,
      stageIndex: 0,
      leadStatusText: 'Open',
      assignedAgent,
      estimatedValue,
      leadQuality,
      funnelStatus: 'Meeting Done' as FunnelStatus,
      nextFollowUp,
      sector,
      isFavorite: false,
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'
    });

    // Reset & close
    setName('');
    setTitle('');
    setCompany('');
    setEmail('');
    setPhone('+880 ');
    setIsAddLeadModalOpen(false);
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in">
      <div className="bg-white rounded-[28px] border border-[#E6E1D6] w-full max-w-lg shadow-2xl overflow-hidden animate-in zoom-in-95">
        {/* Modal Header */}
        <div className="p-6 pb-4 border-b border-stone-100 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-2xl bg-[#EAF856] text-black font-bold flex items-center justify-center">
              <UserPlus className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-serif-title text-xl text-stone-900 font-semibold">
                + Add Pipeline Lead
              </h2>
              <p className="text-stone-500 text-xs">Create a new prospect record with qualification metadata.</p>
            </div>
          </div>

          <button
            onClick={() => setIsAddLeadModalOpen(false)}
            className="p-1.5 rounded-full hover:bg-stone-100 text-stone-400 hover:text-stone-700"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-stone-600 font-semibold mb-1">
                Client / Lead Name *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Ms. Samantha Vance"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-stone-800 text-xs focus:ring-2 focus:ring-stone-400 outline-none"
              />
            </div>

            <div>
              <label className="block text-stone-600 font-semibold mb-1">
                Professional Title *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Director of Merchandising"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-stone-800 text-xs focus:ring-2 focus:ring-stone-400 outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-stone-600 font-semibold mb-1">
                Company Name
              </label>
              <input
                type="text"
                placeholder="e.g. Bloom Apparel Ltd."
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-stone-800 text-xs focus:ring-2 focus:ring-stone-400 outline-none"
              />
            </div>

            <div>
              <label className="block text-stone-600 font-semibold mb-1">
                Industry Sector
              </label>
              <select
                value={sector}
                onChange={(e) => setSector(e.target.value)}
                className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-stone-800 text-xs font-semibold focus:ring-2 focus:ring-stone-400 outline-none cursor-pointer"
              >
                <option value="Fashion">Fashion & Footwear</option>
                <option value="E-commerce">E-commerce & Retail</option>
                <option value="Food & Beverage">Food & Beverage</option>
                <option value="Real Estate">Real Estate & Construction</option>
                <option value="Fintech">Fintech & Banking</option>
                <option value="Agriculture & Retail">Agriculture & Retail</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-stone-600 font-semibold mb-1">
                Contact Email
              </label>
              <input
                type="email"
                placeholder="samantha@client.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-stone-800 text-xs focus:ring-2 focus:ring-stone-400 outline-none"
              />
            </div>

            <div>
              <label className="block text-stone-600 font-semibold mb-1">
                Mobile Phone (+880 format)
              </label>
              <input
                type="text"
                placeholder="+880 1711-223344"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-stone-800 text-xs focus:ring-2 focus:ring-stone-400 outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-stone-600 font-semibold mb-1">
                Lead Quality
              </label>
              <select
                value={leadQuality}
                onChange={(e) => setLeadQuality(e.target.value as LeadQuality)}
                className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-stone-800 text-xs font-semibold focus:ring-2 focus:ring-stone-400 outline-none cursor-pointer"
              >
                <option value="Highly Qualified">Highly Qualified</option>
                <option value="Qualified But Slow">Qualified But Slow</option>
                <option value="Keep in Touch">Keep in Touch</option>
                <option value="Unqualified">Unqualified</option>
              </select>
            </div>

            <div>
              <label className="block text-stone-600 font-semibold mb-1">
                Est. Retainer (BDT)
              </label>
              <input
                type="text"
                placeholder="35,000 BDT"
                value={estimatedValue}
                onChange={(e) => setEstimatedValue(e.target.value)}
                className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-stone-800 text-xs focus:ring-2 focus:ring-stone-400 outline-none"
              />
            </div>

            <div>
              <label className="block text-stone-600 font-semibold mb-1">
                Assigned Agent
              </label>
              <select
                value={assignedAgent}
                onChange={(e) => setAssignedAgent(e.target.value)}
                className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-stone-800 text-xs font-semibold focus:ring-2 focus:ring-stone-400 outline-none cursor-pointer"
              >
                <option value="Syed Hasib Zaman">Syed Hasib Zaman</option>
                <option value="Erin Parvin">Erin Parvin</option>
                <option value="Arika Islam">Arika Islam</option>
                <option value="Kazi Tasnuba">Kazi Tasnuba</option>
                <option value="Subbir Ahmed">Subbir Ahmed</option>
              </select>
            </div>
          </div>

          <div className="pt-4 border-t border-stone-100 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={() => setIsAddLeadModalOpen(false)}
              className="px-4 py-2 rounded-full border border-stone-200 hover:bg-stone-50 text-stone-600 font-semibold transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2 rounded-full bg-[#EAF856] hover:bg-[#d8e645] text-black font-bold shadow-xs transition-colors cursor-pointer flex items-center gap-1.5"
            >
              <CheckCircle2 className="w-4 h-4 text-black" />
              <span>Save & Add to Pipeline</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
