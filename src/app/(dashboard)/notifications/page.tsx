"use client";

import { motion, AnimatePresence } from "framer-motion";
import { 
  Bell, 
  CheckCircle2, 
  AlertTriangle, 
  GitBranch, 
  Settings,
  X,
  Info,
  XCircle,
  Sparkles
} from "lucide-react";
import { GradientCard } from "@/components/shared/GradientCard";
import { Button } from "@/components/ui/button";
import { useAppStore, Notification } from "@/lib/mock-data";

const iconMap = {
  warning: AlertTriangle,
  success: CheckCircle2,
  info: Info,
  error: XCircle,
};

const colorMap = {
  warning: { bg: "bg-orange-500/20", text: "text-orange-400" },
  success: { bg: "bg-green-500/20", text: "text-green-400" },
  info: { bg: "bg-indigo-500/20", text: "text-indigo-400" },
  error: { bg: "bg-red-500/20", text: "text-red-400" },
};

export default function NotificationsPage() {
  const notifications = useAppStore((s) => s.notifications);
  const markAllRead = useAppStore((s) => s.markAllRead);
  const dismissNotification = useAppStore((s) => s.dismissNotification);

  const unreadCount = notifications.filter((n) => n.unread).length;

  return (
    <div className="space-y-6 pb-20 max-w-3xl mx-auto">
      <div className="flex items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Notifications</h1>
          <p className="text-slate-400">
            Real-time alerts from your autonomous agents. 
            {unreadCount > 0 && (
              <span className="text-indigo-400 ml-1 font-medium">{unreadCount} unread</span>
            )}
          </p>
        </div>
        {unreadCount > 0 && (
          <Button 
            variant="outline" 
            onClick={markAllRead}
            className="border-white/10 text-slate-300 hover:bg-white/5 bg-transparent cursor-pointer"
          >
            <CheckCircle2 className="w-4 h-4 mr-2" /> Mark all as read
          </Button>
        )}
      </div>

      {notifications.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center justify-center py-20 text-center"
        >
          <div className="w-16 h-16 rounded-full bg-indigo-500/10 flex items-center justify-center mb-4">
            <Sparkles className="w-8 h-8 text-indigo-400" />
          </div>
          <h3 className="text-xl font-semibold text-white mb-2">Inbox Zero</h3>
          <p className="text-slate-400 max-w-sm">No notifications to show. Your AI agents will alert you when something needs attention.</p>
        </motion.div>
      ) : (
        <div className="space-y-4">
          <AnimatePresence>
            {notifications.map((notification, idx) => {
              const Icon = iconMap[notification.type] || Info;
              const colors = colorMap[notification.type] || colorMap.info;
              
              return (
                <motion.div
                  key={notification.id}
                  layout
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 100, height: 0, marginBottom: 0 }}
                  transition={{ delay: idx * 0.03, type: "spring", damping: 20 }}
                >
                  <GradientCard hoverEffect={false} className={notification.unread ? "border border-indigo-500/30" : ""}>
                    <div className="flex gap-4 p-2">
                      <div className="relative flex-shrink-0">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center ${colors.bg} ${colors.text}`}>
                          <Icon className="w-6 h-6" />
                        </div>
                        {notification.unread && (
                          <div className="absolute top-0 right-0 w-3 h-3 bg-indigo-500 rounded-full border-2 border-slate-900 animate-pulse" />
                        )}
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start mb-1">
                          <h3 className={`font-semibold text-base ${notification.unread ? "text-white" : "text-slate-300"}`}>
                            {notification.title}
                          </h3>
                          <div className="flex items-center gap-2 flex-shrink-0 ml-4">
                            <span className="text-xs text-slate-500 whitespace-nowrap">{notification.time}</span>
                            <button 
                              onClick={() => dismissNotification(notification.id)}
                              className="text-slate-600 hover:text-slate-300 transition-colors cursor-pointer"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                        <p className="text-sm text-slate-400 mb-3">{notification.desc}</p>
                        
                        {notification.unread && (
                          <div className="flex gap-2">
                            <Button size="sm" className="h-8 bg-indigo-500 hover:bg-indigo-600 text-white text-xs cursor-pointer">
                              Take Action
                            </Button>
                            <Button 
                              size="sm" 
                              variant="ghost" 
                              onClick={() => dismissNotification(notification.id)}
                              className="h-8 text-slate-400 hover:text-white text-xs cursor-pointer"
                            >
                              Dismiss
                            </Button>
                          </div>
                        )}
                      </div>
                    </div>
                  </GradientCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
