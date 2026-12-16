import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  Lead, 
  DuplicateLead, 
  StageName, 
  TaskItem, 
  TaskStatus, 
  RetainerProject, 
  PointTransaction, 
  ActiveView,
  MemberCapacity,
  LeadQuality,
  FunnelStatus
} from '../types';
import { 
  INITIAL_LEADS, 
  INITIAL_PROJECT, 
  INITIAL_TASKS, 
  INITIAL_POINTS_TRANSACTIONS 
} from '../data/initialData';

export interface ToastMessage {
  id: string;
  message: string;
  type: 'success' | 'info' | 'warning';
}

interface AppContextType {
  activeView: ActiveView;
  setActiveView: (view: ActiveView) => void;
  leads: Lead[];
  selectedLeadId: string;
  setSelectedLeadId: (id: string) => void;
  selectedLead: Lead;
  updateLead: (id: string, updates: Partial<Lead>) => void;
  updateLeadStage: (id: string, stage: StageName) => void;
  advanceLeadStage: (id: string) => void;
  toggleFavoriteLead: (id: string) => void;
  cloneLead: (id: string) => void;
  deleteLead: (id: string) => void;
  addLead: (newLead: Omit<Lead, 'id' | 'duplicates' | 'engagementHistory' | 'engagementCount' | 'communicationHours'>) => void;
  toggleDuplicateSelection: (leadId: string, dupId: string) => void;
  mergeDuplicates: (leadId: string) => void;
  deleteDuplicate: (leadId: string, dupId: string) => void;
  
  // Tasks
  tasks: TaskItem[];
  updateTaskStatus: (taskId: string, newStatus: TaskStatus) => void;
  addTask: (task: Omit<TaskItem, 'id'>) => void;
  deleteTask: (taskId: string) => void;
  
  // Project
  project: RetainerProject;
  updateProject: (updates: Partial<RetainerProject>) => void;

  // Monitoring & Gamification
  monitoringActive: boolean;
  monitoringSeconds: number;
  toggleMonitoring: () => void;
  points: {
    plus: number;
    minus: number;
    digicoin: number;
  };
  transactions: PointTransaction[];
  addPointTransaction: (tx: Omit<PointTransaction, 'id' | 'timestamp'>) => void;

  // UI state
  sidebarCollapsed: boolean;
  setSidebarCollapsed: (collapsed: boolean | ((prev: boolean) => boolean)) => void;
  toasts: ToastMessage[];
  showToast: (message: string, type?: 'success' | 'info' | 'warning') => void;
  removeToast: (id: string) => void;
  isAddLeadModalOpen: boolean;
  setIsAddLeadModalOpen: (open: boolean) => void;
  isAddTaskModalOpen: boolean;
  setIsAddTaskModalOpen: (open: boolean) => void;
  selectedHeatmapMember: MemberCapacity | null;
  setSelectedHeatmapMember: (member: MemberCapacity | null) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Navigation
  const [activeView, setActiveView] = useState<ActiveView>('lead-detail');
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(false);

  // Persistence: Leads
  const [leads, setLeads] = useState<Lead[]>(() => {
    try {
      const saved = localStorage.getItem('agency_os_leads_v2');
      return saved ? JSON.parse(saved) : INITIAL_LEADS;
    } catch {
      return INITIAL_LEADS;
    }
  });

  const [selectedLeadId, setSelectedLeadId] = useState<string>('lead-bertha');

  // Persistence: Project
  const [project, setProject] = useState<RetainerProject>(() => {
    try {
      const saved = localStorage.getItem('agency_os_project_v2');
      return saved ? JSON.parse(saved) : INITIAL_PROJECT;
    } catch {
      return INITIAL_PROJECT;
    }
  });

  // Persistence: Tasks
  const [tasks, setTasks] = useState<TaskItem[]>(() => {
    try {
      const saved = localStorage.getItem('agency_os_tasks_v2');
      return saved ? JSON.parse(saved) : INITIAL_TASKS;
    } catch {
      return INITIAL_TASKS;
    }
  });

  // Persistence: Points & Transactions
  const [transactions, setTransactions] = useState<PointTransaction[]>(() => {
    try {
      const saved = localStorage.getItem('agency_os_transactions_v2');
      return saved ? JSON.parse(saved) : INITIAL_POINTS_TRANSACTIONS;
    } catch {
      return INITIAL_POINTS_TRANSACTIONS;
    }
  });

  const [points, setPoints] = useState({
    plus: 61685,
    minus: 28340,
    digicoin: 6075
  });

  // Monitoring
  const [monitoringActive, setMonitoringActive] = useState<boolean>(false);
  const [monitoringSeconds, setMonitoringSeconds] = useState<number>(0);

