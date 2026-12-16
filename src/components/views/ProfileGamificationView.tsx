import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Coins, 
  TrendingUp, 
  TrendingDown, 
  Award, 
  ShieldAlert, 
  CheckCircle2, 
  Clock, 
  Calendar, 
  Plus, 
  Play, 
  Pause,
  Gift,
  ArrowDownRight,
  ArrowUpRight,
  UserCheck
} from 'lucide-react';

export const ProfileGamificationView: React.FC = () => {
  const { 
    points, 
    transactions, 
    addPointTransaction, 
    monitoringActive, 
    monitoringSeconds, 
    toggleMonitoring,
    showToast 
  } = useApp();

  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [customReason, setCustomReason] = useState<string>('');
  const [customPoints, setCustomPoints] = useState<number>(100);

  const formatTimer = (totalSecs: number) => {
    const hrs = Math.floor(totalSecs / 3600);
    const mins = Math.floor((totalSecs % 3600) / 60);
    const secs = totalSecs % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleQuickAdd = (pts: number, reason: string, category: 'Task' | 'Attendance' | 'Deadline' | 'Monitoring' | 'Bonus') => {
    addPointTransaction({
      points: pts,
      reason,
      category
    });
    showToast(`Logged transaction: ${pts > 0 ? '+' : ''}${pts} Points (${reason})`, pts > 0 ? 'success' : 'warning');
  };

  const filteredTransactions = transactions.filter((t) =>
    selectedCategory === 'All' ? true : t.category === selectedCategory
  );

  return (
    <div className="space-y-6 pb-16">
      {/* Employee Profile Header & Scorecard */}
      <div className="bg-white border border-[#E6E1D6] rounded-[28px] p-6 shadow-xs relative overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-stone-100">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-amber-500 to-yellow-300 text-stone-950 font-bold text-xl flex items-center justify-center ring-4 ring-stone-100 shadow-md">
                SH
              </div>
              <span className="absolute bottom-0 right-0 w-4 h-4 rounded-full bg-emerald-500 ring-2 ring-white" />
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-serif-title text-2xl sm:text-3xl text-stone-900 font-semibold tracking-tight">
                  Syed Hasib Zaman
                </h1>
                <span className="bg-amber-100 text-amber-900 text-xs font-bold px-3 py-0.5 rounded-full">
                  Team Lead
                </span>
              </div>
              <p className="text-stone-500 text-xs mt-0.5">
                Digital Marketing & Agency Operations • Joined Jan 2023
              </p>
            </div>
          </div>

          {/* Monitoring System Controller */}
          <div className="flex items-center gap-3">
            <div className="bg-stone-50 border border-stone-200 rounded-2xl px-4 py-2 flex items-center gap-3 text-xs">
              <div>
                <span className="text-stone-400 block text-[10px]">Monitoring Timer</span>
                <span className="font-mono font-bold text-stone-800 text-sm">
                  {formatTimer(monitoringSeconds)}
                </span>
              </div>

              <button
                onClick={toggleMonitoring}
                className={`px-3 py-1.5 rounded-full font-bold text-xs transition-colors flex items-center gap-1.5 cursor-pointer ${
                  monitoringActive
                    ? 'bg-amber-600 hover:bg-amber-700 text-white'
                    : 'bg-[#EAF856] hover:bg-[#d8e645] text-black shadow-xs'
                }`}
              >
                {monitoringActive ? (
                  <>
                    <Pause className="w-3.5 h-3.5" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" />
                    <span>Start Session</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Scorecard 3-Column Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
          {/* Plus Points */}
          <div className="p-4 bg-emerald-50/70 border border-emerald-200/80 rounded-2xl">
            <div className="flex items-center justify-between text-xs text-emerald-800 font-semibold mb-1">
              <span>Total Plus Points</span>
              <TrendingUp className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="text-3xl font-bold text-emerald-700 font-mono tracking-tight">
              +{points.plus.toLocaleString()}
            </div>
            <p className="text-[11px] text-emerald-800/80 mt-1">
              Earned via on-time tasks & client retention
            </p>
          </div>

          {/* Minus Points */}
          <div className="p-4 bg-red-50/70 border border-red-200/80 rounded-2xl">
            <div className="flex items-center justify-between text-xs text-red-800 font-semibold mb-1">
              <span>Total Minus Points</span>
              <TrendingDown className="w-4 h-4 text-red-600" />
            </div>
            <div className="text-3xl font-bold text-red-700 font-mono tracking-tight">
              -{points.minus.toLocaleString()}
            </div>
            <p className="text-[11px] text-red-800/80 mt-1">
              Deducted for late check-in & missed milestones
            </p>
          </div>

          {/* DigiCoin Wallet Balance */}
          <div className="p-4 bg-amber-50/70 border border-amber-300/80 rounded-2xl">
            <div className="flex items-center justify-between text-xs text-amber-900 font-semibold mb-1">
              <span>DigiCoin Wallet Balance</span>
              <Coins className="w-4 h-4 text-amber-600" />
            </div>
            <div className="text-3xl font-bold text-amber-900 font-mono tracking-tight">
              {points.digicoin.toLocaleString()} DGC
            </div>
            <p className="text-[11px] text-amber-900/80 mt-1 font-medium">
              Points convert to monthly payroll bonus.
            </p>
          </div>
        </div>
      </div>

      {/* Quick Logging Presets */}
      <div className="bg-white border border-[#E6E1D6] rounded-[28px] p-5 shadow-xs">
        <h2 className="text-xs font-semibold text-stone-400 uppercase tracking-wider mb-3">
          Quick Productivity Ledger Presets
        </h2>
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <button
            onClick={() => handleQuickAdd(100, 'Daily task quota completed', 'Task')}
            className="px-3.5 py-1.5 rounded-full bg-stone-100 hover:bg-emerald-50 hover:text-emerald-800 hover:border-emerald-300 border border-stone-200 text-stone-700 font-medium transition-colors cursor-pointer"
          >
            +100 Task Quota Done
          </button>
          <button
            onClick={() => handleQuickAdd(500, 'Overtime logged on monitoring system', 'Monitoring')}
            className="px-3.5 py-1.5 rounded-full bg-stone-100 hover:bg-emerald-50 hover:text-emerald-800 hover:border-emerald-300 border border-stone-200 text-stone-700 font-medium transition-colors cursor-pointer"
          >
            +500 Overtime Shift Logged
          </button>
          <button
            onClick={() => handleQuickAdd(-100, 'Late desk entry', 'Attendance')}
            className="px-3.5 py-1.5 rounded-full bg-stone-100 hover:bg-red-50 hover:text-red-800 hover:border-red-300 border border-stone-200 text-stone-700 font-medium transition-colors cursor-pointer"
          >
            -100 Late Desk Entry
          </button>
          <button
            onClick={() => handleQuickAdd(-500, 'Missed deadline for Kickoff Task', 'Deadline')}
            className="px-3.5 py-1.5 rounded-full bg-stone-100 hover:bg-red-50 hover:text-red-800 hover:border-red-300 border border-stone-200 text-stone-700 font-medium transition-colors cursor-pointer"
          >
            -500 Missed SLA Deadline
          </button>
        </div>
      </div>

      {/* Transaction Ledger Table */}
      <div className="bg-white border border-[#E6E1D6] rounded-[28px] p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between pb-4 border-b border-stone-100 gap-3">
          <div>
            <h2 className="font-semibold text-stone-900 text-sm">
              Point Ledger & Audit History
            </h2>
            <p className="text-stone-500 text-xs">
              Automated score events recorded by the Agency Core OS telemetry engine.
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex items-center gap-1.5 bg-stone-50 border border-stone-200 px-3 py-1 rounded-full text-xs">
            <span className="text-stone-500">Filter:</span>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="bg-transparent border-none font-semibold text-stone-800 outline-none cursor-pointer"
            >
              <option value="All">All Categories</option>
              <option value="Task">Task</option>
              <option value="Attendance">Attendance</option>
              <option value="Deadline">Deadline</option>
              <option value="Monitoring">Monitoring</option>
              <option value="Bonus">Bonus</option>
            </select>
          </div>
        </div>

        <div className="divide-y divide-stone-100 pt-2 text-xs">
          {filteredTransactions.map((item) => {
            const isPositive = item.points > 0;
            return (
              <div
                key={item.id}
                className="py-3 flex items-center justify-between hover:bg-stone-50/80 px-2 rounded-xl transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
                      isPositive
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-red-100 text-red-700'
                    }`}
                  >
                    {isPositive ? (
                      <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                    ) : (
                      <ArrowDownRight className="w-4 h-4 stroke-[2.5]" />
                    )}
                  </div>
                  <div>
                    <p className="font-semibold text-stone-800 text-sm">{item.reason}</p>
                    <span className="text-[10px] uppercase font-bold text-stone-400 font-mono">
                      Category: {item.category}
                    </span>
                  </div>
                </div>

                <div className="text-right">
                  <span
                    className={`font-mono font-bold text-sm ${
                      isPositive ? 'text-emerald-700' : 'text-red-600'
                    }`}
                  >
                    {isPositive ? `+${item.points}` : item.points} Points
                  </span>
                  <span className="block text-[10px] text-stone-400">{item.timestamp}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
