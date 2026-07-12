"use client";

import { motion } from "framer-motion";
import { GradientCard } from "@/components/shared/GradientCard";
import { Badge } from "@/components/ui/badge";
import { Bot, BrainCircuit, LineChart, ShieldCheck, Activity } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

const agents = [
  {
    name: "Project Manager Agent",
    role: "Coordination & Planning",
    status: "active", // active, waiting, error
    currentTask: "Analyzing requirements for Authentication Module",
    confidence: 94,
    reasoning: "Based on historical data of 150 similar modules, the timeline is highly achievable with 4 devs.",
    lastActivity: "2 mins ago",
    icon: BrainCircuit,
    color: "indigo"
  },
  {
    name: "Engineering Agent",
    role: "Code Generation & Architecture",
    status: "active",
    currentTask: "Drafting API spec for Payment Gateway",
    confidence: 88,
    reasoning: "Stripe integration docs updated recently; adjusting payload structure to match v2024-04-10.",
    lastActivity: "Just now",
    icon: Bot,
    color: "cyan"
  },
  {
    name: "Finance Agent",
    role: "Budgeting & Cost Optimization",
    status: "waiting",
    currentTask: "Awaiting human approval for budget increase",
    confidence: 99,
    reasoning: "Current burn rate suggests budget depletion 3 days before deadline. Added 15% buffer.",
    lastActivity: "1 hour ago",
    icon: LineChart,
    color: "green"
  },
  {
    name: "Security Agent",
    role: "Audits & Compliance",
    status: "error",
    currentTask: "Scanning dependencies for HR Portal",
    confidence: 45,
    reasoning: "Critical CVE found in 'express-jwt' v6.0.0. Requires immediate patch before deployment.",
    lastActivity: "5 mins ago",
    icon: ShieldCheck,
    color: "red"
  }
];

export default function AgentsPage() {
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
    <div className="space-y-6 pb-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">AI Agent Fleet</h1>
          <p className="text-slate-400">Monitor and manage your autonomous agents.</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-indigo-500/10 text-indigo-400 rounded-full border border-indigo-500/20 text-sm font-medium">
          <Activity className="w-4 h-4" />
          System Status: 3 Active, 1 Waiting
        </div>
      </div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 xl:grid-cols-2 gap-6"
      >
        {agents.map((agent, idx) => (
          <motion.div key={agent.name} variants={itemVariants}>
            <GradientCard className="h-full">
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div className={cn(
                    "w-12 h-12 rounded-2xl flex items-center justify-center relative",
                    agent.color === 'indigo' ? "bg-indigo-500/20 text-indigo-400" :
                    agent.color === 'cyan' ? "bg-cyan-500/20 text-cyan-400" :
                    agent.color === 'green' ? "bg-green-500/20 text-green-400" :
                    "bg-red-500/20 text-red-400"
                  )}>
                    <agent.icon className="w-6 h-6" />
                    {/* Animated Status Indicator */}
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-slate-900 flex items-center justify-center">
                      <div className={cn(
                        "w-2.5 h-2.5 rounded-full relative",
                        agent.status === 'active' ? "bg-green-500" :
                        agent.status === 'waiting' ? "bg-yellow-500" :
                        "bg-red-500"
                      )}>
                        {agent.status === 'active' && (
                          <div className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-75" />
                        )}
                      </div>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">{agent.name}</h3>
                    <p className="text-sm text-slate-400">{agent.role}</p>
                  </div>
                </div>
                <Badge variant="outline" className={cn(
                  "border-white/10 uppercase tracking-wider text-xs",
                  agent.status === 'active' ? "text-green-400" :
                  agent.status === 'waiting' ? "text-yellow-400" :
                  "text-red-400"
                )}>
                  {agent.status}
                </Badge>
              </div>

              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-slate-900/50 border border-white/5">
                  <p className="text-xs text-slate-400 mb-1 uppercase tracking-wider">Current Task</p>
                  <p className="text-sm text-white font-medium">{agent.currentTask}</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-slate-900/50 border border-white/5">
                    <div className="flex justify-between items-center mb-2">
                      <p className="text-xs text-slate-400 uppercase tracking-wider">Confidence</p>
                      <span className={cn(
                        "text-xs font-bold",
                        agent.confidence > 90 ? "text-green-400" : 
                        agent.confidence > 70 ? "text-yellow-400" : "text-red-400"
                      )}>{agent.confidence}%</span>
                    </div>
                    <Progress 
                      value={agent.confidence} 
                      className="h-1.5 bg-slate-800" 
                      indicatorClassName={
                        agent.confidence > 90 ? "bg-green-500" : 
                        agent.confidence > 70 ? "bg-yellow-500" : "bg-red-500"
                      }
                    />
                  </div>
                  <div className="p-4 rounded-xl bg-slate-900/50 border border-white/5 flex flex-col justify-center">
                    <p className="text-xs text-slate-400 uppercase tracking-wider mb-1">Last Activity</p>
                    <p className="text-sm text-white font-medium">{agent.lastActivity}</p>
                  </div>
                </div>

                <div className="p-4 rounded-xl glass-card border border-indigo-500/10">
                  <p className="text-xs text-indigo-400 mb-1 flex items-center gap-1 uppercase tracking-wider">
                    <BrainCircuit className="w-3 h-3" /> Agent Reasoning
                  </p>
                  <p className="text-sm text-slate-300 leading-relaxed italic">
                    "{agent.reasoning}"
                  </p>
                </div>
              </div>
            </GradientCard>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