  // Modals & Drawers
  const [isAddLeadModalOpen, setIsAddLeadModalOpen] = useState<boolean>(false);
  const [isAddTaskModalOpen, setIsAddTaskModalOpen] = useState<boolean>(false);
  const [selectedHeatmapMember, setSelectedHeatmapMember] = useState<MemberCapacity | null>(null);

  // Toasts
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Sync with LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem('agency_os_leads_v2', JSON.stringify(leads));
    } catch (e) {
      console.error('Failed saving leads to localStorage', e);
    }
  }, [leads]);

  useEffect(() => {
    try {
      localStorage.setItem('agency_os_project_v2', JSON.stringify(project));
    } catch (e) {
      console.error('Failed saving project to localStorage', e);
    }
  }, [project]);

  useEffect(() => {
    try {
      localStorage.setItem('agency_os_tasks_v2', JSON.stringify(tasks));
    } catch (e) {
      console.error('Failed saving tasks to localStorage', e);
    }
  }, [tasks]);

  useEffect(() => {
    try {
      localStorage.setItem('agency_os_transactions_v2', JSON.stringify(transactions));
    } catch (e) {
      console.error('Failed saving transactions to localStorage', e);
    }
  }, [transactions]);

  // Monitoring timer
  useEffect(() => {
    let timer: any = null;
    if (monitoringActive) {
      timer = setInterval(() => {
        setMonitoringSeconds((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [monitoringActive]);

  const showToast = (message: string, type: 'success' | 'info' | 'warning' = 'success') => {
    const id = Date.now().toString();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3600);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const selectedLead = leads.find((l) => l.id === selectedLeadId) || leads[0];

  const updateLead = (id: string, updates: Partial<Lead>) => {
    setLeads((prev) =>
      prev.map((l) => (l.id === id ? { ...l, ...updates } : l))
    );
    showToast('Lead details updated successfully', 'info');
  };

  const stages: StageName[] = ['Contacted', 'Nurturing', 'Unqualified', 'Converted'];

  const updateLeadStage = (id: string, stage: StageName) => {
    const stageIndex = stages.indexOf(stage);
    setLeads((prev) =>
      prev.map((l) => {
        if (l.id === id) {
          return {
            ...l,
            stage,
            stageIndex: stageIndex !== -1 ? stageIndex : 0,
            funnelStatus: stage === 'Converted' ? 'On Board' : stage === 'Unqualified' ? 'Cancelled' : l.funnelStatus
          };
        }
        return l;
      })
    );
    showToast(`Stage advanced to "${stage}"`, 'success');
  };

  const advanceLeadStage = (id: string) => {
    const target = leads.find((l) => l.id === id);
    if (!target) return;
    const nextIdx = (target.stageIndex + 1) % stages.length;
    const nextStage = stages[nextIdx];
    updateLeadStage(id, nextStage);
  };

  const toggleFavoriteLead = (id: string) => {
    setLeads((prev) =>
      prev.map((l) => {
        if (l.id === id) {
          const nextFav = !l.isFavorite;
          showToast(nextFav ? 'Added lead to favorites' : 'Removed lead from favorites', 'info');
          return { ...l, isFavorite: nextFav };
        }
        return l;
      })
    );
  };

  const cloneLead = (id: string) => {
    const target = leads.find((l) => l.id === id);
    if (!target) return;
    const cloned: Lead = {
      ...target,
      id: `lead-${Date.now()}`,
      name: `${target.name} (Copy)`,
      alias: `${target.alias} (Copy)`,
      duplicates: []
    };
    setLeads((prev) => [cloned, ...prev]);
    setSelectedLeadId(cloned.id);
    showToast(`Cloned profile for ${target.name}`, 'success');
  };

  const deleteLead = (id: string) => {
    const remaining = leads.filter((l) => l.id !== id);
    if (remaining.length === 0) {
      showToast('Cannot delete the last remaining lead', 'warning');
      return;
    }
    setLeads(remaining);
    setSelectedLeadId(remaining[0].id);
    showToast('Lead removed from database', 'info');
  };

  const addLead = (newLeadData: Omit<Lead, 'id' | 'duplicates' | 'engagementHistory' | 'engagementCount' | 'communicationHours'>) => {
    const newId = `lead-${Date.now()}`;
    const newLead: Lead = {
      ...newLeadData,
      id: newId,
      duplicates: [],
      engagementHistory: [
        {
          id: `eng-${Date.now()}`,
          type: 'Form View',
          title: 'Initial Intake Record Created',
          subtitle: 'Source: Agency Core OS Portal',
          timestamp: 'Just now'
        }
      ],
      engagementCount: 1,
      communicationHours: '0.2h'
    };
    setLeads((prev) => [newLead, ...prev]);
    setSelectedLeadId(newId);
    showToast(`Lead "${newLead.name}" added to pipeline!`, 'success');
  };

  const toggleDuplicateSelection = (leadId: string, dupId: string) => {
    setLeads((prev) =>
      prev.map((lead) => {
        if (lead.id === leadId) {
          return {
            ...lead,
            duplicates: lead.duplicates.map((dup) =>
              dup.id === dupId ? { ...dup, selectedForMerge: !dup.selectedForMerge } : dup
            )
          };
        }
        return lead;
      })
    );
  };

  const mergeDuplicates = (leadId: string) => {
    setLeads((prev) =>
      prev.map((lead) => {
        if (lead.id === leadId) {
          const selectedDups = lead.duplicates.filter((d) => d.selectedForMerge !== false);
          if (selectedDups.length === 0) {
            showToast('Please select at least one duplicate to merge', 'warning');
            return lead;
          }

          // Gather extra engagement history from duplicates
          const newActivities = selectedDups.flatMap((d) => d.historyItems);
          const remainingDups = lead.duplicates.filter((d) => !selectedDups.some((sd) => sd.id === d.id));

          return {
            ...lead,
            engagementCount: lead.engagementCount + selectedDups.reduce((acc, d) => acc + d.historyCount, 0),
            engagementHistory: [...newActivities, ...lead.engagementHistory],
            duplicates: remainingDups
          };
        }
        return lead;
      })
    );
    showToast('Records merged successfully into master profile!', 'success');
  };

  const deleteDuplicate = (leadId: string, dupId: string) => {
    setLeads((prev) =>
      prev.map((lead) => {
        if (lead.id === leadId) {
          return {
            ...lead,
            duplicates: lead.duplicates.filter((d) => d.id !== dupId)
          };
        }
        return lead;
      })
    );
    showToast('Duplicate record discarded', 'info');
  };

  const updateTaskStatus = (taskId: string, newStatus: TaskStatus) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, status: newStatus } : t))
    );
    showToast(`Task moved to "${newStatus}"`, 'info');
  };

  const addTask = (taskData: Omit<TaskItem, 'id'>) => {
    const newTask: TaskItem = {
      ...taskData,
      id: `task-${Date.now()}`
    };
    setTasks((prev) => [newTask, ...prev]);
    showToast(`Task "${taskData.title}" created`, 'success');
  };

  const deleteTask = (taskId: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== taskId));
    showToast('Task deleted', 'info');
  };

  const updateProject = (updates: Partial<RetainerProject>) => {
    setProject((prev) => ({ ...prev, ...updates }));
    showToast('Project scope updated', 'info');
  };

  const toggleMonitoring = () => {
    if (!monitoringActive) {
      setMonitoringActive(true);
      showToast('Monitoring System started. Productivity logging active.', 'success');
      addPointTransaction({
        points: 50,
        reason: 'Shift Monitoring System Activated',
        category: 'Monitoring'
      });
    } else {
      setMonitoringActive(false);
      showToast('Monitoring System paused.', 'info');
    }
  };

  const addPointTransaction = (tx: Omit<PointTransaction, 'id' | 'timestamp'>) => {
    const newTx: PointTransaction = {
      ...tx,
      id: `tx-${Date.now()}`,
      timestamp: 'Just now'
    };
    setTransactions((prev) => [newTx, ...prev]);
    if (tx.points > 0) {
      setPoints((prev) => ({
        ...prev,
        plus: prev.plus + tx.points,
        digicoin: prev.digicoin + Math.round(tx.points * 0.1)
      }));
    } else {
      setPoints((prev) => ({
        ...prev,
        minus: prev.minus + Math.abs(tx.points)
      }));
    }
  };

  return (
    <AppContext.Provider
      value={{
        activeView,
        setActiveView,
        leads,
        selectedLeadId,
        setSelectedLeadId,
        selectedLead,
        updateLead,
        updateLeadStage,
        advanceLeadStage,
        toggleFavoriteLead,
        cloneLead,
        deleteLead,
        addLead,
        toggleDuplicateSelection,
        mergeDuplicates,
        deleteDuplicate,
        tasks,
        updateTaskStatus,
        addTask,
        deleteTask,
        project,
        updateProject,
        monitoringActive,
        monitoringSeconds,
        toggleMonitoring,
        points,
        transactions,
        addPointTransaction,
        sidebarCollapsed,
        setSidebarCollapsed,
        toasts,
        showToast,
        removeToast,
        isAddLeadModalOpen,
        setIsAddLeadModalOpen,
        isAddTaskModalOpen,
        setIsAddTaskModalOpen,
        selectedHeatmapMember,
        setSelectedHeatmapMember
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
