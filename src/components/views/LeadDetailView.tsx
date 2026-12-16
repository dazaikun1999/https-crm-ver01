import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Star, 
  Copy, 
  Edit3, 
  Trash2, 
  Check, 
  ChevronRight, 
  ChevronDown, 
  ChevronUp, 
  Info, 
  FileText, 
  Mail, 
  Phone, 
  Building2, 
  Briefcase, 
  Clock, 
  Database, 
  ExternalLink,
  Plus,
  CheckCircle2,
  Calendar,
  Sparkles,
  ArrowRight,
  MoreHorizontal
} from 'lucide-react';
import { StageName } from '../../types';

export const LeadDetailView: React.FC = () => {
  const { 
    selectedLead, 
    updateLead, 
    updateLeadStage, 
    advanceLeadStage, 
    toggleFavoriteLead, 
    cloneLead, 
    deleteLead,
    toggleDuplicateSelection,
    mergeDuplicates,
    deleteDuplicate,
    setIsAddLeadModalOpen,
    showToast 
  } = useApp();

  const [isEditingInline, setIsEditingInline] = useState<string | null>(null);
  const [inlineValue, setInlineValue] = useState<string>('');
  const [historyPage, setHistoryPage] = useState<number>(1);
  const [historyCollapsed, setHistoryCollapsed] = useState<boolean>(false);
  const [dataCardCollapsed, setDataCardCollapsed] = useState<boolean>(false);
  const [dup1Page, setDup1Page] = useState<number>(1);
  const [dup2Page, setDup2Page] = useState<number>(1);

  if (!selectedLead) {
    return (
      <div className="p-12 text-center text-stone-500">
        No lead selected. Please select a lead from the pipeline.
      </div>
    );
  }

  const stages: StageName[] = ['Contacted', 'Nurturing', 'Unqualified', 'Converted'];

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    showToast(`Copied ${label} to clipboard: ${text}`, 'info');
  };

  const handleStartInlineEdit = (field: string, currentVal: string) => {
    setIsEditingInline(field);
    setInlineValue(currentVal);
  };

  const handleSaveInlineEdit = (field: string) => {
    updateLead(selectedLead.id, { [field]: inlineValue });
    setIsEditingInline(null);
  };

  return (
    <div className="space-y-6 pb-16">
      {/* =========================================================================
          TOP LEAD HEADER CARD (LIGHT OAT/WHITE, ROUNDED-3XL P-6)
          ========================================================================= */}
      <section 
        aria-label="Lead overview header"
        className="bg-[#FFFFFF] border border-[#E6E1D6] rounded-[28px] p-6 shadow-xs relative overflow-hidden"
      >
        {/* Subtle accent bar at very top of card */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-stone-200 via-stone-300 to-stone-200" />

        {/* Row 1: Profile Avatar + Favorite Star + Name in Editorial Serif + Category Pill + Action Buttons */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-stone-100">
          <div className="flex items-center gap-3.5">
            <div className="relative">
              {selectedLead.avatarUrl ? (
                <img
                  src={selectedLead.avatarUrl}
                  alt={selectedLead.name}
                  className="w-13 h-13 rounded-full object-cover ring-2 ring-stone-200"
                />
              ) : (
                <div className="w-13 h-13 rounded-full bg-stone-800 text-stone-200 flex items-center justify-center font-bold text-base">
                  {selectedLead.name.substring(0, 2).toUpperCase()}
                </div>
              )}
              <button
                id="lead-star-toggle"
                onClick={() => toggleFavoriteLead(selectedLead.id)}
                title={selectedLead.isFavorite ? 'Remove from favorites' : 'Add to favorites'}
                className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-white border border-stone-200 shadow-xs flex items-center justify-center hover:scale-110 transition-transform"
              >
                <Star
                  className={`w-3.5 h-3.5 ${
                    selectedLead.isFavorite
                      ? 'fill-amber-400 text-amber-400'
                      : 'text-stone-400 hover:text-amber-400'
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center gap-2.5 flex-wrap">
              <h1 className="font-serif-title text-2xl sm:text-3xl lg:text-4xl text-stone-900 font-semibold tracking-tight">
                {selectedLead.name}
              </h1>
              <span className="bg-stone-100 text-stone-600 text-xs px-3 py-1 rounded-full font-medium border border-stone-200/60">
                {selectedLead.category}
              </span>
            </div>
          </div>

          {/* Action Buttons on the Right */}
          <div className="flex items-center gap-2">
            <button
              id="lead-action-clone"
              onClick={() => cloneLead(selectedLead.id)}
              className="px-4 py-1.5 rounded-full bg-stone-50 hover:bg-stone-100 border border-stone-200 text-xs font-semibold text-stone-700 transition-colors shadow-2xs cursor-pointer flex items-center gap-1.5"
            >
              <Copy className="w-3.5 h-3.5 text-stone-500" />
              <span>Clone</span>
            </button>
            <button
              id="lead-action-edit"
              onClick={() => handleStartInlineEdit('name', selectedLead.name)}
              className="px-4 py-1.5 rounded-full bg-stone-50 hover:bg-stone-100 border border-stone-200 text-xs font-semibold text-stone-700 transition-colors shadow-2xs cursor-pointer flex items-center gap-1.5"
            >
              <Edit3 className="w-3.5 h-3.5 text-stone-500" />
              <span>Edit</span>
            </button>
            <button
              id="lead-action-delete"
              onClick={() => {
                if (window.confirm(`Are you sure you want to delete ${selectedLead.name}?`)) {
                  deleteLead(selectedLead.id);
                }
              }}
              className="px-4 py-1.5 rounded-full bg-stone-50 hover:bg-red-50 hover:text-red-700 hover:border-red-200 border border-stone-200 text-xs font-semibold text-stone-700 transition-colors shadow-2xs cursor-pointer flex items-center gap-1.5"
            >
              <Trash2 className="w-3.5 h-3.5 text-stone-500 hover:text-red-600" />
              <span>Delete</span>
            </button>
          </div>
        </div>

        {/* Row 2: Metadata Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 py-4 border-b border-stone-100 text-xs">
          {/* Title */}
          <div>
            <span className="text-stone-400 font-medium block mb-1">Title</span>
            <div className="flex items-center justify-between group">
              <span className="font-semibold text-stone-800 text-sm">{selectedLead.title}</span>
              <button 
                onClick={() => handleStartInlineEdit('title', selectedLead.title)}
                className="opacity-0 group-hover:opacity-100 p-1 text-stone-400 hover:text-stone-700"
              >
                <Edit3 className="w-3 h-3" />
              </button>
            </div>
          </div>

          {/* Company */}
          <div>
            <span className="text-stone-400 font-medium block mb-1">Company</span>
            <div className="flex items-center justify-between group">
              <span className="font-semibold text-stone-800 text-sm">{selectedLead.company}</span>
              <button 
                onClick={() => handleStartInlineEdit('company', selectedLead.company)}
                className="opacity-0 group-hover:opacity-100 p-1 text-stone-400 hover:text-stone-700"
              >
                <Edit3 className="w-3 h-3" />
              </button>
            </div>
          </div>

          {/* Phone */}
          <div>
            <span className="text-stone-400 font-medium block mb-1">Phone</span>
            <div className="flex items-center justify-between">
              <button
                id="copy-phone-btn"
                onClick={() => copyToClipboard(selectedLead.phone, 'Phone number')}
                className="font-semibold text-stone-800 hover:text-blue-700 hover:underline flex items-center gap-1 text-sm text-left"
              >
                <span>{selectedLead.phone}</span>
                <Copy className="w-3 h-3 text-stone-400" />
              </button>
            </div>
          </div>

          {/* Email */}
          <div>
            <span className="text-stone-400 font-medium block mb-1">Email</span>
            <div className="flex items-center justify-between">
              <a
                href={`mailto:${selectedLead.email}`}
                className="font-semibold text-stone-800 hover:text-blue-700 hover:underline truncate max-w-full text-sm"
              >
                {selectedLead.email}
              </a>
            </div>
          </div>
        </div>

        {/* Row 3: Interactive Stage Progression Stepper (Horizontal Pill Track matching screenshot) */}
        <div className="py-4 border-b border-stone-100">
          <div className="flex items-center gap-2 overflow-x-auto py-1">
            {stages.map((stg, idx) => {
              const isPast = idx < selectedLead.stageIndex;
              const isCurrent = idx === selectedLead.stageIndex;

              return (
                <button
                  key={stg}
                  id={`stage-pill-${stg.toLowerCase()}`}
                  onClick={() => updateLeadStage(selectedLead.id, stg)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all flex items-center gap-1.5 shrink-0 cursor-pointer shadow-2xs ${
                    isCurrent
                      ? 'bg-[#222222] text-white'
                      : isPast
                      ? 'bg-stone-800 text-stone-200'
                      : 'bg-stone-100 text-stone-500 hover:bg-stone-200/80 hover:text-stone-800'
                  }`}
                >
                  {(isPast || isCurrent) && (
                    <Check className="w-3.5 h-3.5 text-stone-300 stroke-[2.5]" />
                  )}
                  <span>{stg}</span>
                </button>
              );
            })}

            {/* The "Next >" Action Button in vibrant electric lemon-yellow */}
            <button
              id="stage-next-step-btn"
              onClick={() => advanceLeadStage(selectedLead.id)}
              className="px-5 py-2 rounded-full bg-[#EAF856] hover:bg-[#dbe942] text-black font-bold text-xs transition-all shadow-xs flex items-center gap-1 shrink-0 cursor-pointer"
            >
              <span>Next</span>
              <ChevronRight className="w-3.5 h-3.5 text-black stroke-[3]" />
            </button>
          </div>
        </div>

        {/* Row 4: Sub-Grid of Detailed Editable Metadata (As shown in screenshot) */}
        <div className="pt-4 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 text-xs">
          {/* Title */}
          <div className="bg-stone-50/80 p-2.5 rounded-2xl border border-stone-100">
            <span className="text-[11px] text-stone-400 block mb-0.5">Title</span>
            {isEditingInline === 'title' ? (
              <div className="flex items-center gap-1">
                <input
                  type="text"
                  value={inlineValue}
                  onChange={(e) => setInlineValue(e.target.value)}
                  className="bg-white border border-stone-300 rounded px-1.5 py-0.5 text-xs w-full"
                />
                <button onClick={() => handleSaveInlineEdit('title')} className="text-emerald-600 font-bold">✓</button>
              </div>
            ) : (
              <div className="flex items-center justify-between group">
                <span className="font-semibold text-stone-800 truncate">{selectedLead.title}</span>
                <button onClick={() => handleStartInlineEdit('title', selectedLead.title)} className="opacity-0 group-hover:opacity-100 text-stone-400">
                  <Edit3 className="w-3 h-3" />
                </button>
              </div>
            )}
          </div>

          {/* Name */}
          <div className="bg-stone-50/80 p-2.5 rounded-2xl border border-stone-100">
            <span className="text-[11px] text-stone-400 block mb-0.5">Name</span>
            {isEditingInline === 'alias' ? (
              <div className="flex items-center gap-1">
                <input
                  type="text"
                  value={inlineValue}
                  onChange={(e) => setInlineValue(e.target.value)}
                  className="bg-white border border-stone-300 rounded px-1.5 py-0.5 text-xs w-full"
                />
                <button onClick={() => handleSaveInlineEdit('alias')} className="text-emerald-600 font-bold">✓</button>
              </div>
            ) : (
              <div className="flex items-center justify-between group">
                <span className="font-semibold text-stone-800 truncate">{selectedLead.alias || selectedLead.name}</span>
                <button onClick={() => handleStartInlineEdit('alias', selectedLead.alias || selectedLead.name)} className="opacity-0 group-hover:opacity-100 text-stone-400">
                  <Edit3 className="w-3 h-3" />
                </button>
              </div>
            )}
          </div>

          {/* Company */}
          <div className="bg-stone-50/80 p-2.5 rounded-2xl border border-stone-100">
            <span className="text-[11px] text-stone-400 block mb-0.5">Company</span>
            <div className="flex items-center justify-between group">
              <span className="font-semibold text-stone-800 truncate">{selectedLead.company}</span>
              <button onClick={() => handleStartInlineEdit('company', selectedLead.company)} className="opacity-0 group-hover:opacity-100 text-stone-400">
                <Edit3 className="w-3 h-3" />
              </button>
            </div>
          </div>

          {/* Lead Status */}
          <div className="bg-stone-50/80 p-2.5 rounded-2xl border border-stone-100">
            <span className="text-[11px] text-stone-400 block mb-0.5">Lead Status</span>
            <div className="flex items-center justify-between group">
              <select
                value={selectedLead.leadStatusText}
                onChange={(e) => updateLead(selectedLead.id, { leadStatusText: e.target.value })}
                className="font-semibold text-stone-800 bg-transparent border-none outline-none cursor-pointer text-xs p-0 w-full"
              >
                <option value="Open">Open</option>
                <option value="Meeting Done">Meeting Done</option>
                <option value="Proposal Sent">Proposal Sent</option>
                <option value="Active Retainer">Active Retainer</option>
                <option value="Budget Incompatible">Budget Incompatible</option>
              </select>
            </div>
          </div>

          {/* Phone */}
          <div className="bg-stone-50/80 p-2.5 rounded-2xl border border-stone-100">
            <span className="text-[11px] text-stone-400 block mb-0.5">Phone</span>
            <div className="flex items-center justify-between group">
              <span className="font-semibold text-stone-800 truncate">{selectedLead.phone}</span>
              <button onClick={() => copyToClipboard(selectedLead.phone, 'Phone')} className="text-stone-400 hover:text-stone-700">
                <Copy className="w-3 h-3" />
              </button>
            </div>
          </div>

          {/* Email */}
          <div className="bg-stone-50/80 p-2.5 rounded-2xl border border-stone-100">
            <span className="text-[11px] text-stone-400 block mb-0.5">Email</span>
            <div className="flex items-center justify-between group">
              <span className="font-semibold text-stone-800 truncate">{selectedLead.email}</span>
              <button onClick={() => copyToClipboard(selectedLead.email, 'Email')} className="text-stone-400 hover:text-stone-700">
                <Copy className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          TWO-COLUMN OPERATIONAL LAYOUT
          ========================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* =======================================================================
            LEFT COLUMN: LIGHT / BONE CARDS (5 Cols)
            ======================================================================= */}
        <div className="lg:col-span-5 space-y-6">
          {/* Card 1: Engagement History (15) */}
          <div className="bg-white border border-[#E6E1D6] rounded-[28px] p-5 shadow-xs transition-all">
            <div className="flex items-center justify-between pb-3 border-b border-stone-100">
              <div className="flex items-center gap-2 text-stone-800 font-semibold text-sm">
                <div className="w-6 h-6 rounded-full bg-stone-100 flex items-center justify-center text-stone-600">
                  <Clock className="w-3.5 h-3.5" />
                </div>
                <span>Engagement History ({selectedLead.engagementCount})</span>
              </div>
              <button
                onClick={() => setHistoryCollapsed(!historyCollapsed)}
                className="text-stone-400 hover:text-stone-700 p-1"
              >
                {historyCollapsed ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
              </button>
            </div>

            {!historyCollapsed && (
              <div className="pt-3 space-y-3">
                <div className="space-y-3 divide-y divide-stone-100">
                  {selectedLead.engagementHistory.map((item) => (
                    <div key={item.id} className="pt-2.5 first:pt-0 flex items-start justify-between text-xs">
                      <div className="flex items-start gap-2.5">
                        <div className="w-7 h-7 rounded-full bg-stone-100 border border-stone-200/80 flex items-center justify-center shrink-0 mt-0.5 text-stone-600">
                          {item.type.includes('Form') ? (
                            <FileText className="w-3.5 h-3.5" />
                          ) : (
                            <Mail className="w-3.5 h-3.5" />
                          )}
                        </div>
                        <div>
                          <p className="font-semibold text-stone-800">{item.title}</p>
                          <p className="text-stone-500 text-[11px]">{item.subtitle}</p>
                          {item.meta && (
                            <p className="text-stone-400 text-[10px] mt-0.5">{item.meta}</p>
                          )}
                        </div>
                      </div>
                      <span className="text-stone-400 text-[11px] shrink-0 text-right">
                        {item.timestamp}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Pagination Controls */}
                <div className="pt-3 border-t border-stone-100 flex items-center justify-center gap-3 text-xs text-stone-500">
                  <button
                    onClick={() => setHistoryPage((p) => Math.max(1, p - 1))}
                    className="p-1 rounded hover:bg-stone-100 text-stone-600 disabled:opacity-30"
                    disabled={historyPage === 1}
                  >
                    &lt;
                  </button>
                  <span className="font-mono text-xs">{historyPage} of 3</span>
                  <button
                    onClick={() => setHistoryPage((p) => Math.min(3, p + 1))}
                    className="p-1 rounded hover:bg-stone-100 text-stone-600 disabled:opacity-30"
                    disabled={historyPage === 3}
                  >
                    &gt;
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Card 2: Communication Data Metrics Card (Matching screenshot bar chart!) */}
          <div className="bg-white border border-[#E6E1D6] rounded-[28px] p-5 shadow-xs">
            <div className="flex items-center justify-between pb-3 border-b border-stone-100">
              <div className="flex items-center gap-2 text-stone-800 font-semibold text-sm">
                <div className="w-6 h-6 rounded-full bg-stone-100 flex items-center justify-center text-stone-600">
                  <Database className="w-3.5 h-3.5" />
                </div>
                <span>Data</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => showToast('Displaying extended communication audit log', 'info')}
                  className="text-[11px] font-semibold text-stone-600 hover:text-stone-900 px-2.5 py-0.5 rounded-full bg-stone-100 hover:bg-stone-200 transition-colors"
                >
                  View all
                </button>
                <button
                  onClick={() => setDataCardCollapsed(!dataCardCollapsed)}
                  className="text-stone-400 hover:text-stone-700 p-1"
                >
                  {dataCardCollapsed ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {!dataCardCollapsed && (
              <div className="pt-4 space-y-4">
                <div>
                  <div className="text-3xl font-bold text-stone-900 tracking-tight">
                    {selectedLead.communicationHours || '2.2h'}
                  </div>
                  <p className="text-xs text-stone-500 font-medium">Communication with Lead</p>
                </div>

                {/* Bar chart matching exact reference design */}
                <div className="bg-stone-50/70 p-4 rounded-2xl border border-stone-100">
                  <div className="flex items-end justify-around h-36 pt-4 pb-2 px-2">
                    {/* Bar 1: 1h 1min - diagonal striped hatch pattern */}
                    <div className="flex flex-col items-center gap-1.5 h-full justify-end">
                      <span className="text-[11px] text-stone-600 font-mono font-medium">1h 1min</span>
                      <div className="w-16 sm:w-20 h-24 rounded-2xl striped-bar border border-stone-600 shadow-xs transition-all hover:opacity-90" />
                    </div>

                    {/* Bar 2: 40 min - solid dark charcoal */}
                    <div className="flex flex-col items-center gap-1.5 h-full justify-end">
                      <span className="text-[11px] text-stone-600 font-mono font-medium">40 min</span>
                      <div className="w-8 sm:w-10 h-16 rounded-2xl bg-[#222222] shadow-xs transition-all hover:bg-stone-800" />
                    </div>

                    {/* Bar 3: 30 min - light warm bone */}
                    <div className="flex flex-col items-center gap-1.5 h-full justify-end">
                      <span className="text-[11px] text-stone-600 font-mono font-medium">30 min</span>
                      <div className="w-8 sm:w-10 h-12 rounded-2xl bg-stone-300/80 shadow-2xs transition-all hover:bg-stone-300" />
                    </div>
                  </div>

                  {/* Badges row below bars */}
                  <div className="flex items-center justify-around text-[11px] font-medium pt-2 border-t border-stone-200/60">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-[#EAF856] border border-stone-800 inline-block" />
                      <span className="text-stone-700">+ 15%</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-[#222222] inline-block" />
                      <span className="text-stone-700">• 10%</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-stone-400 inline-block" />
                      <span className="text-stone-700">• 5%</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* =======================================================================
            RIGHT COLUMN: DARK GRAPHITE CONTRAST PANELS (7 Cols - Screenshot Replica)
            ======================================================================= */}
        <div className="lg:col-span-7 space-y-4">
          {/* Duplicate Detection Alert Ribbon */}
          {selectedLead.duplicates.length > 0 ? (
            <div className="bg-stone-200/80 border border-stone-300/80 rounded-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs shadow-2xs">
              <div className="flex items-center gap-2 text-stone-800 font-medium">
                <Info className="w-4 h-4 text-stone-700 shrink-0" />
                <span>
                  We found {selectedLead.duplicates.length} potential duplicates of this lead. To merge duplicates, choose up to 3 leads.
                </span>
              </div>

              {/* Three interactive electric yellow pill buttons */}
              <div className="flex items-center gap-2 shrink-0">
                <button
                  id="duplicate-new-lead-btn"
                  onClick={() => setIsAddLeadModalOpen(true)}
                  className="px-3.5 py-1.5 rounded-full bg-[#EAF856] hover:bg-[#d8e645] text-black font-semibold text-xs transition-colors shadow-xs cursor-pointer"
                >
                  New Lead
                </button>
                <button
                  id="duplicate-delete-btn"
                  onClick={() => {
                    if (selectedLead.duplicates.length > 0) {
                      deleteDuplicate(selectedLead.id, selectedLead.duplicates[0].id);
                    }
                  }}
                  className="px-3.5 py-1.5 rounded-full bg-[#EAF856] hover:bg-[#d8e645] text-black font-semibold text-xs transition-colors shadow-xs cursor-pointer"
                >
                  Delete
                </button>
                <button
                  id="duplicate-merge-btn"
                  onClick={() => mergeDuplicates(selectedLead.id)}
                  className="px-4 py-1.5 rounded-full bg-[#EAF856] hover:bg-[#d8e645] text-black font-bold text-xs transition-colors shadow-xs cursor-pointer flex items-center gap-1"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-black" />
                  <span>Merge</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-emerald-950/20 border border-emerald-500/30 text-emerald-800 rounded-2xl p-4 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2 font-medium">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>All duplicates resolved! Master profile has unified history records.</span>
              </div>
              <button
                onClick={() => {
                  // Re-seed duplicates for testing
                  window.location.reload();
                }}
                className="text-stone-500 underline text-[11px] hover:text-stone-800"
              >
                Reset sample duplicates
              </button>
            </div>
          )}

          {/* Duplicate Comparison Card 1 (Dark Matte Charcoal #222222) */}
          {selectedLead.duplicates[0] && (
            <div className="bg-[#222222] text-white rounded-[28px] p-5 border border-stone-800 shadow-xl transition-all">
              {/* Card Top Row */}
              <div className="flex flex-wrap items-center justify-between pb-4 border-b border-stone-800 gap-2">
                <div className="flex items-center gap-2.5">
                  <button
                    onClick={() => toggleDuplicateSelection(selectedLead.id, selectedLead.duplicates[0].id)}
                    className="w-5 h-5 rounded-full bg-[#EAF856] flex items-center justify-center text-black shadow-xs cursor-pointer hover:scale-105"
                  >
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </button>
                  <div className="w-7 h-7 rounded-full bg-stone-700 flex items-center justify-center text-stone-200">
                    <Briefcase className="w-3.5 h-3.5" />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-stone-100 text-sm">
                      {selectedLead.duplicates[0].name}
                    </span>
                    <Info className="w-3 h-3 text-stone-400" />
                    <span className="bg-stone-800 text-stone-300 text-[10px] px-2 py-0.5 rounded-full">
                      {selectedLead.duplicates[0].badge}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-xs text-stone-400">
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-stone-400" />
                    <span className="text-stone-200 font-medium">Engagement History (4)</span>
                  </div>
                  <ChevronDown className="w-3.5 h-3.5 text-stone-400" />
                </div>
              </div>

              {/* Sub-Panel: Two columns inside duplicate card */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 text-xs">
                {/* Left Sub-Col: Lead Attributes */}
                <div className="space-y-3 pr-0 md:pr-4 md:border-r border-stone-800">
                  {/* Title */}
                  <div className="flex items-start gap-2.5">
                    <Briefcase className="w-4 h-4 text-stone-500 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-stone-400 block text-[11px]">Title</span>
                      <span className="font-semibold text-stone-200 flex items-center gap-1">
                        {selectedLead.duplicates[0].title}
                        <Info className="w-3 h-3 text-stone-500" />
                      </span>
                    </div>
                  </div>

                  {/* Company */}
                  <div className="flex items-start gap-2.5">
                    <Building2 className="w-4 h-4 text-stone-500 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-stone-400 block text-[11px]">Company</span>
                      <span className="font-semibold text-stone-200 flex items-center gap-1">
                        {selectedLead.duplicates[0].company}
                        <Info className="w-3 h-3 text-stone-500" />
                      </span>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex items-start gap-2.5">
                    <Phone className="w-4 h-4 text-stone-500 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-stone-400 block text-[11px]">Phone</span>
                      <span className="font-semibold text-stone-200 flex items-center gap-1">
                        {selectedLead.duplicates[0].phone}
                        <Info className="w-3 h-3 text-stone-500" />
                      </span>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-start gap-2.5">
                    <Mail className="w-4 h-4 text-stone-500 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-stone-400 block text-[11px]">Email</span>
                      <span className="font-semibold text-stone-200">
                        {selectedLead.duplicates[0].email}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right Sub-Col: Nested Engagement History Box */}
                <div className="space-y-2.5">
                  <div className="text-[11px] text-stone-400 flex items-center justify-between">
                    <span>Lead Registration Form on Website</span>
                    <Info className="w-3 h-3 text-stone-500" />
                  </div>

                  {/* Form View Item */}
                  <div className="flex items-center justify-between text-[11px] text-stone-300 py-1">
                    <div className="flex items-center gap-2">
                      <div className="w-5 h-5 rounded-full bg-stone-800 flex items-center justify-center text-stone-400">
                        <FileText className="w-3 h-3" />
                      </div>
                      <span>Form: Registration</span>
                    </div>
                    <span className="text-stone-400 text-[10px]">1 mos 6 days ago</span>
                  </div>

                  {/* Form Registration Card (Inner Dark Pill/Box matching screenshot) */}
                  <div className="bg-[#1A1A1A] p-3 rounded-2xl border border-stone-800 text-[11px] space-y-1 relative">
                    <div className="flex items-center justify-between text-stone-400 pb-1">
                      <span className="font-medium text-stone-300">Form Registration</span>
                      <MoreHorizontal className="w-3.5 h-3.5 text-stone-500 cursor-pointer" />
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-[10px]">
                      <div>
                        <span className="text-stone-400">Name: </span>
                        <span className="text-stone-200 font-semibold">Bertha Boxer</span>
                      </div>
                      <div>
                        <span className="text-stone-400">Company: </span>
                        <span className="text-stone-200 font-semibold">Company Director</span>
                      </div>
                      <div>
                        <span className="text-stone-400">Phone: </span>
                        <span className="text-stone-200">(850) 479-0000</span>
                      </div>
                      <div>
                        <span className="text-stone-400">Email: </span>
                        <span className="text-stone-200 truncate block">bertha.b@gmail.com</span>
                      </div>
                    </div>
                  </div>

                  {/* Form Success */}
                  <div className="flex items-center justify-between text-[11px] text-stone-300 py-1">
                    <div className="flex items-center gap-2">
                      <div className="w-5 h-5 rounded-full bg-stone-800 flex items-center justify-center text-stone-400">
                        <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                      </div>
                      <span>Form: White Paper Download</span>
                    </div>
                    <span className="text-stone-400 text-[10px]">1 mos 6 days ago</span>
                  </div>

                  {/* Pagination */}
                  <div className="pt-2 flex items-center justify-end gap-2 text-[10px] text-stone-400">
                    <span>1 of 2</span>
                    <button className="text-stone-300 hover:text-white">&gt;</button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Duplicate Comparison Card 2 (Dark Matte Charcoal #222222) */}
          {selectedLead.duplicates[1] && (
            <div className="bg-[#222222] text-white rounded-[28px] p-5 border border-stone-800 shadow-xl transition-all">
              {/* Card Top Row */}
              <div className="flex flex-wrap items-center justify-between pb-4 border-b border-stone-800 gap-2">
                <div className="flex items-center gap-2.5">
                  <button
                    onClick={() => toggleDuplicateSelection(selectedLead.id, selectedLead.duplicates[1].id)}
                    className="w-5 h-5 rounded-full bg-[#EAF856] flex items-center justify-center text-black shadow-xs cursor-pointer hover:scale-105"
                  >
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </button>
                  {selectedLead.duplicates[1].avatarUrl ? (
                    <img
                      src={selectedLead.duplicates[1].avatarUrl}
                      alt={selectedLead.duplicates[1].name}
                      className="w-7 h-7 rounded-full object-cover"
                    />
                  ) : (
                    <div className="w-7 h-7 rounded-full bg-stone-700 flex items-center justify-center text-stone-200">
                      <Briefcase className="w-3.5 h-3.5" />
                    </div>
                  )}
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-stone-100 text-sm">
                      {selectedLead.duplicates[1].name}
                    </span>
                    <Info className="w-3 h-3 text-stone-400" />
                    <span className="bg-stone-800 text-stone-300 text-[10px] px-2 py-0.5 rounded-full">
                      {selectedLead.duplicates[1].badge}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-xs text-stone-400">
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-stone-400" />
                    <span className="text-stone-200 font-medium">Engagement History (6)</span>
                  </div>
                  <ChevronDown className="w-3.5 h-3.5 text-stone-400" />
                </div>
              </div>

              {/* Sub-Panel */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 text-xs">
                {/* Left Sub-Col */}
                <div className="space-y-3 pr-0 md:pr-4 md:border-r border-stone-800">
                  {/* Title */}
                  <div className="flex items-start gap-2.5">
                    <Briefcase className="w-4 h-4 text-stone-500 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-stone-400 block text-[11px]">Title</span>
                      <span className="font-semibold text-stone-200 flex items-center gap-1">
                        {selectedLead.duplicates[1].title}
                        <Info className="w-3 h-3 text-stone-500" />
                      </span>
                    </div>
                  </div>

                  {/* Company */}
                  <div className="flex items-start gap-2.5">
                    <Building2 className="w-4 h-4 text-stone-500 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-stone-400 block text-[11px]">Company</span>
                      <span className="font-semibold text-stone-200 flex items-center gap-1">
                        {selectedLead.duplicates[1].company}
                        <Info className="w-3 h-3 text-stone-500" />
                      </span>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex items-start gap-2.5">
                    <Phone className="w-4 h-4 text-stone-500 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-stone-400 block text-[11px]">Phone</span>
                      <span className="font-semibold text-stone-200 flex items-center gap-1">
                        {selectedLead.duplicates[1].phone}
                        <Info className="w-3 h-3 text-stone-500" />
                      </span>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-start gap-2.5">
                    <Mail className="w-4 h-4 text-stone-500 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-stone-400 block text-[11px]">Email</span>
                      <span className="font-semibold text-stone-200">
                        {selectedLead.duplicates[1].email}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right Sub-Col: Nested Engagement Box */}
                <div className="space-y-2.5">
                  <div className="text-[11px] text-stone-400 flex items-center justify-between">
                    <span className="flex items-center gap-1.5">
                      <span>Who created:</span>
                      <span className="text-stone-200 font-semibold">Frankie Davies</span>
                    </span>
                    <ChevronUp className="w-3 h-3 text-stone-400" />
                  </div>

                  {/* Email Open */}
                  <div className="flex items-center justify-between text-[11px] text-stone-300 py-1">
                    <div className="flex items-center gap-2">
                      <div className="w-5 h-5 rounded-full bg-stone-800 flex items-center justify-center text-stone-400">
                        <Mail className="w-3 h-3" />
                      </div>
                      <span>Email Open (One to One)</span>
                    </div>
                    <span className="text-stone-400 text-[10px]">1 mos 1 days ago</span>
                  </div>

                  {/* Form View */}
                  <div className="flex items-center justify-between text-[11px] text-stone-300 py-1">
                    <div className="flex items-center gap-2">
                      <div className="w-5 h-5 rounded-full bg-stone-800 flex items-center justify-center text-stone-400">
                        <FileText className="w-3 h-3" />
                      </div>
                      <span>Form: Registration</span>
                    </div>
                    <span className="text-stone-400 text-[10px]">1 mos 6 days ago</span>
                  </div>

                  {/* Form Registration card */}
                  <div className="bg-[#1A1A1A] p-3 rounded-2xl border border-stone-800 text-[11px] space-y-1">
                    <div className="flex items-center justify-between text-stone-400 pb-1">
                      <span className="font-medium text-stone-300">Form Registration</span>
                      <MoreHorizontal className="w-3.5 h-3.5 text-stone-500 cursor-pointer" />
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-[10px]">
                      <div>
                        <span className="text-stone-400">Name: </span>
                        <span className="text-stone-200 font-semibold">Bertha B.</span>
                      </div>
                      <div>
                        <span className="text-stone-400">Company: </span>
                        <span className="text-stone-200 font-semibold">Coop. of Florida</span>
                      </div>
                      <div>
                        <span className="text-stone-400">Phone: </span>
                        <span className="text-stone-200">(850) 644-0000</span>
                      </div>
                      <div>
                        <span className="text-stone-400">Email: </span>
                        <span className="text-stone-200 truncate block">bertha.b@gmail.com</span>
                      </div>
                    </div>
                  </div>

                  {/* Pagination */}
                  <div className="pt-2 flex items-center justify-end gap-2 text-[10px] text-stone-400">
                    <span>1 of 3</span>
                    <button className="text-stone-300 hover:text-white">&gt;</button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
