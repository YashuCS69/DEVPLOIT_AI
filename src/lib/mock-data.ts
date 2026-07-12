export type ProjectStatus = "Active" | "Completed" | "Pending" | "At Risk";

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
}

export const mockProjects: Project[] = [
  {
    id: "proj-1",
    name: "Authentication Module",
    description: "Next-gen passwordless auth",
    deadline: "2026-08-15",
    priority: "High",
    budget: 50000,
    spent: 35000,
    status: "Active",
    progress: 75,
    agents: ["pm-agent", "eng-agent", "sec-agent"],
  },
  {
    id: "proj-2",
    name: "Payment Gateway Integration",
    description: "Stripe and PayPal multi-region integration",
    deadline: "2026-09-01",
    priority: "High",
    budget: 120000,
    spent: 45000,
    status: "Active",
    progress: 40,
    agents: ["pm-agent", "eng-agent", "fin-agent"],
  },
  {
    id: "proj-3",
    name: "HR Portal",
    description: "Internal employee management portal",
    deadline: "2026-10-10",
    priority: "Medium",
    budget: 30000,
    spent: 10000,
    status: "Active",
    progress: 30,
    agents: ["pm-agent", "eng-agent"],
  },
  {
    id: "proj-4",
    name: "Inventory System Refactor",
    description: "Migrate legacy inventory to new microservices",
    deadline: "2026-07-20",
    priority: "High",
    budget: 80000,
    spent: 78000,
    status: "At Risk",
    progress: 85,
    agents: ["pm-agent", "eng-agent", "fin-agent"],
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

export const mockApprovals = [
  {
    id: "app-1",
    project: "Inventory System",
    budget: "$5,000",
    reason: "Cloud scaling costs",
    requestedBy: "Finance Agent",
    status: "Pending",
  },
  {
    id: "app-2",
    project: "Payment Gateway",
    budget: "$12,000",
    reason: "Compliance audit",
    requestedBy: "PM Agent",
    status: "Pending",
  },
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
