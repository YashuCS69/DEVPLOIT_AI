"use client";

import { motion } from "framer-motion";
import { 
  FolderPlus, 
  BrainCircuit, 
  Code, 
  AlertTriangle, 
  CheckCircle2, 
  GitBranch, 
  MessageSquare as Slack, 
  Calendar,
  Activity
} from "lucide-react";
import { GradientCard } from "@/components/shared/GradientCard";
import { cn } from "@/lib/utils";

const timelineEvents = [
  { id: 1, title: "Project Created", desc: "Authentication Module initialized in DevPilot AI.", time: "09:00 AM", icon: FolderPlus, color: "indigo" },
  { id: 2, title: "PM Analysis", desc: "PM Agent analyzed requirements and broke down into 14 sub-tasks.", time: "09:05 AM", icon: BrainCircuit, color: "cyan" },
  { id: 3, title: "Engineering Estimation", desc: "Engineering Agent estimated 6 days of work across 4 developers.", time: "09:12 AM", icon: Code, color: "indigo" },
  { id: 4, title: "Finance Conflict", desc: "Budget exceeded by $2,400 based on resource allocation.", time: "09:15 AM", icon: AlertTriangle, color: "orange" },
  { id: 5, title: "Notion Approval", desc: "Human approved budget override in Notion.", time: "10:30 AM", icon: CheckCircle2, color: "green" },
  { id: 6, title: "GitHub Issue Created", desc: "Engineering Agent generated repository and 14 issues.", time: "10:32 AM", icon: GitBranch, color: "slate" },
  { id: 7, title: "Slack Notification", desc: "Notified #engineering channel about new assignments.", time: "10:35 AM", icon: Slack, color: "cyan" },
  { id: 8, title: "Calendar Scheduled", desc: "Sync meeting scheduled for tomorrow at 10 AM.", time: "10:40 AM", icon: Calendar, color: "indigo" }
];

export default function TimelinePage() {
  return (
    <div className="space-y-6 pb-20 max-w-4xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Activity Timeline</h1>
          <p className="text-slate-400">Global ledger of all AI agent interactions and workflows.</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-indigo-500/10 text-indigo-400 rounded-full border border-indigo-500/20 text-sm font-medium">
          <Activity className="w-4 h-4" />
          Live Tracking Active
        </div>
      </div>

      <div className="relative">
        {/* Main Timeline Line */}
        <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-indigo-500 via-cyan-400 to-transparent -translate-x-1/2 opacity-20 rounded-full" />

        <div className="space-y-12 relative z-10">
          {timelineEvents.map((event, index) => {
            const isEven = index % 2 === 0;
            
            return (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, type: "spring" }}
                className={cn(
                  "flex flex-col md:flex-row items-center gap-8 w-full",
                  isEven ? "md:flex-row" : "md:flex-row-reverse"
                )}
              >
                {/* Desktop Empty Space */}
                <div className="hidden md:block md:w-1/2" />

                {/* Timeline Icon */}
                <div className="absolute left-8 md:left-1/2 -translate-x-1/2 flex items-center justify-center">
                  <div className={cn(
                    "w-12 h-12 rounded-full border-4 border-slate-950 flex items-center justify-center relative shadow-xl shadow-black/50 z-20",
                    event.color === 'indigo' ? "bg-indigo-500 text-white" :
                    event.color === 'cyan' ? "bg-cyan-500 text-white" :
                    event.color === 'green' ? "bg-green-500 text-white" :
                    event.color === 'orange' ? "bg-orange-500 text-white" :
                    "bg-slate-700 text-white"
                  )}>
                    <event.icon className="w-5 h-5" />
                  </div>
                </div>

                {/* Content Card */}
                <div className="w-full md:w-1/2 pl-24 md:pl-0">
                  <GradientCard hoverEffect={false} className={cn(
                    "relative",
                    isEven ? "md:mr-12" : "md:ml-12"
                  )}>
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-lg font-bold text-white">{event.title}</h3>
                      <span className="text-xs text-slate-400 whitespace-nowrap ml-4 font-mono">{event.time}</span>
                    </div>
                    <p className="text-sm text-slate-300">{event.desc}</p>
                  </GradientCard>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </div>
  );
}
