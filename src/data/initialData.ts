import { 
  Lead, 
  RetainerProject, 
  TaskItem, 
  HeatmapDay, 
  SquadManager, 
  TreasuryCard, 
  PointTransaction 
} from '../types';

export const INITIAL_LEADS: Lead[] = [
  {
    id: 'lead-bertha',
    name: 'Ms. Bertha B.',
    alias: 'Ms. Bertha Boxer',
    title: 'Director of Vendor Relations',
    company: 'Farmers Coop. of Florida / Trenzo',
    phone: '(850) 644-0000',
    email: 'bertha.b@gmail.com',
    category: 'Lead',
    stage: 'Contacted',
    stageIndex: 0,
    leadStatusText: 'Open',
    assignedAgent: 'Syed Hasib Zaman',
    estimatedValue: '35,000 BDT',
    leadQuality: 'Highly Qualified',
    funnelStatus: 'Meeting Done',
    nextFollowUp: 'Tomorrow, 04:00 PM',
    sector: 'Agriculture & Retail',
    isFavorite: true,
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    engagementCount: 15,
    communicationHours: '2.2h',
    engagementHistory: [
      {
        id: 'eng-1',
        type: 'Form View',
        title: 'Form View',
        subtitle: 'Form: Demo Request',
        timestamp: '2 mos 8 days ago'
      },
      {
        id: 'eng-2',
        type: 'Form View',
        title: 'Form View',
        subtitle: 'Form: Event Registration',
        timestamp: '2 mos 14 days ago'
      },
      {
        id: 'eng-3',
        type: 'Form Success',
        title: 'Form Success',
        subtitle: 'Form: White Paper Download',
        timestamp: '2 mos 24 days ago'
      },
      {
        id: 'eng-4',
        type: 'Form View',
        title: 'Form View',
        subtitle: 'Form: White Paper Download',
        timestamp: '2 mos 24 days ago'
      },
      {
        id: 'eng-5',
        type: 'Email Open',
        title: 'Email Open',
        subtitle: 'Email: Monthly Newsletter',
        meta: 'Type: One to One',
        timestamp: '3 mos 3 days ago'
      }
    ],
    duplicates: [
      {
        id: 'dup-1',
        leadId: 'lead-bertha',
        name: 'Bertha Boxer (1)',
        badge: 'Lead',
        title: 'Company Director',
        company: 'Farmers Coop.',
        phone: '(850) 479-0000',
        email: 'bertha.b@gmail.com',
        historyCount: 4,
        historySubtitle: 'Lead Registration Form on Website',
        selectedForMerge: true,
        historyItems: [
          {
            id: 'dup1-eng-1',
            type: 'Form View',
            title: 'Form View',
            subtitle: 'Form: Registration',
            timestamp: '1 mos 6 days ago'
          },
          {
            id: 'dup1-eng-2',
            type: 'Form Success',
            title: 'Form Registration',
            subtitle: 'Form Details',
            timestamp: '1 mos 6 days ago',
            details: {
              name: 'Bertha Boxer',
              company: 'Company Director',
              phone: '(850) 479-0000',
              email: 'bertha.b@gmail.com'
            }
          },
          {
            id: 'dup1-eng-3',
            type: 'Form Success',
            title: 'Form Success',
            subtitle: 'Form: White Paper Download',
            timestamp: '1 mos 6 days ago'
          }
        ]
      },
      {
        id: 'dup-2',
        leadId: 'lead-bertha',
        name: 'Bertha B. (2)',
        badge: 'Lead',
        title: 'Vendor Relations',
        company: 'Coop. of Florida',
        phone: '(850) 644-0000',
        email: 'bertha.b@gmail.com',
        avatarUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
        historyCount: 6,
        historySubtitle: 'Who created: Frankie Davies',
        authorInfo: 'Frankie Davies',
        selectedForMerge: true,
        historyItems: [
          {
            id: 'dup2-eng-1',
            type: 'Email Open',
            title: 'Email Open',
            subtitle: 'Form: One to One',
            timestamp: '1 mos 1 days ago'
          },
          {
            id: 'dup2-eng-2',
            type: 'Form View',
            title: 'Form View',
            subtitle: 'Form: Registration',
            timestamp: '1 mos 6 days ago'
          },
          {
            id: 'dup2-eng-3',
            type: 'Form Success',
            title: 'Form Registration',
            subtitle: 'Form Details',
            timestamp: '1 mos 6 days ago',
            details: {
              name: 'Bertha B.',
              company: 'Coop. of Florida',
              phone: '(850) 644-0000',
              email: 'bertha.b@gmail.com'
            }
          }
        ]
      }
    ]
  },
  {
    id: 'lead-nizam',
    name: 'Mr. Nizam Uddin',
    alias: 'Nizam Uddin',
    title: 'Managing Director & Founder',
    company: 'Trenzo Footwear Ltd.',
    phone: '+880 1711-892019',
    email: 'nizam@trenzobd.com',
    category: 'Client',
    stage: 'Converted',
    stageIndex: 3,
    leadStatusText: 'Active Retainer',
    assignedAgent: 'Syed Hasib Zaman',
    estimatedValue: '35,000 BDT',
    leadQuality: 'Highly Qualified',
    funnelStatus: 'On Board',
    nextFollowUp: 'Sep 22, 2026',
    sector: 'Fashion',
    isFavorite: true,
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    engagementCount: 28,
    communicationHours: '8.5h',
    engagementHistory: [
      {
        id: 'eng-n1',
        type: 'Meeting',
        title: 'Quarterly Retainer Kickoff',
        subtitle: 'Video Conference on Google Meet',
        timestamp: '1 week ago'
      },
      {
        id: 'eng-n2',
        type: 'Form Success',
        title: 'Contract Signing & Deposit',
        subtitle: 'DocuSign Executed',
        timestamp: '2 weeks ago'
      }
    ],
    duplicates: []
  },
  {
    id: 'lead-fahim',
    name: 'Fahim Shahriar',
    alias: 'Fahim Shahriar',
    title: 'Chief Marketing Officer',
    company: 'Apex Horizon Real Estate',
    phone: '+880 1819-334455',
    email: 'fahim@apexhorizon.com.bd',
    category: 'Lead',
    stage: 'Nurturing',
    stageIndex: 1,
    leadStatusText: 'Proposal Under Review',
    assignedAgent: 'Erin Parvin',
    estimatedValue: '1,20,000 BDT',
    leadQuality: 'Qualified But Slow',
    funnelStatus: 'Proposal Only',
    nextFollowUp: 'Sep 25, 2026',
    sector: 'Real Estate',
    isFavorite: false,
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    engagementCount: 9,
    communicationHours: '3.4h',
    engagementHistory: [],
    duplicates: []
  },
  {
    id: 'lead-farhana',
    name: 'Dr. Farhana Yasmin',
    alias: 'Farhana Yasmin',
    title: 'Founder & Formulator',
    company: 'Luxe Organics BD',
    phone: '+880 1912-778899',
    email: 'farhana@luxeorganics.com',
    category: 'Lead',
    stage: 'Contacted',
    stageIndex: 0,
    leadStatusText: 'Discovery Call Slotted',
    assignedAgent: 'Arika Islam',
    estimatedValue: '65,000 BDT',
    leadQuality: 'Highly Qualified',
    funnelStatus: 'Meeting Done',
    nextFollowUp: 'Sep 20, 2026',
    sector: 'E-commerce',
    isFavorite: true,
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    engagementCount: 12,
    communicationHours: '1.8h',
    engagementHistory: [],
    duplicates: []
  },
  {
    id: 'lead-tanvir',
    name: 'Tanvir Ahmed',
    alias: 'Tanvir Ahmed',
    title: 'Head of Operations',
    company: 'BiteBox Cloud Kitchens',
    phone: '+880 1678-112233',
    email: 'operations@bitebox.kitchen',
    category: 'Lead',
    stage: 'Nurturing',
    stageIndex: 1,
    leadStatusText: 'Ad Spend Audit Requested',
    assignedAgent: 'Kazi Tasnuba',
    estimatedValue: '50,000 BDT',
    leadQuality: 'Keep in Touch',
    funnelStatus: 'Following Up',
    nextFollowUp: 'Oct 02, 2026',
    sector: 'Food & Beverage',
    isFavorite: false,
    avatarUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80',
    engagementCount: 7,
    communicationHours: '2.0h',
    engagementHistory: [],
    duplicates: []
  },
  {
    id: 'lead-shakil',
    name: 'Shakil Mahmud',
    alias: 'Shakil Mahmud',
    title: 'Growth Specialist',
    company: 'PayFast Digital Fintech',
    phone: '+880 1552-445566',
    email: 'shakil@payfast.net',
    category: 'Lead',
    stage: 'Unqualified',
    stageIndex: 2,
    leadStatusText: 'Budget Incompatible',
    assignedAgent: 'Subbir Ahmed',
    estimatedValue: '15,000 BDT',
    leadQuality: 'Unqualified',
    funnelStatus: 'Cancelled',
    nextFollowUp: 'N/A',
    sector: 'Fintech',
    isFavorite: false,
    avatarUrl: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=150&auto=format&fit=crop&q=80',
    engagementCount: 3,
    communicationHours: '0.6h',
    engagementHistory: [],
    duplicates: []
  }
];

