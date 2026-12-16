export type FunnelStatus = 'Draft' | 'Meeting Done' | 'Proposal Only' | 'Following Up' | 'On Board' | 'Cancelled';
export type StageName = 'Contacted' | 'Nurturing' | 'Unqualified' | 'Converted';
export type LeadQuality = 'Highly Qualified' | 'Qualified But Slow' | 'Keep in Touch' | 'Unqualified' | 'Unresponsive';

export interface EngagementActivity {
  id: string;
  type: 'Form View' | 'Form Success' | 'Email Open' | 'Call' | 'Meeting';
  title: string;
  subtitle: string;
  timestamp: string;
  meta?: string;
  details?: {
    name?: string;
    company?: string;
    phone?: string;
    email?: string;
  };
}

export interface DuplicateLead {
  id: string;
  leadId: string;
  name: string;
  badge: string;
  title: string;
  company: string;
  phone: string;
  email: string;
  avatarUrl?: string;
  historyCount: number;
  historySubtitle: string;
  authorInfo?: string;
  historyItems: EngagementActivity[];
  selectedForMerge?: boolean;
}

export interface Lead {
  id: string;
  name: string;
  alias: string;
  title: string;
  company: string;
  phone: string;
  email: string;
  category: string;
  stage: StageName;
  stageIndex: number;
  leadStatusText: string;
  assignedAgent: string;
  estimatedValue: string;
  leadQuality: LeadQuality;
  funnelStatus: FunnelStatus;
  nextFollowUp: string;
  sector: string;
  isFavorite: boolean;
  avatarUrl?: string;
  engagementCount: number;
  communicationHours: string;
  engagementHistory: EngagementActivity[];
  duplicates: DuplicateLead[];
}

export type TaskStatus = 'Incomplete' | 'To Do' | 'Doing' | 'In Review' | 'Completed';
export type TaskType = 'Graphics' | 'Video' | 'R&D' | 'Copywriting' | 'Media Buy';
export type PriorityLevel = 'High' | 'Medium' | 'Normal' | 'Urgent';
export type TaskPriority = PriorityLevel;

export interface TaskItem {
  id: string;
  projectId: string;
  title: string;
  type: TaskType;
  status: TaskStatus;
  assignee: {
    name: string;
    avatar: string;
    role: string;
  };
  dueDate: string;
  priority: PriorityLevel;
}

export interface RetainerProject {
  id: string;
  code: string;
  title: string;
  client: string;
  status: 'In Progress' | 'Under Review' | 'Completed' | 'On Hold';
  monthlyFee: string;
  totalScope: string;
  spentScope: string;
  rdDate: string;
  monthlyReportDate: string;
  membersCount: number;
  mediaBuyQuota: {
    reels: number;
    posters: number;
    explainer: number;
  };
  platforms: Array<{
    name: string;
    quota: string;
    delivered: string;
  }>;
}

export interface CreativeAsset {
  id: string;
  title: string;
  client: string;
  type: 'Graphics' | 'Video';
  deadline: string;
  status: 'In Progress' | 'Pending Review' | 'Approved';
  aspectRatio: string;
}

export interface MemberCapacity {
  memberName: string;
  avatar: string;
  role: string;
  count: number;
  assets: CreativeAsset[];
}

export interface HeatmapDay {
  day: number;
  dayOfWeek: string;
  dateStr: string;
  isToday?: boolean;
  assignments: MemberCapacity[];
}

export interface SquadManager {
  id: string;
  name: string;
  role: string;
  avatar: string;
  activeProjects: number;
  collectedFees: string;
  billedFees: string;
  overdueAmount: string;
  collectionRate: number;
  alerts: number;
}

export interface TreasuryCard {
  id: string;
  bankName: string;
  cardType: string;
  maskedNumber: string;
  holderName: string;
  limitBDT: number;
  spentBDT: number;
  currency: string;
  expiry: string;
  status: 'Active' | 'Near Limit' | 'Blocked';
}

export interface PointTransaction {
  id: string;
  points: number;
  reason: string;
  timestamp: string;
  category: 'Task' | 'Attendance' | 'Deadline' | 'Monitoring' | 'Bonus';
}

export type ActiveView = 
  | 'lead-detail'
  | 'sales-leads'
  | 'retainer-workspace'
  | 'creative-heatmap'
  | 'brand-guideline'
  | 'media-buy'
  | 'squad-analytics'
  | 'profile-gamification';
