import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Palette, 
  Type, 
  Download, 
  Copy, 
  Check, 
  FileText, 
  ShieldCheck, 
  ExternalLink,
  Sparkles
} from 'lucide-react';

export const BrandGuidelinesView: React.FC = () => {
  const { showToast } = useApp();
  const [copiedColor, setCopiedColor] = useState<string | null>(null);

  const colors = [
    { name: 'Electric Lemon Accent', hex: '#EAF856', bg: 'bg-[#EAF856]', text: 'text-black', role: 'Active navigation, stepper next button, check indicators' },
    { name: 'Warm Oat Canvas', hex: '#F4F1EA', bg: 'bg-[#F4F1EA]', text: 'text-stone-900', role: 'Primary workspace background, soft ambient canvas' },
    { name: 'Bone White Surface', hex: '#FFFFFF', bg: 'bg-white', text: 'text-stone-900', role: 'Light cards, form inputs, clean operational panels' },
    { name: 'Warm Border Accent', hex: '#E6E1D6', bg: 'bg-[#E6E1D6]', text: 'text-stone-900', role: 'Micro-borders, dividers, structural card edges' },
    { name: 'Matte Charcoal / Graphite', hex: '#222222', bg: 'bg-[#222222]', text: 'text-white', role: 'Duplicate resolver panels, dark comparison cards' },
    { name: 'Deep Graphite Shell', hex: '#1E1E1E', bg: 'bg-[#1E1E1E]', text: 'text-white', role: 'Top application bar, main shell header' },
    { name: 'Sidebar Obsidian', hex: '#171717', bg: 'bg-[#171717]', text: 'text-white', role: 'Navigation sidebar, collapsible drawer container' },
  ];

  const handleCopy = (hex: string) => {
    navigator.clipboard.writeText(hex);
    setCopiedColor(hex);
    showToast(`Copied ${hex} to clipboard`, 'info');
    setTimeout(() => setCopiedColor(null), 2000);
  };

  return (
    <div className="space-y-6 pb-16">
      <div className="bg-white border border-[#E6E1D6] rounded-[28px] p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-serif-title text-2xl sm:text-3xl text-stone-900 font-semibold tracking-tight">
              Agency Design System & Brand Guidelines
            </h1>
            <span className="bg-[#EAF856] text-black px-2.5 py-0.5 rounded-full text-xs font-mono font-bold">
              SYSTEM V4.2
            </span>
          </div>
          <p className="text-stone-500 text-xs sm:text-sm mt-1">
            Official typography, dual-tone chromatic palette, and curved geometry rules for IMBD Agency Ltd.
          </p>
        </div>

        <button
          onClick={() => showToast('Brand assets package generated', 'success')}
          className="px-4 py-2 bg-stone-900 text-white hover:bg-stone-800 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Export Color Palette</span>
        </button>
      </div>

      {/* Color Swatches Grid */}
      <div className="bg-white border border-[#E6E1D6] rounded-[28px] p-6 shadow-xs space-y-4">
        <h2 className="font-semibold text-stone-900 text-sm flex items-center gap-2">
          <Palette className="w-4 h-4 text-stone-600" />
          <span>Official Dual-Tone Color Palette</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
          {colors.map((c) => (
            <div
              key={c.hex}
              className="p-4 rounded-2xl border border-stone-200 bg-stone-50/70 space-y-3 flex flex-col justify-between"
            >
              <div>
                <div
                  className={`w-full h-16 rounded-xl ${c.bg} border border-stone-300/60 shadow-2xs mb-2 flex items-center justify-center font-bold text-xs ${c.text}`}
                >
                  {c.hex}
                </div>
                <h3 className="font-bold text-stone-900 text-xs">{c.name}</h3>
                <p className="text-[11px] text-stone-500 mt-1">{c.role}</p>
              </div>

              <button
                onClick={() => handleCopy(c.hex)}
                className="w-full py-1.5 bg-white hover:bg-stone-100 border border-stone-200 rounded-lg text-[11px] font-mono text-stone-700 font-semibold flex items-center justify-center gap-1 transition-colors cursor-pointer"
              >
                {copiedColor === c.hex ? (
                  <>
                    <Check className="w-3 h-3 text-emerald-600" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3 text-stone-400" />
                    <span>{c.hex}</span>
                  </>
                )}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Typography Matrix */}
      <div className="bg-white border border-[#E6E1D6] rounded-[28px] p-6 shadow-xs space-y-4">
        <h2 className="font-semibold text-stone-900 text-sm flex items-center gap-2">
          <Type className="w-4 h-4 text-stone-600" />
          <span>Typography Pairing Standard</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          <div className="p-5 bg-stone-50 rounded-2xl border border-stone-200 space-y-2">
            <span className="text-[10px] uppercase font-bold text-stone-400 tracking-wider">
              Primary Display & Client Editorial Serif
            </span>
            <h3 className="font-serif-title text-2xl text-stone-900">
              Playfair Display & Cormorant Garamond
            </h3>
            <p className="text-xs text-stone-600">
              Used for client company titles, lead person names, and executive statement headers. Conveys luxury agency craftsmanship.
            </p>
          </div>

          <div className="p-5 bg-stone-50 rounded-2xl border border-stone-200 space-y-2">
            <span className="text-[10px] uppercase font-bold text-stone-400 tracking-wider">
              Tabular Data & Operational Sans
            </span>
            <h3 className="font-sans text-xl font-bold text-stone-900">
              Plus Jakarta Sans & Inter Tabular
            </h3>
            <p className="text-xs text-stone-600">
              Used for data grids, stage stepper navigation, numeric financial counts, BDT currency amounts, and timers.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
