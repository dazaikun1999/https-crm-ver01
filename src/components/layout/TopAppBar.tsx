import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Sparkles, 
  Search, 
  Bell, 
  Settings, 
  Menu, 
  X,
  Clock, 
  ChevronDown,
  Layers,
  CheckCircle2
} from 'lucide-react';
import { ActiveView } from '../../types';

export const TopAppBar: React.FC = () => {
  const { 
    activeView, 
    setActiveView, 
    sidebarCollapsed, 
    setSidebarCollapsed,
    leads,
    setSelectedLeadId,
    showToast
  } = useApp();

  const [currentTime, setCurrentTime] = useState<string>('');
  const [showSearchModal, setShowSearchModal] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [notificationsOpen, setNotificationsOpen] = useState<boolean>(false);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      // Format: "09:30 PM | 8/22/2026"
      const hours = now.getHours();
      const minutes = now.getMinutes().toString().padStart(2, '0');
      const ampm = hours >= 12 ? 'PM' : 'AM';
      const formattedHours = (hours % 12 || 12).toString().padStart(2, '0');
      const month = now.getMonth() + 1;
      const day = now.getDate();
      const year = now.getFullYear();

      setCurrentTime(`${formattedHours}:${minutes} ${ampm} | ${month}/${day}/${year}`);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const navLinks: Array<{ label: string; view: ActiveView; hasDropdown?: boolean }> = [
    { label: 'Home', view: 'squad-analytics' },
    { label: 'Opportunities', view: 'sales-leads' },
    { label: 'Leads', view: 'lead-detail', hasDropdown: true },
    { label: 'Projects', view: 'retainer-workspace' },
    { label: 'Tasks', view: 'retainer-workspace' },
    { label: 'Heatmap', view: 'creative-heatmap' },
    { label: 'Media Buy', view: 'media-buy' },
    { label: 'Analytics', view: 'squad-analytics' },
  ];

  const searchResults = leads.filter(
    (l) =>
      l.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      <header className="bg-[#1E1E1E] text-stone-300 h-14 px-3 sm:px-6 flex items-center justify-between shrink-0 border-b border-stone-800 z-20 select-none">
        {/* Left cluster */}
        <div className="flex items-center gap-3 lg:gap-6">
          <button
            id="sidebar-toggle-btn"
            onClick={() => setSidebarCollapsed((prev) => !prev)}
            aria-label="Toggle Navigation Sidebar"
            className="p-1.5 rounded-lg text-stone-400 hover:text-white hover:bg-stone-800 transition-colors"
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Brand Emblem */}
          <div 
            onClick={() => setActiveView('lead-detail')}
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-amber-400 via-yellow-300 to-amber-200 flex items-center justify-center shadow-[0_0_12px_rgba(234,248,86,0.35)] group-hover:scale-105 transition-transform">
              <Sparkles className="w-4 h-4 text-stone-950 fill-stone-950" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-white tracking-tight text-sm flex items-center gap-1.5">
                IMBD <span className="font-light text-stone-400">Agency OS</span>
              </span>
            </div>
          </div>

          {/* Top Navigation Links */}
          <nav className="hidden xl:flex items-center gap-1 pl-3 border-l border-stone-800">
            {navLinks.map((item) => {
              const isActive =
                (item.view === 'lead-detail' && (activeView === 'lead-detail' || activeView === 'sales-leads')) ||
                (item.view === activeView && item.view !== 'lead-detail');

              return (
                <button
                  key={item.label}
                  id={`nav-${item.label.toLowerCase()}`}
                  onClick={() => setActiveView(item.view)}
                  className={`relative text-xs px-3 py-1.5 rounded-full transition-all flex items-center gap-1 cursor-pointer font-medium ${
                    isActive
                      ? 'bg-[#EAF856] text-black font-bold shadow-[0_0_10px_rgba(234,248,86,0.3)]'
                      : 'text-stone-300 hover:text-white hover:bg-stone-800/60'
                  }`}
                >
                  <span>{item.label}</span>
                  {item.hasDropdown && (
                    <ChevronDown className={`w-3 h-3 ${isActive ? 'text-black' : 'text-stone-400'}`} />
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Right Cluster */}
        <div className="flex items-center gap-2 sm:gap-4">
          {/* Live digital clock */}
          <div className="hidden md:flex items-center gap-1.5 text-stone-400 font-mono text-xs bg-stone-900/80 px-2.5 py-1 rounded-full border border-stone-800">
            <Clock className="w-3.5 h-3.5 text-[#EAF856]" />
            <span className="text-stone-200">{currentTime || '09:30 PM | 8/22/2026'}</span>
          </div>

          {/* Quick Search Button */}
          <button
            id="quick-search-trigger"
            onClick={() => setShowSearchModal(true)}
            aria-label="Search leads and records"
            className="p-1.5 sm:px-2.5 sm:py-1 rounded-full text-stone-400 hover:text-white hover:bg-stone-800 transition-colors flex items-center gap-1.5 text-xs"
          >
            <Search className="w-4 h-4" />
            <span className="hidden lg:inline text-stone-400 text-xs">Search (⌘K)</span>
          </button>

          {/* Notification Bell */}
          <div className="relative">
            <button
              id="notifications-bell"
              onClick={() => setNotificationsOpen(!notificationsOpen)}
              aria-label="View notifications"
              className="p-1.5 rounded-full text-stone-400 hover:text-white hover:bg-stone-800 relative transition-colors"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[#EAF856]" />
            </button>

            {notificationsOpen && (
              <div className="absolute right-0 mt-2 w-72 bg-[#222222] border border-stone-700 text-stone-200 rounded-2xl p-3 shadow-xl z-50 animate-in fade-in zoom-in-95">
                <div className="flex items-center justify-between pb-2 border-b border-stone-800 text-xs font-semibold">
                  <span>Notifications (3 unread)</span>
                  <button 
                    onClick={() => {
                      setNotificationsOpen(false);
                      showToast('All notifications marked as read', 'info');
                    }}
                    className="text-[11px] text-[#EAF856] hover:underline"
                  >
                    Mark read
                  </button>
                </div>
                <div className="space-y-2 pt-2 text-xs">
                  <div className="p-2 rounded-xl bg-stone-800/50 hover:bg-stone-800 flex items-start gap-2 cursor-pointer">
                    <CheckCircle2 className="w-4 h-4 text-[#EAF856] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-stone-100">Duplicate Alert: Bertha B.</p>
                      <p className="text-[10px] text-stone-400">2 potential duplicate leads detected</p>
                    </div>
                  </div>
                  <div className="p-2 rounded-xl bg-stone-800/50 hover:bg-stone-800 flex items-start gap-2 cursor-pointer">
                    <Layers className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-stone-100">Project #746 R&D Date</p>
                      <p className="text-[10px] text-stone-400">Monthly deliverables schedule locked</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Settings icon */}
          <button
            id="settings-btn"
            onClick={() => setActiveView('profile-gamification')}
            aria-label="Settings & Profile"
            className="p-1.5 rounded-full text-stone-400 hover:text-white hover:bg-stone-800 transition-colors"
          >
            <Settings className="w-4 h-4" />
          </button>

          {/* User Profile Pill */}
          <div
            id="user-profile-pill"
            onClick={() => setActiveView('profile-gamification')}
            className="flex items-center gap-2 pl-2 pr-2.5 py-1 bg-stone-900 hover:bg-stone-800 border border-stone-800 rounded-full cursor-pointer transition-colors"
          >
            <div className="relative">
              <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-amber-500 to-yellow-300 text-stone-950 font-bold text-[10px] flex items-center justify-center">
                SH
              </div>
              <span className="absolute bottom-0 right-0 w-1.5 h-1.5 rounded-full bg-emerald-500 border border-stone-900" />
            </div>
            <div className="hidden sm:flex flex-col text-left">
              <span className="text-xs font-semibold text-stone-200 leading-tight">
                Syed Hasib Zaman
              </span>
              <span className="text-[10px] text-stone-400 leading-none">
                Team Lead (Digital Marketing)
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Quick Search Modal */}
      {showSearchModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-start justify-center pt-20 z-50 px-4">
          <div className="bg-[#1E1E1E] text-stone-200 w-full max-w-xl rounded-2xl border border-stone-700 shadow-2xl overflow-hidden animate-in fade-in">
            <div className="p-3 border-b border-stone-800 flex items-center gap-3">
              <Search className="w-5 h-5 text-stone-400" />
              <input
                type="text"
                autoFocus
                placeholder="Search leads by name, email, company, or agent..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent border-none outline-none w-full text-sm text-stone-100 placeholder-stone-500"
              />
              <button 
                onClick={() => setShowSearchModal(false)}
                className="p-1 rounded text-stone-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="max-h-80 overflow-y-auto p-2 divide-y divide-stone-800/50 text-xs">
              {searchResults.length === 0 ? (
                <div className="p-4 text-center text-stone-500">
                  No records match "{searchQuery}"
                </div>
              ) : (
                searchResults.map((lead) => (
                  <div
                    key={lead.id}
                    onClick={() => {
                      setSelectedLeadId(lead.id);
                      setActiveView('lead-detail');
                      setShowSearchModal(false);
                    }}
                    className="p-2.5 rounded-xl hover:bg-stone-800 flex items-center justify-between cursor-pointer transition-colors"
                  >
                    <div>
                      <p className="font-semibold text-stone-200">{lead.name}</p>
                      <p className="text-[11px] text-stone-400">{lead.title} • {lead.company}</p>
                    </div>
                    <span className="px-2 py-0.5 rounded-full text-[10px] bg-stone-800 text-[#EAF856] font-medium">
                      {lead.stage}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