export const INITIAL_PROJECT: RetainerProject = {
  id: 'proj-746',
  code: 'PROJECT #746',
  title: 'Trenzo VSMM Retainer Workspace',
  client: 'Nizam Uddin',
  status: 'In Progress',
  monthlyFee: '35,000 BDT/month',
  totalScope: '100,000 BDT',
  spentScope: '48,000 BDT',
  rdDate: '7th Day of Month',
  monthlyReportDate: '7th Day of Month',
  membersCount: 19,
  mediaBuyQuota: {
    reels: 14,
    posters: 2,
    explainer: 1
  },
  platforms: [
    { name: 'Facebook Page', quota: '16 Posts / Mo', delivered: '11 Posts Delivered' },
    { name: 'Instagram Feed & Reels', quota: '14 Reels / Mo', delivered: '9 Reels Delivered' },
    { name: 'YouTube Shorts', quota: '8 Shorts / Mo', delivered: '6 Shorts Delivered' }
  ]
};

export const INITIAL_TASKS: TaskItem[] = [
  {
    id: 'task-1',
    projectId: 'proj-746',
    title: 'Youtube Banner Update & Autumn Promo Slogan',
    type: 'Graphics',
    status: 'Doing',
    assignee: {
      name: 'Asaduzzaman Nur',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80',
      role: 'Lead Visual Designer'
    },
    dueDate: 'Today, 06:00 PM',
    priority: 'Urgent'
  },
  {
    id: 'task-2',
    projectId: 'proj-746',
    title: 'Prepare SWOT Analysis & Competitor Retargeting Scope',
    type: 'R&D',
    status: 'Doing',
    assignee: {
      name: 'Syed Hasib Zaman',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&auto=format&fit=crop&q=80',
      role: 'Team Lead'
    },
    dueDate: 'Tomorrow',
    priority: 'High'
  },
  {
    id: 'task-3',
    projectId: 'proj-746',
    title: 'Trenzo Leather Shoe 15-Sec Motion Reel Cut',
    type: 'Video',
    status: 'In Review',
    assignee: {
      name: 'Hasib Zaman',
      avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=100&auto=format&fit=crop&q=80',
      role: 'Senior Motion Editor'
    },
    dueDate: 'Sep 21, 2026',
    priority: 'High'
  },
  {
    id: 'task-4',
    projectId: 'proj-746',
    title: 'Facebook Ads Carousel Copywriting (5 Variants)',
    type: 'Copywriting',
    status: 'Completed',
    assignee: {
      name: 'Erin Parvin',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80',
      role: 'Creative Copywriter'
    },
    dueDate: 'Yesterday',
    priority: 'Normal'
  },
  {
    id: 'task-5',
    projectId: 'proj-746',
    title: 'Meta Ad Account Pixel Diagnostic & CAPI Verification',
    type: 'Media Buy',
    status: 'To Do',
    assignee: {
      name: 'Subbir Ahmed',
      avatar: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=100&auto=format&fit=crop&q=80',
      role: 'Performance Marketer'
    },
    dueDate: 'Sep 24, 2026',
    priority: 'High'
  },
  {
    id: 'task-6',
    projectId: 'proj-746',
    title: 'Customer Feedback Testimonial Poster Set (3 Pcs)',
    type: 'Graphics',
    status: 'Incomplete',
    assignee: {
      name: 'Asaduzzaman Nur',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80',
      role: 'Lead Visual Designer'
    },
    dueDate: 'Sep 26, 2026',
    priority: 'Normal'
  }
];

