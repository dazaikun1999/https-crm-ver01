import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { INITIAL_HEATMAP } from '../../data/initialData';
import { 
  Flame, 
  Layers, 
  Video, 
  Image as ImageIcon, 
  Calendar, 
  User, 
  X, 
  Clock, 
  CheckCircle2, 
  AlertCircle,
  ChevronRight,
  ExternalLink
} from 'lucide-react';
import { MemberCapacity, HeatmapDay } from '../../types';

export const CreativeHeatmapView: React.FC = () => {
  const { 
    selectedHeatmapMember, 
    setSelectedHeatmapMember,
    showToast 
  } = useApp();

  const [filterType, setFilterType] = useState<'All' | 'Graphics' | 'Video'>('All');
  const [days] = useState<HeatmapDay[]>(INITIAL_HEATMAP);

  const totalAssignedGraphics = 142;
  const totalAssignedVideo = 88;

  return (
    <div className="space-y-6 pb-16 relative">
      {/* Header Controls & Backlog Counters */}
      <div className="bg-white border border-[#E6E1D6] rounded-[28px] p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-serif-title text-2xl sm:text-3xl text-stone-900 font-semibold tracking-tight">
              Creative Capacity Heatmap
            </h1>
            <span className="bg-amber-100 text-amber-900 px-2.5 py-0.5 rounded-full text-xs font-mono font-bold flex items-center gap-1">
              <Flame className="w-3.5 h-3.5 text-amber-600 fill-amber-500" />
              SQUAD WORKLOAD
            </span>
          </div>
          <p className="text-stone-500 text-xs sm:text-sm mt-1">
            Monitor daily asset bottlenecks across lead visual designers and motion editors.
          </p>
        </div>

        {/* Right side: Backlog Counters and Filter Pills */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Backlog counters */}
          <div className="flex items-center gap-2 text-xs">
            <div className="bg-stone-100 border border-stone-200 px-3 py-1.5 rounded-2xl flex items-center gap-1.5 font-medium">
              <ImageIcon className="w-3.5 h-3.5 text-stone-600" />
              <span className="text-stone-500">Unassigned Graphics:</span>
              <span className="font-bold text-stone-900 font-mono">204</span>
            </div>
            <div className="bg-stone-100 border border-stone-200 px-3 py-1.5 rounded-2xl flex items-center gap-1.5 font-medium">
              <Video className="w-3.5 h-3.5 text-stone-600" />
              <span className="text-stone-500">Unassigned Video:</span>
              <span className="font-bold text-stone-900 font-mono">203</span>
            </div>
          </div>

          {/* Toggle pills */}
          <div className="bg-stone-100 p-1 rounded-full border border-stone-200 flex items-center text-xs font-semibold">
            <button
              onClick={() => setFilterType('All')}
              className={`px-3 py-1 rounded-full transition-all cursor-pointer ${
                filterType === 'All'
                  ? 'bg-stone-900 text-white shadow-2xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              All Assets
            </button>
            <button
              onClick={() => setFilterType('Graphics')}
              className={`px-3 py-1 rounded-full transition-all cursor-pointer ${
                filterType === 'Graphics'
                  ? 'bg-[#EAF856] text-black shadow-2xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Graphics
            </button>
            <button
              onClick={() => setFilterType('Video')}
              className={`px-3 py-1 rounded-full transition-all cursor-pointer ${
                filterType === 'Video'
                  ? 'bg-[#EAF856] text-black shadow-2xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Video
            </button>
          </div>
        </div>
      </div>

      {/* Monthly Calendar Heatmap Grid */}
      <div className="bg-white border border-[#E6E1D6] rounded-[28px] p-6 shadow-xs">
        <div className="flex items-center justify-between pb-4 border-b border-stone-100 text-xs">
          <div className="flex items-center gap-2 font-semibold text-stone-900">
            <Calendar className="w-4 h-4 text-stone-600" />
            <span>September 2026 Workload Matrix</span>
          </div>
          <div className="flex items-center gap-3 text-stone-400">
            <span className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-sm bg-emerald-100 border border-emerald-300" />
              <span>Normal (&lt;4)</span>
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-sm bg-amber-100 border border-amber-300" />
              <span>Heavy (5-6)</span>
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-sm bg-red-100 border border-red-300" />
              <span>Overloaded (&gt;6)</span>
            </span>
          </div>
        </div>

        {/* Days Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3 pt-4">
          {days.map((day) => {
            const totalAssignedToday = day.assignments.reduce((acc, m) => acc + m.count, 0);

            return (
              <div
                key={day.dateStr}
                className={`p-3 rounded-2xl border transition-all flex flex-col justify-between min-h-[160px] ${
                  day.isToday
                    ? 'bg-amber-50/70 border-amber-300 ring-2 ring-amber-400/30'
                    : 'bg-stone-50/80 border-stone-200/80 hover:border-stone-300'
                }`}
              >
                {/* Day Header */}
                <div>
                  <div className="flex items-center justify-between pb-1.5 border-b border-stone-200/60 text-xs">
                    <span className="font-bold text-stone-800">
                      {day.dayOfWeek} {day.day}
                    </span>
                    {day.isToday ? (
                      <span className="bg-[#EAF856] text-black text-[10px] font-bold px-1.5 py-0.2 rounded-full">
                        TODAY
                      </span>
                    ) : (
                      <span className="text-stone-400 text-[10px] font-mono">
                        {totalAssignedToday} Assets
                      </span>
                    )}
                  </div>

                  {/* Team Members List for this Day */}
                  <div className="mt-2.5 space-y-1.5">
                    {day.assignments.map((member) => {
                      const isHeavy = member.count >= 6;
                      const isMedium = member.count >= 4;

                      return (
                        <button
                          key={member.memberName}
                          onClick={() => setSelectedHeatmapMember(member)}
                          className={`w-full p-1.5 rounded-xl border text-left flex items-center justify-between cursor-pointer transition-transform hover:scale-102 ${
                            isHeavy
                              ? 'bg-red-50 text-red-900 border-red-200'
                              : isMedium
                              ? 'bg-amber-50 text-amber-900 border-amber-200'
                              : 'bg-white text-stone-800 border-stone-200'
                          }`}
                        >
                          <div className="flex items-center gap-1.5 truncate">
                            <img
                              src={member.avatar}
                              alt={member.memberName}
                              className="w-4 h-4 rounded-full object-cover shrink-0"
                            />
                            <span className="text-[11px] font-medium truncate">
                              {member.memberName.split(' ')[0]}
                            </span>
                          </div>
                          <span
                            className={`text-[10px] font-bold px-1.5 py-0.2 rounded-full ${
                              isHeavy
                                ? 'bg-red-200 text-red-900'
                                : isMedium
                                ? 'bg-amber-200 text-amber-900'
                                : 'bg-stone-100 text-stone-700'
                            }`}
                          >
                            {member.count}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <button
                  onClick={() => {
                    if (day.assignments[0]) {
                      setSelectedHeatmapMember(day.assignments[0]);
                    } else {
                      showToast('No capacity bottlenecks on this date', 'info');
                    }
                  }}
                  className="mt-2 text-[10px] text-stone-500 hover:text-stone-900 flex items-center justify-between pt-1 border-t border-stone-200/50"
                >
                  <span>Inspect capacity</span>
                  <ChevronRight className="w-3 h-3" />
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* =========================================================================
          SLIDE-OVER DRAWER FOR MEMBER'S SPECIFIC CREATIVE ASSETS
          ========================================================================= */}
      {selectedHeatmapMember && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xs flex justify-end z-50 animate-in fade-in">
          <div className="w-full max-w-md bg-white h-full p-6 shadow-2xl overflow-y-auto flex flex-col justify-between animate-in slide-in-from-right">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-stone-200">
                <div className="flex items-center gap-3">
                  <img
                    src={selectedHeatmapMember.avatar}
                    alt={selectedHeatmapMember.memberName}
                    className="w-10 h-10 rounded-full object-cover ring-2 ring-[#EAF856]"
                  />
                  <div>
                    <h2 className="font-bold text-stone-900 text-base">
                      {selectedHeatmapMember.memberName}
                    </h2>
                    <p className="text-xs text-stone-500">{selectedHeatmapMember.role}</p>
                  </div>
                </div>

                <button
                  onClick={() => setSelectedHeatmapMember(null)}
                  className="p-1.5 rounded-full hover:bg-stone-100 text-stone-500"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Status summary */}
              <div className="py-4 border-b border-stone-100 flex items-center justify-between text-xs">
                <span className="text-stone-500">Allocated Deliverables:</span>
                <span className="bg-[#EAF856] text-black font-bold px-3 py-1 rounded-full">
                  {selectedHeatmapMember.count} Creative Deliverables
                </span>
              </div>

              {/* Assets list */}
              <div className="py-4 space-y-3">
                <h3 className="text-xs font-semibold text-stone-400 uppercase tracking-wider">
                  Active Assigned Assets & Client Briefs
                </h3>

                {selectedHeatmapMember.assets.length > 0 ? (
                  selectedHeatmapMember.assets.map((asset) => (
                    <div
                      key={asset.id}
                      className="p-3.5 bg-stone-50 rounded-2xl border border-stone-200 text-xs space-y-1.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-stone-900 text-sm">{asset.title}</span>
                        <span className="px-2 py-0.5 rounded-full text-[10px] bg-stone-200 text-stone-700 font-mono">
                          {asset.aspectRatio}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-stone-500">
                        <span>Client: {asset.client}</span>
                        <span className="font-medium text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                          Due: {asset.deadline}
                        </span>
                      </div>
                      <div className="flex items-center gap-1 text-[11px] text-emerald-700 pt-1">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                        <span>Status: {asset.status}</span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="p-6 text-center text-stone-400 text-xs border border-dashed border-stone-200 rounded-2xl">
                    No individual briefs assigned yet for this slot.
                  </div>
                )}
              </div>
            </div>

            <div className="pt-4 border-t border-stone-200 space-y-2">
              <button
                onClick={() => {
                  showToast(`Workload re-balanced for ${selectedHeatmapMember.memberName}`, 'success');
                  setSelectedHeatmapMember(null);
                }}
                className="w-full py-2.5 bg-stone-900 hover:bg-stone-800 text-white font-semibold text-xs rounded-full transition-colors"
              >
                Rebalance Daily Allocation
              </button>
              <button
                onClick={() => setSelectedHeatmapMember(null)}
                className="w-full py-2 bg-stone-100 hover:bg-stone-200 text-stone-700 font-semibold text-xs rounded-full"
              >
                Close Drawer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
