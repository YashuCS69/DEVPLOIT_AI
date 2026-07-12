"use client";

import { motion } from "framer-motion";
import { 
  Target, 
  BrainCircuit, 
  Bot, 
  LineChart, 
  User, 
  GitBranch, 
  MessageSquare as Slack, 
  Calendar, 
  CheckCircle2,
  Activity
} from "lucide-react";
import { GradientCard } from "@/components/shared/GradientCard";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const workflowNodes = [
  { id: "ceo", label: "CEO Goal", icon: Target, status: "completed", desc: "Launch new Auth module" },
  { id: "pm", label: "PM Agent", icon: BrainCircuit, status: "completed", desc: "Analyzed requirements" },
  { id: "eng", label: "Eng Agent", icon: Bot, status: "active", desc: "Generating API schemas" },
  { id: "fin", label: "Finance Agent", icon: LineChart, status: "pending", desc: "Awaiting budget estimation" },
  { id: "human", label: "Human Approval", icon: User, status: "pending", desc: "Final sign-off required" },
  { id: "git", label: "GitHub", icon: GitBranch, status: "pending", desc: "Create PRs & Issues" },
  { id: "slack", label: "Slack", icon: Slack, status: "pending", desc: "Notify team channels" },
  { id: "cal", label: "Calendar", icon: Calendar, status: "pending", desc: "Schedule sync meetings" },
  { id: "done", label: "Completed", icon: CheckCircle2, status: "pending", desc: "Workflow finished" },
];

export default function WorkflowsPage() {
  return (
    <div className="space-y-6 pb-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Workflow Orchestration</h1>
          <p className="text-slate-400">Live visualization of multi-agent collaboration.</p>
        </div>
        <Badge variant="outline" className="border-indigo-500/30 text-indigo-400 py-1.5 px-4 bg-indigo-500/10">
          <Activity className="w-4 h-4 mr-2" />
          Active Run: WF-2940
        </Badge>
      </div>

      <GradientCard className="p-8 overflow-hidden min-h-[500px] flex items-center relative">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1E293B_1px,transparent_1px),linear-gradient(to_bottom,#1E293B_1px,transparent_1px)] bg-[size:40px_40px] opacity-20" />
        
        <div className="w-full overflow-x-auto pb-8 pt-4 no-scrollbar">
          <div className="flex items-center min-w-max px-4 relative">
            
            {/* Animated Connector Line Base */}
            <div className="absolute top-[48px] left-16 right-16 h-1 bg-slate-800 rounded-full" />
            
            {/* Active Animated Line */}
            <motion.div 
              className="absolute top-[48px] left-16 h-1 bg-gradient-to-r from-indigo-500 to-cyan-400 rounded-full"
              initial={{ width: "0%" }}
              animate={{ width: "25%" }} // Reaches the active node (index 2 / 8) approx
              transition={{ duration: 2, ease: "easeInOut" }}
            />

            {workflowNodes.map((node, index) => {
              const isCompleted = node.status === "completed";
              const isActive = node.status === "active";
              
              return (
                <div key={node.id} className="relative flex flex-col items-center group w-40">
                  
                  {/* Node Connector Point */}
                  <div className="h-10 w-full relative">
                    {index < workflowNodes.length - 1 && (
                      <div className="absolute top-1/2 left-1/2 w-full h-1" />
                    )}
                  </div>

                  {/* Node Icon */}
                  <motion.div 
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: index * 0.1, type: "spring" }}
                    className={cn(
                      "w-16 h-16 rounded-2xl flex items-center justify-center relative z-10 transition-all duration-300",
                      isCompleted ? "bg-indigo-500 text-white shadow-[0_0_20px_rgba(79,70,229,0.4)]" :
                      isActive ? "bg-cyan-500 text-white shadow-[0_0_30px_rgba(6,182,212,0.6)] border-2 border-white" :
                      "bg-slate-800 text-slate-500 border border-slate-700"
                    )}
                  >
                    {isActive && (
                      <div className="absolute inset-0 rounded-2xl border border-cyan-400 animate-ping opacity-50" />
                    )}
                    <node.icon className="w-7 h-7" />
                  </motion.div>

                  {/* Node Label */}
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 + 0.2 }}
                    className="mt-6 text-center"
                  >
                    <h4 className={cn(
                      "font-semibold text-sm mb-1",
                      isCompleted ? "text-white" :
                      isActive ? "text-cyan-400" :
                      "text-slate-500"
                    )}>
                      {node.label}
                    </h4>
                    <p className="text-[11px] text-slate-500 px-2 line-clamp-2">
                      {node.desc}
                    </p>
                  </motion.div>

                </div>
              )
            })}
          </div>
        </div>
      </GradientCard>
    </div>
  );
}