export const INITIAL_HEATMAP: HeatmapDay[] = [
  {
    day: 18,
    dayOfWeek: 'Fri',
    dateStr: 'Sep 18, 2026',
    assignments: [
      {
        memberName: 'Asaduzzaman Nur',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80',
        role: 'Graphics Lead',
        count: 5,
        assets: [
          { id: 'ca-1', title: 'Trenzo Autumn Banner', client: 'Trenzo Footwear', type: 'Graphics', deadline: 'Sep 18, 5PM', status: 'In Progress', aspectRatio: '16:9' },
          { id: 'ca-2', title: 'Luxe Serum Infographic', client: 'Luxe Organics', type: 'Graphics', deadline: 'Sep 18, 7PM', status: 'In Progress', aspectRatio: '1:1' }
        ]
      },
      {
        memberName: 'Hasib Zaman',
        avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=100&auto=format&fit=crop&q=80',
        role: 'Motion Lead',
        count: 3,
        assets: [
          { id: 'ca-3', title: 'Loafer Product Showcase Reel', client: 'Trenzo Footwear', type: 'Video', deadline: 'Sep 18, 8PM', status: 'Pending Review', aspectRatio: '9:16' }
        ]
      }
    ]
  },
  {
    day: 19,
    dayOfWeek: 'Sat',
    dateStr: 'Sep 19, 2026',
    assignments: [
      {
        memberName: 'Asaduzzaman Nur',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80',
        role: 'Graphics Lead',
        count: 4,
        assets: [
          { id: 'ca-4', title: 'BiteBox Food Packaging Vector', client: 'BiteBox', type: 'Graphics', deadline: 'Sep 19, 4PM', status: 'In Progress', aspectRatio: '1:1' }
        ]
      }
    ]
  },
  {
    day: 20,
    dayOfWeek: 'Sun',
    dateStr: 'Sep 20, 2026',
    assignments: [
      {
        memberName: 'Rifah Bin Mashrur',
        avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&auto=format&fit=crop&q=80',
        role: 'Motion Editor',
        count: 4,
        assets: [
          { id: 'ca-5', title: 'Apex Skyline 3D Reel', client: 'Apex Horizon', type: 'Video', deadline: 'Sep 20, 6PM', status: 'In Progress', aspectRatio: '9:16' }
        ]
      },
      {
        memberName: 'Hasib Zaman',
        avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=100&auto=format&fit=crop&q=80',
        role: 'Motion Lead',
        count: 6,
        assets: [
          { id: 'ca-6', title: 'Customer Unboxing Compilation', client: 'Trenzo Footwear', type: 'Video', deadline: 'Sep 20, 7PM', status: 'In Progress', aspectRatio: '9:16' }
        ]
      }
    ]
  },
  {
    day: 21,
    dayOfWeek: 'Mon',
    dateStr: 'Sep 21, 2026',
    assignments: [
      {
        memberName: 'Asaduzzaman Nur',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80',
        role: 'Graphics Lead',
        count: 6,
        assets: [
          { id: 'ca-7', title: 'Autumn Sale Instagram Grid (6 Tiles)', client: 'Trenzo Footwear', type: 'Graphics', deadline: 'Sep 21, 5PM', status: 'In Progress', aspectRatio: '1:1' }
        ]
      },
      {
        memberName: 'Hasib Zaman',
        avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=100&auto=format&fit=crop&q=80',
        role: 'Motion Lead',
        count: 4,
        assets: [
          { id: 'ca-8', title: 'Explainer Video: VSMM Process', client: 'IMBD Brand', type: 'Video', deadline: 'Sep 21, 8PM', status: 'In Progress', aspectRatio: '16:9' }
        ]
      }
    ]
  },
  {
    day: 22,
    dayOfWeek: 'Tue',
    dateStr: 'Sep 22, 2026',
    isToday: true,
    assignments: [
      {
        memberName: 'Asaduzzaman Nur',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80',
        role: 'Graphics Lead',
        count: 7,
        assets: [
          { id: 'ca-9', title: 'Trenzo Discount Story Templates', client: 'Trenzo Footwear', type: 'Graphics', deadline: 'Today, 4PM', status: 'In Progress', aspectRatio: '9:16' }
        ]
      },
      {
        memberName: 'Hasib Zaman',
        avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=100&auto=format&fit=crop&q=80',
        role: 'Motion Lead',
        count: 5,
        assets: [
          { id: 'ca-10', title: 'Behind The Scenes Workshop', client: 'Trenzo Footwear', type: 'Video', deadline: 'Today, 7PM', status: 'In Progress', aspectRatio: '9:16' }
        ]
      },
      {
        memberName: 'Kazi Tasnuba',
        avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80',
        role: 'Design Associate',
        count: 3,
        assets: [
          { id: 'ca-11', title: 'Newsletter Header Graphics', client: 'Farmers Coop', type: 'Graphics', deadline: 'Today, 5PM', status: 'Approved', aspectRatio: '3:1' }
        ]
      }
    ]
  },
  {
    day: 23,
    dayOfWeek: 'Wed',
    dateStr: 'Sep 23, 2026',
    assignments: [
      {
        memberName: 'Asaduzzaman Nur',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80',
        role: 'Graphics Lead',
        count: 5,
        assets: []
      },
      {
        memberName: 'Hasib Zaman',
        avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=100&auto=format&fit=crop&q=80',
        role: 'Motion Lead',
        count: 4,
        assets: []
      }
    ]
  },
  {
    day: 24,
    dayOfWeek: 'Thu',
    dateStr: 'Sep 24, 2026',
    assignments: [
      {
        memberName: 'Asaduzzaman Nur',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80',
        role: 'Graphics Lead',
        count: 6,
        assets: []
      }
    ]
  }
];

