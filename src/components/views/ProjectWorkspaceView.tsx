import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Briefcase, 
  CheckCircle2, 
  Clock, 
  Calendar, 
  Users, 
  FileText, 
  PieChart, 
  BarChart2, 
  Plus, 
  Video, 
  Image as ImageIcon, 
  Share2, 
  ExternalLink,
  Layers,
  ArrowRight,
  TrendingUp,
  FolderOpen,
  DollarSign
} from 'lucide-react';
import { TaskStatus, TaskItem } from '../../types';

export const ProjectWorkspaceView: React.FC = () => {
  const { 
    project, 
    tasks, 
    updateTaskStatus, 
    setIsAddTaskModalOpen, 
    showToast 
  } = useApp();

  const [activeTab, setActiveTab] = useState<string>('Overview');

  const tabs = [
    'Overview',
    'Media Buy Scope',
    'Task Board',
    'Members (19)',
    'Kickoff Tasks',
    'R&D Schedule',
    'Files Vault',
    'Invoices',
    'Gantt Chart'
  ];

  const kanbanColumns: TaskStatus[] = ['Incomplete', 'To Do', 'Doing', 'In Review', 'Completed'];

  // Stats for Overview
  const totalTasks = tasks.length;
  const completedCount = tasks.filter((t) => t.status === 'Completed').length;
  const doingCount = tasks.filter((t) => t.status === 'Doing').length;
  const todoCount = tasks.filter((t) => t.status === 'To Do').length;
  const incompleteCount = tasks.filter((t) => t.status === 'Incomplete').length;
  const reviewCount = tasks.filter((t) => t.status === 'In Review').length;

  return (
    <div className="space-y-6 pb-16">
      {/* Workspace Header */}
      <div className="bg-white border border-[#E6E1D6] rounded-[28px] p-6 shadow-xs relative overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-stone-900 text-[#EAF856] text-[11px] font-mono font-bold px-3 py-1 rounded-full">
                {project.code}
              </span>
              <span className="bg-emerald-100 text-emerald-800 text-xs font-semibold px-3 py-1 rounded-full border border-emerald-300 flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                {project.status}
              </span>
              <span className="text-stone-400 text-xs">• Retainer: {project.monthlyFee}</span>
            </div>
            <h1 className="font-serif-title text-2xl sm:text-3xl text-stone-900 font-semibold tracking-tight">
              {project.title}
            </h1>
            <p className="text-stone-500 text-xs mt-1 flex items-center gap-2">
              <span>Primary Client Stakeholder:</span>
              <strong className="text-stone-800 font-semibold">{project.client}</strong>
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsAddTaskModalOpen(true)}
              className="px-4 py-2 rounded-full bg-[#EAF856] hover:bg-[#d9e744] text-black font-bold text-xs shadow-xs transition-transform hover:scale-102 flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-4 h-4 text-black stroke-[3]" />
              <span>+ Add Task</span>
            </button>
            <button
              onClick={() => showToast('Retainer link copied to clipboard', 'info')}
              className="p-2 rounded-full border border-stone-200 hover:bg-stone-50 text-stone-600 transition-colors"
              title="Share Workspace"
            >
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Horizontal Segmented Tabs Strip */}
        <div className="mt-6 pt-4 border-t border-stone-100 flex items-center gap-1.5 overflow-x-auto pb-1">
          {tabs.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#222222] text-[#EAF856] shadow-xs'
                    : 'text-stone-500 hover:text-stone-800 hover:bg-stone-100'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>
      </div>

      {/* =========================================================================
          TAB 1: OVERVIEW
          ========================================================================= */}
      {activeTab === 'Overview' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Task Status Donut / Distribution Card */}
          <div className="bg-white border border-[#E6E1D6] rounded-[28px] p-6 shadow-xs">
            <div className="flex items-center justify-between pb-3 border-b border-stone-100">
              <h2 className="font-semibold text-stone-900 text-sm flex items-center gap-2">
                <PieChart className="w-4 h-4 text-stone-600" />
                <span>Task Distribution</span>
              </h2>
              <span className="text-stone-400 text-xs font-mono">{totalTasks} Total</span>
            </div>

            <div className="pt-4 flex flex-col items-center">
              {/* Visual Mini Progress Rings / Bars */}
              <div className="relative w-32 h-32 flex items-center justify-center my-2">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                  <path
                    className="text-stone-100"
                    strokeWidth="3.5"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  <path
                    className="text-emerald-500"
                    strokeDasharray={`${(completedCount / Math.max(1, totalTasks)) * 100}, 100`}
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                </svg>
                <div className="absolute flex flex-col items-center">
                  <span className="text-xl font-bold text-stone-900">
                    {Math.round((completedCount / Math.max(1, totalTasks)) * 100)}%
                  </span>
                  <span className="text-[10px] text-stone-400">Done</span>
                </div>
              </div>

              {/* Status breakdown tags */}
              <div className="w-full space-y-2 pt-4 border-t border-stone-100 text-xs">
                <div className="flex justify-between items-center text-stone-600">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    <span>Completed</span>
                  </span>
                  <span className="font-semibold text-stone-900">{completedCount}</span>
                </div>
                <div className="flex justify-between items-center text-stone-600">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-amber-500" />
                    <span>Doing / Active</span>
                  </span>
                  <span className="font-semibold text-stone-900">{doingCount}</span>
                </div>
                <div className="flex justify-between items-center text-stone-600">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-blue-500" />
                    <span>To Do</span>
                  </span>
                  <span className="font-semibold text-stone-900">{todoCount}</span>
                </div>
                <div className="flex justify-between items-center text-stone-600">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-stone-400" />
                    <span>Incomplete / Backlog</span>
                  </span>
                  <span className="font-semibold text-stone-900">{incompleteCount}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Production Budget Gauge */}
          <div className="bg-white border border-[#E6E1D6] rounded-[28px] p-6 shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-stone-100">
                <h2 className="font-semibold text-stone-900 text-sm flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-stone-600" />
                  <span>Retainer Production Budget</span>
                </h2>
                <span className="text-xs bg-stone-100 px-2.5 py-0.5 rounded-full font-mono text-stone-600">
                  MONTHLY
                </span>
              </div>

              <div className="pt-5 space-y-4">
                <div>
                  <span className="text-xs text-stone-400">Total Retainer Scope</span>
                  <p className="text-3xl font-bold text-stone-900 tracking-tight">
                    {project.totalScope}
                  </p>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-medium">
                    <span className="text-stone-600">Spent Production: 48,000 BDT</span>
                    <span className="text-stone-900 font-bold">48%</span>
                  </div>
                  <div className="h-3 bg-stone-100 rounded-full overflow-hidden p-0.5 border border-stone-200">
                    <div className="h-full bg-stone-900 rounded-full w-[48%]" />
                  </div>
                </div>

                <div className="bg-stone-50 p-3 rounded-2xl border border-stone-100 text-xs text-stone-600 space-y-1">
                  <div className="flex justify-between">
                    <span>Remaining Scope:</span>
                    <span className="font-semibold text-stone-900">52,000 BDT</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Target Delivery Date:</span>
                    <span className="font-semibold text-stone-900">End of Month</span>
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={() => setActiveTab('Invoices')}
              className="mt-4 w-full py-2 bg-stone-100 hover:bg-stone-200 rounded-full text-xs font-semibold text-stone-800 transition-colors"
            >
              View Billing Details
            </button>
          </div>

          {/* Delivery Schedule Card */}
          <div className="bg-white border border-[#E6E1D6] rounded-[28px] p-6 shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-stone-100">
                <h2 className="font-semibold text-stone-900 text-sm flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-stone-600" />
                  <span>Deliverables Schedule</span>
                </h2>
                <span className="text-xs bg-amber-100 text-amber-900 px-2.5 py-0.5 rounded-full font-medium">
                  SLA Active
                </span>
              </div>

              <div className="pt-4 space-y-3 text-xs">
                <div className="p-3 bg-stone-50 rounded-2xl border border-stone-100">
                  <span className="text-stone-400 block text-[11px] mb-0.5">R&D Execution Date</span>
                  <span className="font-semibold text-stone-900 text-sm">{project.rdDate}</span>
                  <p className="text-[11px] text-stone-500 mt-1">
                    Audits, competitor retargeting blueprint, and creative strategy decks.
                  </p>
                </div>

                <div className="p-3 bg-stone-50 rounded-2xl border border-stone-100">
                  <span className="text-stone-400 block text-[11px] mb-0.5">Monthly Performance Report</span>
                  <span className="font-semibold text-stone-900 text-sm">{project.monthlyReportDate}</span>
                  <p className="text-[11px] text-stone-500 mt-1">
                    Delivered with live Meta Ad pixel ROAS metrics and VSMM growth figures.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-3 text-[11px] text-stone-400 text-center">
              Coordinated by Syed Hasib Zaman & Account Team
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          TAB 2: MEDIA BUY SCOPE
          ========================================================================= */}
      {activeTab === 'Media Buy Scope' && (
        <div className="space-y-6">
          {/* Content Quotas 3 Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white border border-[#E6E1D6] rounded-[28px] p-6 shadow-xs">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-2xl bg-amber-500/10 text-amber-700 flex items-center justify-center">
                  <Video className="w-5 h-5" />
                </div>
                <span className="text-xs font-mono text-stone-400">9/14 DELIVERED</span>
              </div>
              <div className="mt-4">
                <h2 className="text-2xl font-bold text-stone-900">
                  {project.mediaBuyQuota.reels} Posts
                </h2>
                <p className="text-xs text-stone-500 font-medium">Reels / Vertical Video Cut</p>
                <div className="mt-3 h-2 bg-stone-100 rounded-full overflow-hidden">
                  <div className="h-full bg-amber-500 rounded-full w-[64%]" />
                </div>
              </div>
            </div>

            <div className="bg-white border border-[#E6E1D6] rounded-[28px] p-6 shadow-xs">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-2xl bg-blue-500/10 text-blue-700 flex items-center justify-center">
                  <ImageIcon className="w-5 h-5" />
                </div>
                <span className="text-xs font-mono text-stone-400">2/2 COMPLETED</span>
              </div>
              <div className="mt-4">
                <h2 className="text-2xl font-bold text-stone-900">
                  {project.mediaBuyQuota.posters} Posts
                </h2>
                <p className="text-xs text-stone-500 font-medium">Posters & Graphics Artworks</p>
                <div className="mt-3 h-2 bg-stone-100 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 rounded-full w-[100%]" />
                </div>
              </div>
            </div>

            <div className="bg-white border border-[#E6E1D6] rounded-[28px] p-6 shadow-xs">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-2xl bg-purple-500/10 text-purple-700 flex items-center justify-center">
                  <Layers className="w-5 h-5" />
                </div>
                <span className="text-xs font-mono text-stone-400">IN PRODUCTION</span>
              </div>
              <div className="mt-4">
                <h2 className="text-2xl font-bold text-stone-900">
                  {project.mediaBuyQuota.explainer} Video
                </h2>
                <p className="text-xs text-stone-500 font-medium">High-Value Explainer / TVC Cut</p>
                <div className="mt-3 h-2 bg-stone-100 rounded-full overflow-hidden">
                  <div className="h-full bg-purple-500 rounded-full w-[50%]" />
                </div>
              </div>
            </div>
          </div>

          {/* Platforms Grid */}
          <div className="bg-white border border-[#E6E1D6] rounded-[28px] p-6 shadow-xs">
            <h2 className="font-semibold text-stone-900 text-sm pb-4 border-b border-stone-100">
              Connected Channels & Retainer Delivery Matrix
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
              {project.platforms.map((p) => (
                <div key={p.name} className="p-4 bg-stone-50 rounded-2xl border border-stone-100 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-stone-900 text-sm">{p.name}</span>
                    <span className="text-[11px] bg-[#EAF856] text-black font-bold px-2 py-0.5 rounded-full">
                      ACTIVE
                    </span>
                  </div>
                  <div className="text-xs text-stone-500 flex justify-between">
                    <span>Target Quota:</span>
                    <span className="font-semibold text-stone-800">{p.quota}</span>
                  </div>
                  <div className="text-xs text-stone-500 flex justify-between">
                    <span>Delivered to date:</span>
                    <span className="font-semibold text-emerald-700">{p.delivered}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          TAB 3: TASK BOARD (5-COLUMN KANBAN VIEW)
          ========================================================================= */}
      {activeTab === 'Task Board' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-xs text-stone-500">
              Drag or click destination button on cards to shift across operational statuses.
            </p>
            <button
              onClick={() => setIsAddTaskModalOpen(true)}
              className="px-3.5 py-1.5 bg-[#EAF856] text-black font-bold rounded-full text-xs hover:bg-[#d9e744] flex items-center gap-1 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Task</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-3 overflow-x-auto pb-4">
            {kanbanColumns.map((col) => {
              const colTasks = tasks.filter((t) => t.status === col);
              return (
                <div
                  key={col}
                  className="bg-stone-100/70 border border-stone-200/80 rounded-2xl p-3 min-w-[220px] flex flex-col justify-between"
                >
                  <div>
                    {/* Column Header */}
                    <div className="flex items-center justify-between pb-2 mb-3 border-b border-stone-200 text-xs font-semibold text-stone-800">
                      <span>{col}</span>
                      <span className="w-5 h-5 rounded-full bg-stone-200 text-stone-700 flex items-center justify-center text-[10px] font-mono">
                        {colTasks.length}
                      </span>
                    </div>

                    {/* Task Cards */}
                    <div className="space-y-2.5">
                      {colTasks.map((task) => (
                        <div
                          key={task.id}
                          className="bg-white border border-[#E6E1D6] rounded-xl p-3 shadow-xs hover:shadow-md transition-shadow text-xs space-y-2"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-stone-100 text-stone-700">
                              {task.type}
                            </span>
                            <span
                              className={`text-[10px] font-bold ${
                                task.priority === 'Urgent'
                                  ? 'text-red-600'
                                  : task.priority === 'High'
                                  ? 'text-amber-600'
                                  : 'text-stone-500'
                              }`}
                            >
                              {task.priority}
                            </span>
                          </div>

                          <p className="font-semibold text-stone-900 line-clamp-2 leading-snug">
                            {task.title}
                          </p>

                          <div className="flex items-center justify-between pt-2 border-t border-stone-100 text-[11px]">
                            <div className="flex items-center gap-1.5" title={task.assignee.name}>
                              <img
                                src={task.assignee.avatar}
                                alt={task.assignee.name}
                                className="w-5 h-5 rounded-full object-cover"
                              />
                              <span className="text-stone-600 truncate max-w-[80px]">
                                {task.assignee.name.split(' ')[0]}
                              </span>
                            </div>

                            <span className="text-stone-400 font-mono text-[10px]">
                              {task.dueDate}
                            </span>
                          </div>

                          {/* Move Task Controls */}
                          <div className="pt-2 flex items-center justify-between border-t border-dashed border-stone-200">
                            <span className="text-[10px] text-stone-400">Move:</span>
                            <select
                              value={task.status}
                              onChange={(e) => updateTaskStatus(task.id, e.target.value as TaskStatus)}
                              className="text-[10px] font-semibold bg-stone-50 border border-stone-200 rounded px-1.5 py-0.5 cursor-pointer"
                            >
                              {kanbanColumns.map((c) => (
                                <option key={c} value={c}>{c}</option>
                              ))}
                            </select>
                          </div>
                        </div>
                      ))}
                      {colTasks.length === 0 && (
                        <div className="p-4 text-center text-stone-400 text-xs border border-dashed border-stone-200 rounded-xl">
                          No tasks
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Fallback for other tabs */}
      {!['Overview', 'Media Buy Scope', 'Task Board'].includes(activeTab) && (
        <div className="bg-white border border-[#E6E1D6] rounded-[28px] p-8 text-center shadow-xs">
          <FolderOpen className="w-8 h-8 text-stone-400 mx-auto mb-2" />
          <h2 className="text-base font-semibold text-stone-800">
            {activeTab} Archive Loaded
          </h2>
          <p className="text-xs text-stone-500 mt-1 max-w-md mx-auto">
            Operational documents, live cloud files, and synced agency artifacts are locked and synchronized with Project #746.
          </p>
          <button
            onClick={() => setActiveTab('Overview')}
            className="mt-4 px-4 py-2 rounded-full bg-stone-900 text-white text-xs font-semibold hover:bg-stone-800"
          >
            Return to Overview
          </button>
        </div>
      )}
    </div>
  );
};
