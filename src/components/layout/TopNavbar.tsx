"use client";

import { Bell, Search, Menu } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function TopNavbar() {
  return (
    <header className="h-16 border-b border-white/5 glass sticky top-0 z-30 flex items-center justify-between px-6">
      <div className="flex items-center gap-4 flex-1">
        <Button variant="ghost" size="icon" className="md:hidden">
          <Menu className="w-5 h-5 text-slate-400" />
        </Button>
        <div className="relative max-w-md w-full hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <Input 
            type="text" 
            placeholder="Search projects, agents, workflows..." 
            className="pl-10 bg-slate-900/50 border-white/10 focus-visible:ring-indigo-500 rounded-full text-sm h-10 w-full"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" className="relative text-slate-400 hover:text-white rounded-full">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2.5 w-2 h-2 bg-indigo-500 rounded-full border-2 border-slate-900" />
        </Button>
        
        <div className="h-6 w-px bg-white/10 mx-2" />
        
        <div className="flex items-center gap-3">
          <div className="hidden md:flex flex-col items-end">
            <span className="text-sm font-medium text-white">Yash Gupta</span>
            <span className="text-xs text-slate-400">Admin</span>
          </div>
          <Avatar className="h-9 w-9 border border-white/10">
            <AvatarImage src="https://github.com/shadcn.png" />
            <AvatarFallback>YG</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  );
}
