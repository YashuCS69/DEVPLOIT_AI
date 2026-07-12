"use client";

import { motion } from "framer-motion";
import { 
  FolderKanban, 
  TerminalSquare, 
  CheckSquare, 
  Bot, 
  DollarSign,
  TrendingUp,
  Activity
} from "lucide-react";
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip as RechartsTooltip, 
  ResponsiveContainer,
  BarChart,
  Bar
} from "recharts";
import { GradientCard } from "@/components/shared/GradientCard";
import { AnimatedCounter } from "@/components/shared/AnimatedCounter";
import { mockKPIs, mockActivities, mockProjects } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";

const chartData = [
  { name: "Jan", workflows: 400, projects: 240 },
  { name: "Feb", workflows: 300, projects: 139 },
  { name: "Mar", workflows: 200, projects: 980 },
  { name: "Apr", workflows: 278, projects: 390 },
  { name: "May", workflows: 189, projects: 480 },
  { name: "Jun", workflows: 239, projects: 380 },
  { name: "Jul", workflows: 349, projects: 430 },
];

export default function DashboardPage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6 pb-20"
    >
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Overview</h1>
          <p className="text-slate-400">Monitor your AI agents and project portfolios.</p>
        </div>
        <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-indigo-500/10 text-indigo-400 rounded-full border border-indigo-500/20 text-sm font-medium">
          <Activity className="w-4 h-4" />
          System Status: Optimal
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {[
          { label: "Active Projects", value: mockKPIs.activeProjects, icon: FolderKanban, color: "text-indigo-400", bg: "bg-indigo-500/10" },
          { label: "Running Workflows", value: mockKPIs.runningWorkflows, icon: TerminalSquare, color: "text-cyan-400", bg: "bg-cyan-500/10" },
          { label: "Pending Approvals", value: mockKPIs.pendingApprovals, icon: CheckSquare, color: "text-orange-400", bg: "bg-orange-500/10" },
          { label: "Active Agents", value: mockKPIs.activeAgents, icon: Bot, color: "text-green-400", bg: "bg-green-500/10" },
          { label: "Budget Used", value: mockKPIs.budgetUtilization, icon: DollarSign, color: "text-red-400", bg: "bg-red-500/10", suffix: "%" },
        ].map((kpi, idx) => (
          <motion.div key={idx} variants={itemVariants}>
            <GradientCard className="h-full" gradient={`from-${kpi.color.split('-')[1]}-500/10 via-transparent to-transparent`}>
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-slate-400 font-medium mb-1">{kpi.label}</p>
                  <h3 className="text-3xl font-bold text-white">
                    <AnimatedCounter value={kpi.value} suffix={kpi.suffix} />
                  </h3>
                </div>
                <div className={`p-3 rounded-xl ${kpi.bg}`}>
                  <kpi.icon className={`w-5 h-5 ${kpi.color}`} />
                </div>
              </div>
            </GradientCard>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart */}
        <motion.div variants={itemVariants} className="lg:col-span-2">
          <GradientCard className="h-[400px]">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-semibold text-lg text-white">Workflow Analytics</h3>
              <div className="flex gap-2">
                <Badge variant="outline" className="bg-indigo-500/10 text-indigo-400 border-indigo-500/20">
                  Workflows
                </Badge>
                <Badge variant="outline" className="bg-cyan-500/10 text-cyan-400 border-cyan-500/20">
                  Projects
                </Badge>
              </div>
            </div>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorWorkflows" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#4F46E5" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorProjects" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#06B6D4" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#06B6D4" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                  <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                  <RechartsTooltip 
                    contentStyle={{ backgroundColor: '#1E293B', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px' }}
                    itemStyle={{ color: '#F8FAFC' }}
                  />
                  <Area type="monotone" dataKey="workflows" stroke="#4F46E5" strokeWidth={3} fillOpacity={1} fill="url(#colorWorkflows)" />
                  <Area type="monotone" dataKey="projects" stroke="#06B6D4" strokeWidth={3} fillOpacity={1} fill="url(#colorProjects)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </GradientCard>
        </motion.div>

        {/* Recent Activity */}
        <motion.div variants={itemVariants}>
          <GradientCard className="h-[400px] flex flex-col">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-semibold text-lg text-white">Live Timeline</h3>
              <Badge variant="outline" className="border-white/10 text-slate-300">Live</Badge>
            </div>
            <div className="flex-1 overflow-y-auto pr-2 no-scrollbar space-y-4">
              {mockActivities.map((activity, idx) => (
                <div key={activity.id} className="relative pl-6 pb-4 last:pb-0">
                  {idx !== mockActivities.length - 1 && (
                    <div className="absolute left-[11px] top-6 bottom-0 w-px bg-white/10" />
                  )}
                  <div className="absolute left-0 top-1.5 w-6 h-6 rounded-full bg-slate-900 border-2 border-indigo-500 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-indigo-500" />
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-white">{activity.title}</h4>
                    <p className="text-xs text-slate-400 mt-0.5">{activity.description}</p>
                    <span className="text-[10px] text-slate-500 mt-1 block">{activity.timestamp}</span>
                  </div>
                </div>
              ))}
            </div>
          </GradientCard>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Active Projects List */}
        <motion.div variants={itemVariants}>
          <GradientCard>
            <h3 className="font-semibold text-lg text-white mb-6">Top Active Projects</h3>
            <div className="space-y-4">
              {mockProjects.slice(0, 3).map(project => (
                <div key={project.id} className="p-4 rounded-xl glass-card border border-white/5 flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-white">{project.name}</h4>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs text-slate-400">Progress</span>
                      <div className="w-24 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-indigo-500 to-cyan-400" 
                          style={{ width: `${project.progress}%` }}
                        />
                      </div>
                      <span className="text-xs text-slate-300">{project.progress}%</span>
                    </div>
                  </div>
                  <Badge className={
                    project.status === 'Active' ? 'bg-green-500/10 text-green-400' : 
                    project.status === 'At Risk' ? 'bg-red-500/10 text-red-400' : 'bg-slate-500/10 text-slate-400'
                  }>
                    {project.status}
                  </Badge>
                </div>
              ))}
            </div>
          </GradientCard>
        </motion.div>

        {/* Budget Overview */}
        <motion.div variants={itemVariants}>
          <GradientCard>
            <h3 className="font-semibold text-lg text-white mb-6">Budget Overview</h3>
            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={mockProjects.slice(0, 4)} margin={{ top: 0, right: 0, left: 0, bottom: 0 }} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" horizontal={false} />
                  <XAxis type="number" stroke="#64748b" fontSize={12} />
                  <YAxis dataKey="name" type="category" width={120} stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
                  <RechartsTooltip 
                    cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                    contentStyle={{ backgroundColor: '#1E293B', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px' }}
                  />
                  <Bar dataKey="budget" fill="#1E293B" radius={[0, 4, 4, 0]} />
                  <Bar dataKey="spent" fill="#06B6D4" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </GradientCard>
        </motion.div>
      </div>
    </motion.div>
  );
}
