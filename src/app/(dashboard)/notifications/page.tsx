"use client";

import { motion } from "framer-motion";
import { 
  Bell, 
  CheckCircle2, 
  AlertTriangle, 
  GitBranch, 
  Settings,
  X
} from "lucide-react";
import { GradientCard } from "@/components/shared/GradientCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const notifications = [
  { id: 1, title: "Approval Required", desc: "Finance Agent requested budget override for Payment Gateway.", time: "10 mins ago", icon: AlertTriangle, color: "orange", unread: true },
  { id: 2, title: "Workflow Completed", desc: "Authentication Module deployed to staging environment successfully.", time: "1 hour ago", icon: CheckCircle2, color: "green", unread: true },
  { id: 3, title: "Issue Created", desc: "Engineering Agent created 14 new issues in the GitHub repository.", time: "2 hours ago", icon: GitBranch, color: "slate", unread: false },
  { id: 4, title: "Budget Warning", desc: "Inventory System project has consumed 95% of its allocated budget.", time: "5 hours ago", icon: AlertTriangle, color: "red", unread: false },
  { id: 5, title: "System Update", desc: "DevPilot AI core engine updated to v2.4.0. Performance improved.", time: "1 day ago", icon: Settings, color: "indigo", unread: false },
];

export default function NotificationsPage() {
  return (
    <div className="space-y-6 pb-20 max-w-3xl mx-auto">
      <div className="flex items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Notifications</h1>
          <p className="text-slate-400">Real-time alerts from your autonomous agents.</p>
        </div>
        <Button variant="outline" className="border-white/10 text-slate-300 hover:bg-white/5 bg-transparent">
          <CheckCircle2 className="w-4 h-4 mr-2" /> Mark all as read
        </Button>
      </div>

      <div className="space-y-4">
        {notifications.map((notification, idx) => (
          <motion.div
            key={notification.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
          >
            <GradientCard hoverEffect={false} className={notification.unread ? "border border-indigo-500/50" : ""}>
              <div className="flex gap-4 p-2">
                <div className="relative">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center bg-${notification.color}-500/20 text-${notification.color}-400`}>
                    <notification.icon className="w-6 h-6" />
                  </div>
                  {notification.unread && (
                    <div className="absolute top-0 right-0 w-3 h-3 bg-indigo-500 rounded-full border-2 border-slate-900" />
                  )}
                </div>
                
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className={`font-semibold text-base ${notification.unread ? "text-white" : "text-slate-300"}`}>
                      {notification.title}
                    </h3>
                    <span className="text-xs text-slate-500 whitespace-nowrap">{notification.time}</span>
                  </div>
                  <p className="text-sm text-slate-400 mb-3">{notification.desc}</p>
                  
                  {notification.unread && (
                    <div className="flex gap-2">
                      <Button size="sm" className="h-8 bg-indigo-500 hover:bg-indigo-600 text-white text-xs">
                        Take Action
                      </Button>
                      <Button size="sm" variant="ghost" className="h-8 text-slate-400 hover:text-white text-xs">
                        Dismiss
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </GradientCard>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
