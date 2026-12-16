import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { INITIAL_MANAGERS } from '../../data/initialData';
import { 
  BarChart3, 
  DollarSign, 
  AlertOctagon, 
  CheckCircle, 
  TrendingUp, 
  Users, 
  ArrowUpRight, 
  AlertTriangle,
  FolderKanban,
  Clock,
  Briefcase
} from 'lucide-react';
import { SquadManager } from '../../types';

export const SquadAnalyticsView: React.FC = () => {
  const { setActiveView, showToast } = useApp();
  const [managers, setManagers] = useState<SquadManager[]>(INITIAL_MANAGERS);

  const handleSendReminder = (name: string) => {
    showToast(`Overdue collection reminder dispatched to ${name}`, 'info');
  };

  return (
    <div className="space-y-6 pb-16">
      {/* Top Header */}
      <div className="bg-white border border-[#E6E1D6] rounded-[28px] p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-serif-title text-2xl sm:text-3xl text-stone-900 font-semibold tracking-tight">
              Squad Performance & Cash Collection
            </h1>
            <span className="bg-[#EAF856] text-black px-2.5 py-0.5 rounded-full text-xs font-mono font-bold">
              Q3 REALTIME
            </span>
          </div>
          <p className="text-stone-500 text-xs sm:text-sm mt-1">
            Tracking agency billings, retainer revenue recovery, and operational SLAs.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveView('media-buy')}
            className="px-4 py-2 bg-stone-900 hover:bg-stone-800 text-white rounded-full text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <span>Media Buy Treasury</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* KPI Metric Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* 1. Large Circular Progress Gauge Card: 48.01% */}
        <div className="bg-white border border-[#E6E1D6] rounded-[28px] p-5 shadow-xs flex items-center gap-4">
          <div className="relative w-20 h-20 shrink-0 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
              <path
                className="text-stone-100"
                strokeWidth="4"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                className="text-amber-500"
                strokeDasharray="48.01, 100"
                strokeWidth="4"
                strokeLinecap="round"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>
            <span className="absolute font-bold text-sm text-stone-900 font-mono">
              48.0%
            </span>
          </div>

          <div>
            <span className="text-[11px] text-stone-400 block font-medium">Recovery Rate</span>
            <h2 className="text-xl font-bold text-stone-900 tracking-tight">48.01%</h2>
            <p className="text-[10px] text-stone-500 mt-0.5">Collection Performance</p>
          </div>
        </div>

        {/* 2. Cash Collection Card */}
        <div className="bg-white border border-[#E6E1D6] rounded-[28px] p-5 shadow-xs flex flex-col justify-between">
          <div>
            <span className="text-[11px] text-stone-400 block font-medium">Cash Realized</span>
            <h2 className="text-2xl font-bold text-emerald-700 tracking-tight">
              1.71 Lac TK
            </h2>
            <p className="text-[11px] text-stone-500 mt-1">
              Collected vs <strong className="text-stone-800 font-semibold">3.56 Lac TK</strong> Active Billings
            </p>
          </div>
          <div className="mt-2 h-1.5 bg-stone-100 rounded-full overflow-hidden">
            <div className="h-full bg-emerald-500 rounded-full w-[48%]" />
          </div>
        </div>

        {/* 3. Overdue Balance Card */}
        <div className="bg-white border border-[#E6E1D6] rounded-[28px] p-5 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-[11px] text-stone-400 block font-medium">Outstanding Debt</span>
              <AlertTriangle className="w-3.5 h-3.5 text-red-500" />
            </div>
            <h2 className="text-2xl font-bold text-red-700 tracking-tight">
              5,08,075 TK
            </h2>
            <p className="text-[11px] text-stone-500 mt-1">
              Overdue Balance across past retainers
            </p>
          </div>
          <span className="text-[10px] text-red-800 bg-red-50 px-2 py-0.5 rounded border border-red-200 inline-block w-fit mt-2">
            Urgent Follow-Up Required
          </span>
        </div>

        {/* 4. Operational Counters */}
        <div className="bg-white border border-[#E6E1D6] rounded-[28px] p-5 shadow-xs">
          <span className="text-[11px] text-stone-400 block font-medium mb-2">Operational SLAs</span>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="p-1.5 bg-stone-50 rounded-xl border border-stone-100">
              <span className="text-[10px] text-stone-400 block">Missed R&D</span>
              <span className="font-bold text-amber-700 font-mono text-sm">8</span>
            </div>
            <div className="p-1.5 bg-stone-50 rounded-xl border border-stone-100">
              <span className="text-[10px] text-stone-400 block">Missed Reports</span>
              <span className="font-bold text-red-600 font-mono text-sm">5</span>
            </div>
            <div className="p-1.5 bg-stone-50 rounded-xl border border-stone-100">
              <span className="text-[10px] text-stone-400 block">Active Projects</span>
              <span className="font-bold text-stone-900 font-mono text-sm">27</span>
            </div>
            <div className="p-1.5 bg-stone-50 rounded-xl border border-stone-100">
              <span className="text-[10px] text-stone-400 block">Due Tasks</span>
              <span className="font-bold text-stone-900 font-mono text-sm">13</span>
            </div>
          </div>
        </div>
      </div>

      {/* Squad Manager Performance Cards */}
      <div className="bg-white border border-[#E6E1D6] rounded-[28px] p-6 shadow-xs">
        <div className="flex items-center justify-between pb-4 border-b border-stone-100">
          <div>
            <h2 className="font-semibold text-stone-900 text-sm">
              Account Strategy Squad Managers
            </h2>
            <p className="text-stone-500 text-xs">
              Portfolio allocations, collected client retainers, and overdue accounts.
            </p>
          </div>
          <span className="text-xs font-mono bg-stone-100 px-2.5 py-0.5 rounded-full text-stone-600">
            5 MANAGERS ACTIVE
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-4">
          {managers.map((mgr) => (
            <div
              key={mgr.id}
              className="p-4 bg-stone-50/80 rounded-2xl border border-stone-200/80 hover:border-stone-300 transition-all space-y-3"
            >
              {/* Header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <img
                    src={mgr.avatar}
                    alt={mgr.name}
                    className="w-9 h-9 rounded-full object-cover ring-1 ring-stone-300"
                  />
                  <div>
                    <h3 className="font-bold text-stone-900 text-xs">{mgr.name}</h3>
                    <p className="text-[10px] text-stone-500">{mgr.role}</p>
                  </div>
                </div>
                {mgr.alerts > 0 ? (
                  <span className="bg-red-100 text-red-700 text-[10px] font-bold px-2 py-0.5 rounded-full border border-red-200 flex items-center gap-1">
                    <AlertTriangle className="w-2.5 h-2.5" />
                    <span>{mgr.alerts} Overdue</span>
                  </span>
                ) : (
                  <span className="bg-emerald-100 text-emerald-700 text-[10px] font-bold px-2 py-0.5 rounded-full border border-emerald-200">
                    Clean SLA
                  </span>
                )}
              </div>

              {/* Data Grid */}
              <div className="grid grid-cols-2 gap-2 text-xs pt-1">
                <div className="bg-white p-2 rounded-xl border border-stone-100">
                  <span className="text-[10px] text-stone-400 block">Projects</span>
                  <span className="font-bold text-stone-900">{mgr.activeProjects} Retainers</span>
                </div>
                <div className="bg-white p-2 rounded-xl border border-stone-100">
                  <span className="text-[10px] text-stone-400 block">Collection</span>
                  <span className="font-bold text-emerald-700 font-mono">{mgr.collectedFees}</span>
                </div>
                <div className="bg-white p-2 rounded-xl border border-stone-100">
                  <span className="text-[10px] text-stone-400 block">Active Billings</span>
                  <span className="font-bold text-stone-800 font-mono">{mgr.billedFees}</span>
                </div>
                <div className="bg-white p-2 rounded-xl border border-stone-100">
                  <span className="text-[10px] text-stone-400 block">Overdue</span>
                  <span className="font-bold text-red-600 font-mono">{mgr.overdueAmount}</span>
                </div>
              </div>

              {/* Progress bar */}
              <div>
                <div className="flex justify-between text-[10px] text-stone-500 mb-1">
                  <span>Recovery Rate</span>
                  <span className="font-bold text-stone-800">{mgr.collectionRate}%</span>
                </div>
                <div className="h-2 bg-stone-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${
                      mgr.collectionRate >= 75
                        ? 'bg-emerald-500'
                        : mgr.collectionRate >= 50
                        ? 'bg-amber-500'
                        : 'bg-red-500'
                    }`}
                    style={{ width: `${mgr.collectionRate}%` }}
                  />
                </div>
              </div>

              <button
                onClick={() => handleSendReminder(mgr.name)}
                className="w-full py-1.5 bg-stone-200 hover:bg-stone-300 text-stone-800 rounded-xl text-[11px] font-semibold transition-colors cursor-pointer"
              >
                Send Statement Notice
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
