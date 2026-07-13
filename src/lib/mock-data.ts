import { create } from "zustand";

// ============ Types ============

export type ProjectStatus = "Active" | "Completed" | "Pending" | "At Risk";
export type ApprovalStatus = "Pending" | "Approved" | "Rejected" | "Overridden";

export interface Project {
  id: string;
  name: string;
  description: string;
  deadline: string;
  priority: "Low" | "Medium" | "High";
  budget: number;
  spent: number;
  status: ProjectStatus;
  progress: number;
  agents: string[];
  createdAt: string;
}

export interface Approval {
  id: string;
  project: string;
  budget: string;
  reason: string;
  requestedBy: string;
  status: ApprovalStatus;
  timestamp: string;
}

export interface Notification {
  id: number;
  title: string;
  desc: string;
  time: string;
  type: "warning" | "success" | "info" | "error";
  unread: boolean;
}

export interface AgentMessage {
  id: string;
  agentName: string;
  message: string;
  role: "agent" | "human";
  timestamp: string;
}

export interface Toast {
  id: string;
  title: string;
  description?: string;
  type: "success" | "error" | "info" | "warning";
}

// ============ Mock Data ============

export const mockProjects: Project[] = [
  {
    id: "proj-1",
    name: "Authentication Module",
    description: "Next-gen passwordless auth with biometric and WebAuthn support",
    deadline: "2026-08-15",
    priority: "High",
    budget: 50000,
    spent: 35000,
    status: "Active",
    progress: 75,
    agents: ["pm-agent", "eng-agent", "sec-agent"],
    createdAt: "2026-06-10",
  },
  {
    id: "proj-2",
    name: "Payment Gateway Integration",
    description: "Stripe and PayPal multi-region payment processing",
    deadline: "2026-09-01",
    priority: "High",
    budget: 120000,
    spent: 45000,
    status: "Active",
    progress: 40,
    agents: ["pm-agent", "eng-agent", "fin-agent"],
    createdAt: "2026-06-20",
  },
  {
    id: "proj-3",
    name: "HR Portal",
    description: "Internal employee management and onboarding platform",
    deadline: "2026-10-10",
    priority: "Medium",
    budget: 30000,
    spent: 10000,
    status: "Pending",
    progress: 15,
    agents: ["pm-agent", "eng-agent"],
    createdAt: "2026-07-01",
  },
  {
    id: "proj-4",
    name: "Inventory System Refactor",
    description: "Migrate legacy inventory to cloud-native microservices",
    deadline: "2026-07-20",
    priority: "High",
    budget: 80000,
    spent: 78000,
    status: "At Risk",
    progress: 85,
    agents: ["pm-agent", "eng-agent", "fin-agent"],
    createdAt: "2026-04-15",
  },
  {
    id: "proj-5",
    name: "CRM Dashboard",
    description: "Real-time analytics dashboard for customer relationship data",
    deadline: "2026-11-01",
    priority: "Medium",
    budget: 65000,
    spent: 12000,
    status: "Active",
    progress: 20,
    agents: ["pm-agent", "eng-agent"],
    createdAt: "2026-07-05",
  },
  {
    id: "proj-6",
    name: "Bug Tracking System",
    description: "AI-powered defect triage and automated resolution engine",
    deadline: "2026-08-30",
    priority: "Low",
    budget: 25000,
    spent: 24500,
    status: "Completed",
    progress: 100,
    agents: ["pm-agent", "eng-agent", "qa-agent"],
    createdAt: "2026-03-01",
  },
];

export const mockKPIs = {
  activeProjects: 24,
  runningWorkflows: 18,
  pendingApprovals: 7,
  activeAgents: 12,
  successRate: 95,
  budgetUtilization: 68,
};

export const mockActivities = [
  {
    id: "act-1",
    title: "Project Created",
    description: "Authentication Module initialized",
    timestamp: "2 mins ago",
    icon: "plus",
  },
  {
    id: "act-2",
    title: "PM Analysis",
    description: "PM Agent completed requirements gathering",
    timestamp: "1 hour ago",
    icon: "file-text",
  },
  {
    id: "act-3",
    title: "Engineering Estimation",
    description: "Engineering Agent estimated 14 days",
    timestamp: "3 hours ago",
    icon: "code",
  },
  {
    id: "act-4",
    title: "Finance Conflict",
    description: "Budget exceeded by $5,000",
    timestamp: "5 hours ago",
    icon: "alert-triangle",
  },
  {
    id: "act-5",
    title: "Notion Approval",
    description: "Human approved budget increase",
    timestamp: "1 day ago",
    icon: "check-circle",
  },
];

