"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  FolderKanban, 
  Bot, 
  CheckSquare, 
  ActivitySquare, 
  Bell, 
  Settings,
  TerminalSquare
} from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const navItems = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Projects", href: "/projects", icon: FolderKanban },
  { name: "AI Agents", href: "/agents", icon: Bot },
  { name: "Workflows", href: "/workflows", icon: TerminalSquare },
  { name: "Approvals", href: "/approvals", icon: CheckSquare },
  { name: "Timeline", href: "/timeline", icon: ActivitySquare },
  { name: "Notifications", href: "/notifications", icon: Bell },
  { name: "Settings", href: "/settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 flex-shrink-0 glass-card hidden md:flex flex-col h-screen sticky top-0 left-0 border-r border-white/5 z-40">
      <div className="p-6 flex items-center gap-3 border-b border-white/5">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-indigo-500/20">
          <Bot className="w-5 h-5 text-white" />
        </div>
        <span className="font-bold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
          DevPilot <span className="text-indigo-400">AI</span>
        </span>
      </div>
      
      <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-2 no-scrollbar">
        {navItems.map((item) => {
          const isActive = pathname.startsWith(item.href);
          const Icon = item.icon;
          
          return (
            <Link key={item.name} href={item.href} className="block">
              <motion.div
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.98 }}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 relative group overflow-hidden",
                  isActive 
                    ? "text-white font-medium" 
                    : "text-slate-400 hover:text-white"
                )}
              >
                {isActive && (
                  <motion.div
                    layoutId="sidebar-active"
                    className="absolute inset-0 bg-indigo-500/10 border border-indigo-500/20 rounded-xl"
                    initial={false}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                
                {isActive && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-indigo-500 rounded-r-full" />
                )}

                <Icon className={cn(
                  "w-5 h-5 relative z-10 transition-colors", 
                  isActive ? "text-indigo-400" : "group-hover:text-indigo-400"
                )} />
                <span className="relative z-10">{item.name}</span>
              </motion.div>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 mt-auto border-t border-white/5">
        <div className="glass p-4 rounded-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 blur-3xl rounded-full" />
          <h4 className="text-sm font-semibold text-white mb-1 relative z-10">AI Copilot Active</h4>
          <p className="text-xs text-slate-400 relative z-10">95% Success Rate</p>
          <div className="mt-3 flex gap-1 relative z-10">
            <div className="h-1 flex-1 bg-green-500/20 rounded-full overflow-hidden">
              <div className="h-full bg-green-500 w-[95%]" />
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