export const INITIAL_MANAGERS: SquadManager[] = [
  {
    id: 'mgr-erin',
    name: 'Erin Parvin',
    role: 'Senior Account Strategist',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80',
    activeProjects: 6,
    collectedFees: '85,000 TK',
    billedFees: '1,10,000 TK',
    overdueAmount: '25,000 TK',
    collectionRate: 77.2,
    alerts: 1
  },
  {
    id: 'mgr-arika',
    name: 'Arika Islam',
    role: 'Key Account Executive',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
    activeProjects: 5,
    collectedFees: '42,000 TK',
    billedFees: '75,000 TK',
    overdueAmount: '33,000 TK',
    collectionRate: 56.0,
    alerts: 2
  },
  {
    id: 'mgr-kazi',
    name: 'Kazi Tasnuba',
    role: 'Growth Account Manager',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80',
    activeProjects: 7,
    collectedFees: '92,000 TK',
    billedFees: '1,40,000 TK',
    overdueAmount: '48,000 TK',
    collectionRate: 65.7,
    alerts: 0
  },
  {
    id: 'mgr-rifah',
    name: 'Rifah Bin Mashrur',
    role: 'Media Operations Manager',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&auto=format&fit=crop&q=80',
    activeProjects: 5,
    collectedFees: '38,000 TK',
    billedFees: '95,000 TK',
    overdueAmount: '57,000 TK',
    collectionRate: 40.0,
    alerts: 3
  },
  {
    id: 'mgr-subbir',
    name: 'Subbir Ahmed',
    role: 'Performance Marketing Lead',
    avatar: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=100&auto=format&fit=crop&q=80',
    activeProjects: 4,
    collectedFees: '54,000 TK',
    billedFees: '66,000 TK',
    overdueAmount: '12,000 TK',
    collectionRate: 81.8,
    alerts: 1
  }
];