export const initialApprovals: Approval[] = [
  {
    id: "app-1",
    project: "Inventory System",
    budget: "$5,000",
    reason: "Cloud scaling costs exceeded forecast by 40%",
    requestedBy: "Finance Agent",
    status: "Pending",
    timestamp: "10 mins ago",
  },
  {
    id: "app-2",
    project: "Payment Gateway",
    budget: "$12,000",
    reason: "Compliance audit required for PCI-DSS certification",
    requestedBy: "PM Agent",
    status: "Pending",
    timestamp: "1 hour ago",
  },
  {
    id: "app-3",
    project: "CRM Dashboard",
    budget: "$3,500",
    reason: "Additional data pipeline for real-time analytics",
    requestedBy: "Engineering Agent",
    status: "Pending",
    timestamp: "3 hours ago",
  },
];

export const initialNotifications: Notification[] = [
  { id: 1, title: "Approval Required", desc: "Finance Agent requested budget override for Payment Gateway.", time: "10 mins ago", type: "warning", unread: true },
  { id: 2, title: "Workflow Completed", desc: "Authentication Module deployed to staging environment successfully.", time: "1 hour ago", type: "success", unread: true },
  { id: 3, title: "Issue Created", desc: "Engineering Agent created 14 new issues in the GitHub repository.", time: "2 hours ago", type: "info", unread: false },
  { id: 4, title: "Budget Warning", desc: "Inventory System project has consumed 95% of its allocated budget.", time: "5 hours ago", type: "error", unread: false },
  { id: 5, title: "System Update", desc: "DevPilot AI core engine updated to v2.4.0. Performance improved.", time: "1 day ago", type: "info", unread: false },
];

export const mockWorkflowNodes = [
  { id: "node-1", label: "CEO Goal", status: "completed" },
  { id: "node-2", label: "PM Agent", status: "completed" },
  { id: "node-3", label: "Engineering Agent", status: "active" },
  { id: "node-4", label: "Finance Agent", status: "pending" },
  { id: "node-5", label: "Human Approval", status: "pending" },
  { id: "node-6", label: "GitHub", status: "pending" },
  { id: "node-7", label: "Slack", status: "pending" },
  { id: "node-8", label: "Completed", status: "pending" },
];

export const agentConversation: AgentMessage[] = [
  { id: "msg-1", agentName: "PM Agent", message: "We need 4 developers to meet the deadline for the Authentication Module.", role: "agent", timestamp: "09:00 AM" },
  { id: "msg-2", agentName: "Engineering Agent", message: "Based on the complexity, I estimate 6 days of work. We have the capacity.", role: "agent", timestamp: "09:02 AM" },
  { id: "msg-3", agentName: "Finance Agent", message: "Warning: Adding 4 developers for 6 days exceeds the current sprint budget by $2,400.", role: "agent", timestamp: "09:05 AM" },
  { id: "msg-4", agentName: "PM Agent", message: "Requesting human approval for budget override.", role: "agent", timestamp: "09:06 AM" },
  { id: "msg-5", agentName: "Yash (Human)", message: "Approved. Let's get this shipped on time.", role: "human", timestamp: "10:30 AM" },
];


// ============ Zustand Global Store ============

interface AppState {
  // Approvals
  approvals: Approval[];
  approveItem: (id: string) => void;
  rejectItem: (id: string) => void;
  overrideItem: (id: string) => void;

  // Notifications
  notifications: Notification[];
  markAllRead: () => void;
  dismissNotification: (id: number) => void;
  addNotification: (n: Omit<Notification, "id">) => void;

  // Toasts
  toasts: Toast[];
  addToast: (t: Omit<Toast, "id">) => void;
  removeToast: (id: string) => void;

  // Projects (dynamic creation)
  projects: Project[];
  addProject: (p: Omit<Project, "id" | "createdAt" | "progress" | "status" | "spent" | "agents">) => void;

