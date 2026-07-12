"use client";

import { motion } from "framer-motion";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

interface AgentChatBubbleProps {
  agentName: string;
  message: string;
  role: "agent" | "human";
  avatar: string;
  delay?: number;
}

export function AgentChatBubble({ agentName, message, role, avatar, delay = 0 }: AgentChatBubbleProps) {
  const isHuman = role === "human";
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.3, delay }}
      className={cn(
        "flex w-full gap-4 items-end",
        isHuman ? "flex-row-reverse" : "flex-row"
      )}
    >
      <Avatar className={cn(
        "w-8 h-8 border-2 shadow-lg",
        isHuman ? "border-indigo-500" : "border-cyan-500"
      )}>
        <AvatarFallback>{agentName.charAt(0)}</AvatarFallback>
        <AvatarImage src={avatar} />
      </Avatar>

      <div className={cn(
        "flex flex-col gap-1 max-w-[80%]",
        isHuman ? "items-end" : "items-start"
      )}>
        <span className="text-xs text-slate-400 font-medium px-1">
          {agentName}
        </span>
        <div className={cn(
          "px-4 py-2.5 rounded-2xl text-sm relative",
          isHuman 
            ? "bg-indigo-500 text-white rounded-br-sm shadow-[0_4px_20px_rgba(79,70,229,0.2)]" 
            : "glass-card text-slate-200 rounded-bl-sm border-white/10"
        )}>
          {message}
        </div>
      </div>
    </motion.div>
  );
}