export const INITIAL_TREASURY_CARDS: TreasuryCard[] = [
  {
    id: 'card-brac',
    bankName: 'BRAC Bank Visa Platinum',
    cardType: 'Meta Ads Primary',
    maskedNumber: '•••• •••• •••• 4004',
    holderName: 'IMBD AGENCY LTD / SYED H.',
    limitBDT: 250000,
    spentBDT: 198450,
    currency: 'BDT / USD Dual',
    expiry: '08/28',
    status: 'Active'
  },
  {
    id: 'card-city',
    bankName: 'City Bank American Express',
    cardType: 'Google Ads & TikTok Treasury',
    maskedNumber: '•••• •••••• • 3860',
    holderName: 'IMBD AGENCY LTD',
    limitBDT: 300000,
    spentBDT: 284100,
    currency: 'USD / BDT',
    expiry: '11/27',
    status: 'Near Limit'
  },
  {
    id: 'card-dbbl',
    bankName: 'Dutch-Bangla Bank Mastercard',
    cardType: 'Software & SaaS Subscriptions',
    maskedNumber: '•••• •••• •••• 7129',
    holderName: 'IMBD DIGITAL ASSETS',
    limitBDT: 150000,
    spentBDT: 31594,
    currency: 'USD Dual',
    expiry: '04/29',
    status: 'Active'
  }
];

export const INITIAL_POINTS_TRANSACTIONS: PointTransaction[] = [
  {
    id: 'tx-1',
    points: 100,
    reason: 'Daily task quota completed',
    timestamp: 'Today, 02:30 PM',
    category: 'Task'
  },
  {
    id: 'tx-2',
    points: -100,
    reason: 'Late desk entry',
    timestamp: 'Today, 09:42 AM',
    category: 'Attendance'
  },
  {
    id: 'tx-3',
    points: -500,
    reason: 'Missed deadline for Kickoff Task',
    timestamp: 'Yesterday, 06:15 PM',
    category: 'Deadline'
  },
  {
    id: 'tx-4',
    points: 500,
    reason: 'Overtime logged on monitoring system',
    timestamp: 'Yesterday, 10:30 PM',
    category: 'Monitoring'
  },
  {
    id: 'tx-5',
    points: 250,
    reason: 'Client 5-Star Retainer Feedback',
    timestamp: '3 days ago',
    category: 'Bonus'
  }
];
