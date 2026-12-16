import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  LayoutDashboard, 
  Users, 
  Briefcase, 
  Flame, 
  Palette, 
  CreditCard, 
  BarChart3, 
  Coins, 
  Star,
  Plus,
  Compass,
  FileSpreadsheet
} from 'lucide-react';
import { ActiveView } from '../../types';

export const Sidebar: React.FC = () => {
  const { 
    activeView, 
    setActiveView, 
    sidebarCollapsed, 
    setIsAddLeadModalOpen, 
    setIsAddTaskModalOpen 
  } = useApp();

  const navItems: Array<{
    label: string;
    view: ActiveView;
    icon: React.ComponentType<{ className?: string }>;
    path: string;
    badge?: string;
  }> = [
    { label: 'Dashboard', view: 'squad-analytics', icon: LayoutDashboard, path: '/dashboard' },
    { label: 'Sales Leads & Pipeline', view: 'sales-leads', icon: Users, path: '/sales/leads', badge: 'Hot' },
    { label: 'Retainer Workspaces', view: 'retainer-workspace', icon: Briefcase, path: '/work/projects' },
    { label: 'Creative Heatmap', view: 'creative-heatmap', icon: Flame, path: '/work/creative-heatmap' },
    { label: 'Brand Guidelines', view: 'brand-guideline', icon: Palette, path: '/work/brand-guideline' },
    { label: 'Media Buy Treasury', view: 'media-buy', icon: CreditCard, path: '/media-buy/transactions' },
    { label: 'Squad Analytics', view: 'squad-analytics', icon: BarChart3, path: '/digital-marketing/team-analytics' },
    { label: 'DigiCoin & Profile', view: 'profile-gamification', icon: Coins, path: '/profile', badge: '6.0k' },
  ];

  if (sidebarCollapsed) {
    return (
      <aside aria-label="Sidebar Mini Navigation" className="w-16 bg-[#171717] text-stone-300 flex flex-col justify-between shrink-0 py-4 px-2 border-r border-stone-800 select-none transition-all duration-300">
        <div className="space-y-4">
          <div 
            title="Team Score: 9.3"
            className="w-10 h-10 mx-auto rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-300 font-bold text-xs cursor-pointer select-none"
          >
            ★9.3
          </div>

          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeView === item.view || (item.view === 'sales-leads' && activeView === 'lead-detail');

              return (
                <button
                  key={item.label}
                  id={`sidebar-mini-${item.view}`}
                  title={item.label}
                  onClick={() => setActiveView(item.view)}
                  style={{ WebkitTapHighlightColor: 'transparent' }}
                  className={`w-10 h-10 mx-auto rounded-xl flex items-center justify-center transition-colors duration-150 cursor-pointer focus:outline-none focus:ring-0 focus-visible:outline-none select-none ${
                    isActive
                      ? 'bg-[#EAF856] text-black shadow-[0_0_12px_rgba(234,248,86,0.3)] font-bold'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60 active:bg-slate-800/90 active:scale-[0.98]'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </button>
              );
            })}
          </nav>
        </div>

        <div className="flex flex-col items-center gap-2">
          <button
            id="sidebar-mini-add-lead"
            title="+ Add Lead"
            onClick={() => setIsAddLeadModalOpen(true)}
            style={{ WebkitTapHighlightColor: 'transparent' }}
            className="w-9 h-9 rounded-full bg-[#EAF856] text-black font-bold flex items-center justify-center hover:scale-105 active:scale-95 transition-transform duration-150 shadow-xs focus:outline-none focus:ring-0 focus-visible:outline-none select-none cursor-pointer"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </aside>
    );
  }

  return (
    <aside aria-label="Main Application Sidebar" className="w-60 bg-[#171717] text-stone-300 flex flex-col justify-between shrink-0 p-3 space-y-4 border-r border-stone-800 select-none transition-all duration-300">
      <div className="space-y-3">
        {/* Pinned Team Score Badge */}
        <div className="bg-amber-500/10 border border-amber-500/25 rounded-2xl p-2.5 flex items-center justify-between text-xs select-none">
          <div className="flex items-center gap-1.5 text-amber-300 font-bold">
            <Star className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
            <span>9.3 Team Score</span>
          </div>
          <span className="text-[10px] bg-amber-400/20 text-amber-200 px-2 py-0.5 rounded-full font-mono font-medium">
            TOP TIER
          </span>
        </div>

        {/* Quick View Toggle Pills */}
        <div className="flex items-center bg-stone-900/90 p-1 rounded-xl border border-stone-800/80 text-[11px]">
          <button
            id="quick-detail-view-btn"
            onClick={() => setActiveView('lead-detail')}
            style={{ WebkitTapHighlightColor: 'transparent' }}
            className={`flex-1 py-1 px-2 rounded-lg text-center transition-colors duration-150 cursor-pointer font-medium focus:outline-none focus:ring-0 focus-visible:outline-none select-none ${
              activeView === 'lead-detail'
                ? 'bg-[#262626] text-[#EAF856] shadow-xs font-semibold'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60 active:bg-slate-800/90 active:scale-[0.98]'
            }`}
          >
            Lead Detail
          </button>
          <button
            id="quick-grid-view-btn"
            onClick={() => setActiveView('sales-leads')}
            style={{ WebkitTapHighlightColor: 'transparent' }}
            className={`flex-1 py-1 px-2 rounded-lg text-center transition-colors duration-150 cursor-pointer font-medium focus:outline-none focus:ring-0 focus-visible:outline-none select-none ${
              activeView === 'sales-leads'
                ? 'bg-[#262626] text-[#EAF856] shadow-xs font-semibold'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60 active:bg-slate-800/90 active:scale-[0.98]'
            }`}
          >
            Leads Grid
          </button>
        </div>

        {/* Navigation list */}
        <nav className="space-y-1">
          <p className="px-2 pt-1 text-[10px] uppercase tracking-wider font-semibold text-stone-300 select-none">
            Operations Portal
          </p>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              activeView === item.view ||
              (item.view === 'sales-leads' && activeView === 'lead-detail');

            return (
              <button
                key={item.label}
                id={`sidebar-nav-${item.view}`}
                onClick={() => setActiveView(item.view)}
                style={{ WebkitTapHighlightColor: 'transparent' }}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs transition-colors duration-150 cursor-pointer focus:outline-none focus:ring-0 focus-visible:outline-none select-none ${
                  isActive
                    ? 'bg-[#EAF856] text-black font-bold shadow-[0_0_12px_rgba(234,248,86,0.25)]'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60 active:bg-slate-800/90 active:scale-[0.98]'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-black' : 'text-slate-400 group-hover:text-slate-200'}`} />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full font-mono ${
                      isActive
                        ? 'bg-black/15 text-black font-semibold'
                        : 'bg-stone-800 text-stone-300'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Quick Action Box */}
      <div className="pt-2 border-t border-stone-800/80 space-y-2">
        <div className="bg-stone-900/90 rounded-2xl p-2.5 border border-stone-800 text-xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-semibold text-stone-300">Quick Actions</span>
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            <button
              id="sidebar-add-lead-btn"
              onClick={() => setIsAddLeadModalOpen(true)}
              style={{ WebkitTapHighlightColor: 'transparent' }}
              className="px-2 py-1.5 rounded-lg bg-[#EAF856] hover:bg-[#d9e745] active:scale-[0.98] text-black font-bold text-[11px] transition-colors duration-150 flex items-center justify-center gap-1 shadow-2xs focus:outline-none focus:ring-0 focus-visible:outline-none select-none cursor-pointer"
            >
              <Plus className="w-3 h-3" />
              <span>Lead</span>
            </button>
            <button
              id="sidebar-add-task-btn"
              onClick={() => setIsAddTaskModalOpen(true)}
              style={{ WebkitTapHighlightColor: 'transparent' }}
              className="px-2 py-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 active:bg-stone-800/90 active:scale-[0.98] text-stone-200 font-semibold text-[11px] transition-colors duration-150 flex items-center justify-center gap-1 focus:outline-none focus:ring-0 focus-visible:outline-none select-none cursor-pointer"
            >
              <Plus className="w-3 h-3" />
              <span>Task</span>
            </button>
          </div>
        </div>

        <div className="px-2 text-[10px] text-stone-300 flex justify-between items-center">
          <span>IMBD AGENCY LTD</span>
          <span className="font-mono">v4.2.0</span>
        </div>
      </div>
    </aside>
  );
};
