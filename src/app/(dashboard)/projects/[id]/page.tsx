"use client";

import { motion } from "framer-motion";
import { GradientCard } from "@/components/shared/GradientCard";
import { AgentChatBubble } from "@/components/shared/AgentChatBubble";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Bot, 
  Calendar, 
  DollarSign, 
  AlertTriangle,
  CheckCircle2,
  Clock,
  ArrowRight
} from "lucide-react";
import { mockProjects } from "@/lib/mock-data";

export default function ProjectDetailsPage() {
  const project = mockProjects[0]; // Just grab the first mock project for the prototype

  return (
    <div className="space-y-6 pb-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-3xl font-bold text-white">{project.name}</h1>
            <Badge className="bg-green-500/10 text-green-400 border-green-500/20">{project.status}</Badge>
          </div>
          <p className="text-slate-400">{project.description}</p>
        </div>
        <div className="flex gap-3">
          <Badge variant="outline" className="border-indigo-500/30 text-indigo-300 py-1.5 px-3">
            <AlertTriangle className="w-3.5 h-3.5 mr-2" />
            Risk Level: Low
          </Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Overview */}
        <div className="lg:col-span-2 space-y-6">
          <GradientCard>
            <h3 className="text-lg font-semibold text-white mb-6">Progress Overview</h3>
            <div className="flex justify-between text-sm mb-2 text-slate-300">
              <span>Overall Completion</span>
              <span className="font-medium text-white">{project.progress}%</span>
            </div>
            <Progress value={project.progress} className="h-3 bg-slate-800" indicatorClassName="bg-gradient-to-r from-indigo-500 to-cyan-400" />
            
            <div className="grid grid-cols-3 gap-4 mt-8">
              <div className="p-4 rounded-xl bg-slate-900/50 border border-white/5">
                <p className="text-sm text-slate-400 mb-1">Timeline</p>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-indigo-400" />
                  <span className="text-white font-medium text-sm">Due {project.deadline}</span>
                </div>
              </div>
              <div className="p-4 rounded-xl bg-slate-900/50 border border-white/5">
                <p className="text-sm text-slate-400 mb-1">Budget Spent</p>
                <div className="flex items-center gap-2">
                  <DollarSign className="w-4 h-4 text-cyan-400" />
                  <span className="text-white font-medium text-sm">${project.spent.toLocaleString()} / ${project.budget.toLocaleString()}</span>
                </div>
              </div>
              <div className="p-4 rounded-xl bg-slate-900/50 border border-white/5">
                <p className="text-sm text-slate-400 mb-1">Active Agents</p>
                <div className="flex items-center gap-2">
                  <Bot className="w-4 h-4 text-green-400" />
                  <span className="text-white font-medium text-sm">{project.agents.length} Assigned</span>
                </div>
              </div>
            </div>
          </GradientCard>

          <GradientCard>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-white">Agent Communication Log</h3>
              <Badge variant="outline" className="border-white/10 text-slate-400">Live</Badge>
            </div>
            
            <div className="space-y-6">
              <AgentChatBubble 
                agentName="PM Agent" 
                role="agent" 
                avatar="https://github.com/shadcn.png" 
                message="We need 4 developers to meet the deadline for the Authentication Module."
              />
              <AgentChatBubble 
                agentName="Engineering Agent" 
                role="agent" 
                avatar="https://github.com/shadcn.png" 
                message="Based on the complexity, I estimate 6 days of work. We have the capacity."
                delay={0.2}
              />
              <AgentChatBubble 
                agentName="Finance Agent" 
                role="agent" 
                avatar="https://github.com/shadcn.png" 
                message="Warning: Adding 4 developers for 6 days exceeds the current sprint budget by $2,400."
                delay={0.4}
              />
              <AgentChatBubble 
                agentName="PM Agent" 
                role="agent" 
                avatar="https://github.com/shadcn.png" 
                message="Requesting human approval for budget override."
                delay={0.6}
              />
              <AgentChatBubble 
                agentName="Yash (Human)" 
                role="human" 
                avatar="https://github.com/shadcn.png" 
                message="Approved. Let's get this shipped on time."
                delay={0.8}
              />
            </div>
          </GradientCard>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <GradientCard>
            <h3 className="text-lg font-semibold text-white mb-4">Assigned Agents</h3>
            <div className="space-y-4">
              {['Project Manager', 'Lead Engineer', 'Security Audit'].map((role, i) => (
                <div key={i} className="flex items-center gap-3 p-3 rounded-lg border border-white/5 bg-slate-900/30">
                  <div className="w-10 h-10 rounded-full bg-indigo-500/20 flex items-center justify-center">
                    <Bot className="w-5 h-5 text-indigo-400" />
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-white">Agent_{104 + i}</h4>
                    <p className="text-xs text-slate-400">{role}</p>
                  </div>
                </div>
              ))}
            </div>
          </GradientCard>

          <GradientCard>
            <h3 className="text-lg font-semibold text-white mb-4">Task Breakdown</h3>
            <div className="space-y-3 relative">
              <div className="absolute left-[11px] top-4 bottom-4 w-px bg-white/10" />
              {[
                { name: "Requirements Analysis", status: "done", icon: CheckCircle2, color: "text-green-400" },
                { name: "Architecture Design", status: "done", icon: CheckCircle2, color: "text-green-400" },
                { name: "API Implementation", status: "active", icon: Clock, color: "text-indigo-400" },
                { name: "Security Audit", status: "pending", icon: Clock, color: "text-slate-500" },
              ].map((task, i) => (
                <div key={i} className="flex items-center gap-3 relative z-10 pl-1">
                  <div className="w-5 h-5 rounded-full bg-slate-900 flex items-center justify-center">
                    <task.icon className={`w-4 h-4 ${task.color}`} />
                  </div>
                  <span className={task.status === "pending" ? "text-slate-400 text-sm" : "text-slate-200 text-sm"}>
                    {task.name}
                  </span>
                </div>
              ))}
            </div>
          </GradientCard>
        </div>
      </div>
    </div>
  );
}
