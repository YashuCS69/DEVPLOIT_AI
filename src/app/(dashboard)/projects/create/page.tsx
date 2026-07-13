"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FolderPlus, 
  Calendar, 
  DollarSign, 
  AlignLeft, 
  Flag,
  ArrowRight,
  CheckCircle2,
  Bot,
  Sparkles
} from "lucide-react";
import { GradientCard } from "@/components/shared/GradientCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useRouter } from "next/navigation";
import { useAppStore } from "@/lib/mock-data";

export default function CreateProjectPage() {
  const router = useRouter();
  const addProject = useAppStore((s) => s.addProject);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [deadline, setDeadline] = useState("");
  const [budget, setBudget] = useState("");
  const [priority, setPriority] = useState<"High" | "Medium" | "Low">("High");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    setTimeout(() => {
      addProject({
        name,
        description,
        deadline,
        budget: Number(budget),
        priority,
      });
      
      setIsSubmitting(false);
      setIsSuccess(true);
      
      setTimeout(() => {
        router.push("/projects");
      }, 2500);
    }, 1500);
  };

  return (
    <div className="max-w-3xl mx-auto py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Create New Project</h1>
        <p className="text-slate-400">Initialize a new project and assign AI agents to handle the workflow.</p>
      </div>

      <AnimatePresence mode="wait">
        {!isSuccess ? (
          <motion.div
            key="form"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
          >
            <GradientCard hoverEffect={false}>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">Project Name</label>
                  <div className="relative">
                    <FolderPlus className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                    <Input 
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Authentication Module"
                      className="pl-10 bg-slate-900/50 border-white/10 text-white focus-visible:ring-indigo-500"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">Description</label>
                  <div className="relative flex">
                    <AlignLeft className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
                    <textarea 
                      required
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Briefly describe the project goals..."
                      className="w-full min-h-[100px] pl-10 pr-4 py-2 bg-slate-900/50 border border-white/10 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm resize-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300">Deadline</label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                      <Input 
                        type="date"
                        required
                        value={deadline}
                        onChange={(e) => setDeadline(e.target.value)}
                        className="pl-10 bg-slate-900/50 border-white/10 text-white focus-visible:ring-indigo-500 [color-scheme:dark]"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300">Budget ($)</label>
                    <div className="relative">
                      <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                      <Input 
                        type="number"
                        required
                        value={budget}
                        onChange={(e) => setBudget(e.target.value)}
                        placeholder="50000"
                        className="pl-10 bg-slate-900/50 border-white/10 text-white focus-visible:ring-indigo-500"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">Priority</label>
                  <div className="relative">
                    <Flag className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                    <select 
                      value={priority}
                      onChange={(e) => setPriority(e.target.value as "High" | "Medium" | "Low")}
                      className="w-full h-10 pl-10 pr-4 bg-slate-900/50 border border-white/10 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm appearance-none"
                    >
                      <option value="High">High Priority</option>
                      <option value="Medium">Medium Priority</option>
                      <option value="Low">Low Priority</option>
                    </select>
                  </div>
                </div>

                <div className="pt-4 flex justify-end">
                  <Button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="bg-indigo-500 hover:bg-indigo-600 text-white px-8 group relative overflow-hidden cursor-pointer"
                  >
                    <span className={isSubmitting ? "opacity-0" : "opacity-100 flex items-center"}>
                      Initialize Workflow
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </span>
                    {isSubmitting && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      </div>
                    )}
                  </Button>
                </div>
              </form>
            </GradientCard>
          </motion.div>
        ) : (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center py-20"
          >
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", damping: 15 }}
              className="w-24 h-24 rounded-full bg-green-500/20 flex items-center justify-center mb-6 relative"
            >
              <motion.div 
                initial={{ rotate: 0 }}
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full border-4 border-green-500/30 border-t-green-500"
              />
              <CheckCircle2 className="w-12 h-12 text-green-400 relative z-10" />
            </motion.div>
            <h2 className="text-2xl font-bold text-white mb-2">Workflow Started</h2>
            <p className="text-slate-400 text-center max-w-md mb-6">
              <span className="text-white font-medium">{name}</span> has been created. 
              The PM Agent has been assigned and is analyzing requirements.
            </p>
            <div className="flex gap-3">
              {["PM Agent assigned", "Analyzing scope", "Estimating timeline"].map((step, i) => (
                <motion.div
                  key={step}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + i * 0.3 }}
                  className="flex items-center gap-2 px-3 py-1.5 bg-indigo-500/10 text-indigo-400 rounded-full text-xs font-medium border border-indigo-500/20"
                >
                  <Bot className="w-3.5 h-3.5" />
                  {step}
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
