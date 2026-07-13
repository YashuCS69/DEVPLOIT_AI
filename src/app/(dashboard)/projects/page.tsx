"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FolderKanban, 
  Search, 
  Filter, 
  Plus, 
  MoreHorizontal,
  Calendar,
  DollarSign,
  Bot
} from "lucide-react";
import { GradientCard } from "@/components/shared/GradientCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { mockProjects, Project } from "@/lib/mock-data";

export default function ProjectsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  
  // Dynamic filtering
  const filteredProjects = mockProjects.filter((project: Project) => {
    const matchesSearch = project.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          project.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "All" || project.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6 pb-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Projects</h1>
          <p className="text-slate-400">Manage all your AI-driven software projects.</p>
        </div>
        <Link href="/projects/create">
          <Button className="bg-indigo-500 hover:bg-indigo-600 text-white shadow-[0_0_20px_rgba(79,70,229,0.3)]">
            <Plus className="w-4 h-4 mr-2" />
            New Project
          </Button>
        </Link>
      </div>

      {/* Dynamic Controls */}
      <GradientCard hoverEffect={false} className="mb-8">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <Input 
              type="text" 
              placeholder="Search projects by name or description..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-slate-900/50 border-white/10 text-white focus-visible:ring-indigo-500 w-full"
            />
          </div>
          
          <div className="flex gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0 no-scrollbar">
            {["All", "Active", "Pending", "At Risk", "Completed"].map(status => (
              <Button 
                key={status}
                variant="outline" 
                size="sm"
                onClick={() => setStatusFilter(status)}
                className={`whitespace-nowrap border-white/10 ${
                  statusFilter === status 
                    ? "bg-indigo-500/20 text-indigo-400 border-indigo-500/30" 
                    : "text-slate-400 hover:text-white bg-slate-900/50 hover:bg-white/5"
                }`}
              >
                {status}
              </Button>
            ))}
            <Button variant="outline" size="sm" className="border-white/10 text-slate-400 bg-slate-900/50 hover:bg-white/5 hover:text-white ml-2">
              <Filter className="w-4 h-4 mr-2" /> Filter
            </Button>
          </div>
        </div>
      </GradientCard>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AnimatePresence>
          {filteredProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2, delay: idx * 0.05 }}
            >
              <GradientCard className="h-full flex flex-col cursor-pointer group" gradient="from-indigo-500/5 via-slate-900/50 to-slate-900">
                <Link href={`/projects/${project.id}`} className="flex flex-col h-full">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center border border-white/5 group-hover:border-indigo-500/30 group-hover:bg-indigo-500/10 transition-colors">
                        <FolderKanban className="w-5 h-5 text-indigo-400" />
                      </div>
                      <div>
                        <h3 className="font-bold text-lg text-white group-hover:text-indigo-300 transition-colors">{project.name}</h3>
                        <p className="text-sm text-slate-400 line-clamp-1">{project.description}</p>
                      </div>
                    </div>
                    <Button variant="ghost" size="icon" className="text-slate-500 hover:text-white -mr-2 -mt-2">
                      <MoreHorizontal className="w-5 h-5" />
                    </Button>
                  </div>
                  
                  <div className="mt-auto space-y-4">
                    <div className="flex items-center justify-between text-sm">
                      <Badge className={
                        project.status === 'Active' ? 'bg-green-500/10 text-green-400 border-green-500/20' : 
                        project.status === 'At Risk' ? 'bg-red-500/10 text-red-400 border-red-500/20' : 
                        project.status === 'Pending' ? 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20' : 
                        'bg-slate-500/10 text-slate-400 border-slate-500/20'
                      }>
                        {project.status}
                      </Badge>
                      <Badge variant="outline" className="border-white/10 text-slate-400">
                        {project.priority} Priority
                      </Badge>
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex justify-between text-xs font-medium text-slate-400">
                        <span>Progress</span>
                        <span className="text-white">{project.progress}%</span>
                      </div>
                      <Progress 
                        value={project.progress} 
                        className="h-1.5 bg-slate-800" 
                        indicatorClassName={
                          project.progress === 100 ? "bg-green-500" : "bg-gradient-to-r from-indigo-500 to-cyan-400"
                        }
                      />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-2 pt-4 border-t border-white/5">
                      <div className="flex items-center gap-2 text-xs text-slate-400">
                        <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                        Due {project.deadline}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-slate-400 justify-end">
                        <DollarSign className="w-3.5 h-3.5 text-cyan-400" />
                        ${project.spent.toLocaleString()} / ${project.budget.toLocaleString()}
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2 pt-2 text-xs text-slate-500">
                      <Bot className="w-3.5 h-3.5 text-green-400" />
                      {project.agents.length} AI Agents Assigned
                    </div>
                  </div>
                </Link>
              </GradientCard>
            </motion.div>
          ))}
        </AnimatePresence>
        
        {filteredProjects.length === 0 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="col-span-1 lg:col-span-2 py-12 flex flex-col items-center justify-center text-center"
          >
            <div className="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center mb-4">
              <FolderKanban className="w-8 h-8 text-slate-500" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">No projects found</h3>
            <p className="text-slate-400">We couldn't find any projects matching your filters.</p>
            <Button 
              onClick={() => { setSearchQuery(""); setStatusFilter("All"); }}
              variant="outline" 
              className="mt-4 border-white/10 text-white"
            >
              Clear Filters
            </Button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
