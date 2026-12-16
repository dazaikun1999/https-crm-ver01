import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Search, 
  Filter, 
  Plus, 
  MoreVertical, 
  ExternalLink, 
  Copy, 
  Trash2, 
  ArrowUpDown,
  Mail,
  Phone,
  Building2,
  Calendar,
  CheckCircle,
  Tag
} from 'lucide-react';
import { FunnelStatus, LeadQuality } from '../../types';

export const LeadsGridView: React.FC = () => {
  const { 
    leads, 
    setSelectedLeadId, 
    setActiveView, 
    updateLead, 
    cloneLead, 
    deleteLead, 
    setIsAddLeadModalOpen,
    showToast 
  } = useApp();

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sectorFilter, setSectorFilter] = useState<string>('All');
  const [qualityFilter, setQualityFilter] = useState<string>('All');
  const [sortField, setSortField] = useState<'name' | 'estimatedValue' | 'stageIndex'>('name');
  const [sortAsc, setSortAsc] = useState<boolean>(true);

  const sectors = ['All', 'Fashion', 'E-commerce', 'Food & Beverage', 'Real Estate', 'Fintech', 'Agriculture & Retail'];

  const filteredLeads = useMemo(() => {
    return leads
      .filter((lead) => {
        const matchesSearch =
          lead.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          lead.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
          lead.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          lead.email.toLowerCase().includes(searchQuery.toLowerCase());
        
        const matchesSector = sectorFilter === 'All' || lead.sector === sectorFilter;
        const matchesQuality = qualityFilter === 'All' || lead.leadQuality === qualityFilter;

        return matchesSearch && matchesSector && matchesQuality;
      })
      .sort((a, b) => {
        let valA: any = a[sortField];
        let valB: any = b[sortField];
        if (typeof valA === 'string') valA = valA.toLowerCase();
        if (typeof valB === 'string') valB = valB.toLowerCase();
        if (valA < valB) return sortAsc ? -1 : 1;
        if (valA > valB) return sortAsc ? 1 : -1;
        return 0;
      });
  }, [leads, searchQuery, sectorFilter, qualityFilter, sortField, sortAsc]);

  const getFunnelStatusColor = (status: FunnelStatus) => {
    switch (status) {
      case 'On Board':
        return 'bg-emerald-100 text-emerald-800 border-emerald-300';
      case 'Meeting Done':
        return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'Proposal Only':
        return 'bg-purple-100 text-purple-800 border-purple-300';
      case 'Following Up':
        return 'bg-amber-100 text-amber-800 border-amber-300';
      case 'Draft':
        return 'bg-stone-100 text-stone-700 border-stone-300';
      case 'Cancelled':
        return 'bg-red-100 text-red-800 border-red-300';
      default:
        return 'bg-stone-100 text-stone-700 border-stone-200';
    }
  };

  const getQualityColor = (quality: LeadQuality) => {
    switch (quality) {
      case 'Highly Qualified':
        return 'bg-emerald-50 text-emerald-700 border-emerald-300 font-semibold';
      case 'Qualified But Slow':
        return 'bg-blue-50 text-blue-700 border-blue-300 font-medium';
      case 'Keep in Touch':
        return 'bg-amber-50 text-amber-700 border-amber-300 font-medium';
      case 'Unqualified':
        return 'bg-red-50 text-red-700 border-red-300 font-medium';
      case 'Unresponsive':
        return 'bg-stone-100 text-stone-600 border-stone-300 font-medium';
    }
  };

  const funnelOptions: FunnelStatus[] = [
    'Draft',
    'Meeting Done',
    'Proposal Only',
    'Following Up',
    'On Board',
    'Cancelled'
  ];

  return (
    <div className="space-y-6 pb-16">
      {/* Top Toolbar */}
      <div className="bg-white border border-[#E6E1D6] rounded-[28px] p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-serif-title text-2xl sm:text-3xl text-stone-900 font-semibold tracking-tight">
              Prospect & Client Leads
            </h1>
            <span className="bg-stone-100 text-stone-700 px-2.5 py-0.5 rounded-full text-xs font-mono font-medium">
              {filteredLeads.length} Records
            </span>
          </div>
          <p className="text-stone-500 text-xs sm:text-sm mt-1">
            Manage pipeline qualification, meeting stages, and client proposals.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* + Add Lead Button */}
          <button
            id="btn-add-lead-main"
            onClick={() => setIsAddLeadModalOpen(true)}
            className="px-5 py-2.5 rounded-full bg-[#EAF856] hover:bg-[#d9e744] text-black font-bold text-xs shadow-xs transition-transform hover:scale-102 flex items-center gap-2 cursor-pointer"
          >
            <Plus className="w-4 h-4 text-black stroke-[3]" />
            <span>+ Add Lead</span>
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white border border-[#E6E1D6] rounded-2xl p-4 shadow-xs flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2 flex-1 min-w-[240px]">
          <div className="relative w-full max-w-md">
            <Search className="w-4 h-4 text-stone-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search by name, company, title or email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-stone-50 border border-stone-200 rounded-full text-xs text-stone-800 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-stone-400"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Sector Filter */}
          <div className="flex items-center gap-1.5 bg-stone-50 border border-stone-200 px-3 py-1.5 rounded-full">
            <Filter className="w-3.5 h-3.5 text-stone-500" />
            <span className="text-stone-500 font-medium">Sector:</span>
            <select
              value={sectorFilter}
              onChange={(e) => setSectorFilter(e.target.value)}
              className="bg-transparent border-none text-stone-800 font-semibold outline-none cursor-pointer text-xs"
            >
              {sectors.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          {/* Quality Filter */}
          <div className="flex items-center gap-1.5 bg-stone-50 border border-stone-200 px-3 py-1.5 rounded-full">
            <Tag className="w-3.5 h-3.5 text-stone-500" />
            <span className="text-stone-500 font-medium">Quality:</span>
            <select
              value={qualityFilter}
              onChange={(e) => setQualityFilter(e.target.value)}
              className="bg-transparent border-none text-stone-800 font-semibold outline-none cursor-pointer text-xs"
            >
              <option value="All">All Qualities</option>
              <option value="Highly Qualified">Highly Qualified</option>
              <option value="Qualified But Slow">Qualified But Slow</option>
              <option value="Keep in Touch">Keep in Touch</option>
              <option value="Unqualified">Unqualified</option>
            </select>
          </div>
        </div>
      </div>

      {/* Interactive Leads Data Table */}
      <div className="bg-white border border-[#E6E1D6] rounded-[28px] overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-stone-700">
            <thead className="bg-stone-50/80 text-stone-500 border-b border-stone-200 text-[11px] uppercase tracking-wider font-semibold">
              <tr>
                <th className="py-3.5 px-4 font-semibold">Lead & Title</th>
                <th className="py-3.5 px-4 font-semibold">Company & Sector</th>
                <th className="py-3.5 px-4 font-semibold">Contact Info</th>
                <th className="py-3.5 px-4 font-semibold">Next Follow-Up</th>
                <th className="py-3.5 px-4 font-semibold">Lead Agent</th>
                <th className="py-3.5 px-4 font-semibold">Funnel Status</th>
                <th className="py-3.5 px-4 font-semibold">Lead Quality</th>
                <th className="py-3.5 px-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {filteredLeads.map((lead) => (
                <tr
                  key={lead.id}
                  className="hover:bg-stone-50/90 transition-colors group cursor-pointer"
                  onClick={() => {
                    setSelectedLeadId(lead.id);
                    setActiveView('lead-detail');
                  }}
                >
                  {/* Lead Title & Name */}
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      {lead.avatarUrl ? (
                        <img
                          src={lead.avatarUrl}
                          alt={lead.name}
                          className="w-9 h-9 rounded-full object-cover ring-1 ring-stone-200"
                        />
                      ) : (
                        <div className="w-9 h-9 rounded-full bg-stone-800 text-stone-200 flex items-center justify-center font-bold text-xs">
                          {lead.name.substring(0, 2)}
                        </div>
                      )}
                      <div>
                        <p className="font-serif-title font-semibold text-stone-900 text-sm hover:text-stone-700">
                          {lead.name}
                        </p>
                        <p className="text-[11px] text-stone-500">{lead.title}</p>
                      </div>
                    </div>
                  </td>

                  {/* Company & Sector */}
                  <td className="py-4 px-4">
                    <p className="font-semibold text-stone-800">{lead.company}</p>
                    <span className="text-[10px] text-stone-400 bg-stone-100 px-2 py-0.5 rounded-full inline-block mt-0.5">
                      {lead.sector}
                    </span>
                  </td>

                  {/* Contact Info */}
                  <td className="py-4 px-4">
                    <p className="text-stone-800 font-mono text-[11px]">{lead.phone}</p>
                    <p className="text-stone-500 text-[11px] truncate max-w-[150px]">{lead.email}</p>
                  </td>

                  {/* Next Follow Up */}
                  <td className="py-4 px-4 whitespace-nowrap">
                    <div className="flex items-center gap-1.5 text-stone-600">
                      <Calendar className="w-3.5 h-3.5 text-stone-400" />
                      <span>{lead.nextFollowUp}</span>
                    </div>
                  </td>

                  {/* Lead Agent */}
                  <td className="py-4 px-4">
                    <span className="font-medium text-stone-800">{lead.assignedAgent}</span>
                  </td>

                  {/* Interactive Funnel Status Dropdown */}
                  <td className="py-4 px-4" onClick={(e) => e.stopPropagation()}>
                    <select
                      value={lead.funnelStatus}
                      onChange={(e) => {
                        updateLead(lead.id, { funnelStatus: e.target.value as FunnelStatus });
                      }}
                      className={`px-2.5 py-1 rounded-full text-xs font-semibold border cursor-pointer outline-none ${getFunnelStatusColor(
                        lead.funnelStatus
                      )}`}
                    >
                      {funnelOptions.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </td>

                  {/* Interactive Lead Quality Badge */}
                  <td className="py-4 px-4">
                    <span className={`px-2.5 py-1 rounded-full text-[11px] border inline-block ${getQualityColor(lead.leadQuality)}`}>
                      {lead.leadQuality}
                    </span>
                  </td>

                  {/* Actions */}
                  <td className="py-4 px-4 text-right" onClick={(e) => e.stopPropagation()}>
                    <div className="flex items-center justify-end gap-1.5 opacity-80 group-hover:opacity-100">
                      <button
                        title="View Details"
                        onClick={() => {
                          setSelectedLeadId(lead.id);
                          setActiveView('lead-detail');
                        }}
                        className="p-1.5 rounded-full hover:bg-stone-200 text-stone-600"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </button>
                      <button
                        title="Clone Record"
                        onClick={() => cloneLead(lead.id)}
                        className="p-1.5 rounded-full hover:bg-stone-200 text-stone-600"
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                      <button
                        title="Delete Record"
                        onClick={() => {
                          if (window.confirm(`Delete ${lead.name}?`)) {
                            deleteLead(lead.id);
                          }
                        }}
                        className="p-1.5 rounded-full hover:bg-red-100 text-stone-600 hover:text-red-700"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
