import React from 'react';
import { useApp } from '../../context/AppContext';
import { Play, Pause, AlertTriangle, ShieldCheck } from 'lucide-react';

export const TopAlertBanner: React.FC = () => {
  const { monitoringActive, monitoringSeconds, toggleMonitoring } = useApp();

  const formatTimer = (totalSecs: number) => {
    const hrs = Math.floor(totalSecs / 3600);
    const mins = Math.floor((totalSecs % 3600) / 60);
    const secs = totalSecs % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <aside aria-label="System status alert" className="bg-amber-50/95 text-amber-900 border-b border-amber-200/80 text-xs px-4 sm:px-6 py-1.5 flex flex-wrap items-center justify-between font-medium shrink-0 shadow-2xs z-30 transition-colors">
      <div className="flex items-center gap-2.5">
        <AlertTriangle className="w-3.5 h-3.5 text-amber-700 shrink-0 animate-pulse" />
        <span>
          Please Start the Monitoring System to ensure productivity efficiently and maintain our workflow standards.
        </span>
        <button
          id="toggle-monitoring-btn"
          onClick={toggleMonitoring}
          className={`ml-2 px-2.5 py-0.5 rounded-full font-semibold text-[11px] transition-all flex items-center gap-1.5 shadow-2xs ${
            monitoringActive
              ? 'bg-emerald-600 text-white hover:bg-emerald-700'
              : 'bg-amber-800 text-amber-50 hover:bg-amber-900'
          }`}
        >
          {monitoringActive ? (
            <>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-300 animate-ping inline-block" />
              <Pause className="w-2.5 h-2.5" />
              <span>Active: {formatTimer(monitoringSeconds)}</span>
            </>
          ) : (
            <>
              <Play className="w-2.5 h-2.5" />
              <span>Start Monitoring</span>
            </>
          )}
        </button>
      </div>

      <div className="flex items-center gap-3 text-[11px] font-mono mt-1 sm:mt-0 text-amber-900/80">
        <span className="flex items-center gap-1">
          <ShieldCheck className="w-3 h-3 text-emerald-600" />
          <span>PORTAL VERIFIED</span>
        </span>
        <span className="bg-amber-200/70 text-amber-900 font-bold px-2 py-0.5 rounded-sm">
          SYSTEM V4.2 ACTIVE
        </span>
      </div>
    </aside>
  );
};