  // Agent chat
  agentMessages: AgentMessage[];
  addAgentMessage: (m: Omit<AgentMessage, "id" | "timestamp">) => void;
}

let nextNotificationId = 100;
let nextProjectId = 100;
let nextMessageId = 100;
let nextToastId = 0;

export const useAppStore = create<AppState>((set) => ({
  approvals: initialApprovals,
  approveItem: (id) =>
    set((state) => {
      const updated = state.approvals.map((a) =>
        a.id === id ? { ...a, status: "Approved" as ApprovalStatus } : a
      );
      return {
        approvals: updated,
        notifications: [
          {
            id: nextNotificationId++,
            title: "Approval Granted",
            desc: `Budget request for ${state.approvals.find((a) => a.id === id)?.project} was approved.`,
            time: "Just now",
            type: "success" as const,
            unread: true,
          },
          ...state.notifications,
        ],
        toasts: [
          ...state.toasts,
          {
            id: `toast-${nextToastId++}`,
            title: "Request Approved",
            description: "The budget override has been approved successfully.",
            type: "success" as const,
          },
        ],
      };
    }),
  rejectItem: (id) =>
    set((state) => {
      const updated = state.approvals.map((a) =>
        a.id === id ? { ...a, status: "Rejected" as ApprovalStatus } : a
      );
      return {
        approvals: updated,
        notifications: [
          {
            id: nextNotificationId++,
            title: "Request Rejected",
            desc: `Budget request for ${state.approvals.find((a) => a.id === id)?.project} was rejected.`,
            time: "Just now",
            type: "error" as const,
            unread: true,
          },
          ...state.notifications,
        ],
        toasts: [
          ...state.toasts,
          {
            id: `toast-${nextToastId++}`,
            title: "Request Rejected",
            description: "The budget request has been rejected.",
            type: "error" as const,
          },
        ],
      };
    }),
  overrideItem: (id) =>
    set((state) => {
      const updated = state.approvals.map((a) =>
        a.id === id ? { ...a, status: "Overridden" as ApprovalStatus } : a
      );
      return {
        approvals: updated,
        toasts: [
          ...state.toasts,
          {
            id: `toast-${nextToastId++}`,
            title: "Decision Overridden",
            description: "You have overridden the agent's decision.",
            type: "warning" as const,
          },
        ],
      };
    }),

  notifications: initialNotifications,
  markAllRead: () =>
    set((state) => ({
      notifications: state.notifications.map((n) => ({ ...n, unread: false })),
      toasts: [
        ...state.toasts,
        { id: `toast-${nextToastId++}`, title: "All notifications marked as read", type: "info" as const },
      ],
    })),
  dismissNotification: (id) =>
    set((state) => ({
      notifications: state.notifications.filter((n) => n.id !== id),
    })),
  addNotification: (n) =>
    set((state) => ({
      notifications: [{ ...n, id: nextNotificationId++ }, ...state.notifications],
    })),

  toasts: [],
  addToast: (t) =>
    set((state) => ({
      toasts: [...state.toasts, { ...t, id: `toast-${nextToastId++}` }],
    })),
  removeToast: (id) =>
    set((state) => ({
      toasts: state.toasts.filter((t) => t.id !== id),
    })),

  projects: mockProjects,
  addProject: (p) =>
    set((state) => {
      const newProject: Project = {
        ...p,
        id: `proj-${nextProjectId++}`,
        createdAt: new Date().toISOString().split("T")[0],
        progress: 0,
        status: "Active",
        spent: 0,
        agents: ["pm-agent"],
      };
      return {
        projects: [newProject, ...state.projects],
        notifications: [
          {
            id: nextNotificationId++,
            title: "New Project Created",
            desc: `${p.name} has been initialized. AI agents are being assigned.`,
            time: "Just now",
            type: "success" as const,
            unread: true,
          },
          ...state.notifications,
        ],
        toasts: [
          ...state.toasts,
          {
            id: `toast-${nextToastId++}`,
            title: "Project Created",
            description: `${p.name} is now active. Workflow started.`,
            type: "success" as const,
          },
        ],
      };
    }),

  agentMessages: agentConversation,
  addAgentMessage: (m) =>
    set((state) => ({
      agentMessages: [
        ...state.agentMessages,
        {
          ...m,
          id: `msg-${nextMessageId++}`,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ],
    })),
}));
