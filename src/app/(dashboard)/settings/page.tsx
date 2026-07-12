"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { 
  Building2, 
  Key, 
  GitBranch, 
  MessageSquare as Slack, 
  Calendar, 
  UserCircle,
  CheckCircle2,
  Settings2
} from "lucide-react";
import { GradientCard } from "@/components/shared/GradientCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("integrations");

  const tabs = [
    { id: "profile", label: "Company Profile", icon: Building2 },
    { id: "integrations", label: "Integrations", icon: Settings2 },
    { id: "api", label: "API Keys", icon: Key },
    { id: "preferences", label: "Preferences", icon: UserCircle },
  ];

  return (
    <div className="space-y-6 pb-20 max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Settings</h1>
        <p className="text-slate-400">Manage your workspace, agents, and external integrations.</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Settings Sidebar */}
        <div className="w-full lg:w-64 space-y-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-left ${
                activeTab === tab.id 
                  ? "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20" 
                  : "text-slate-400 hover:text-white hover:bg-white/5 border border-transparent"
              }`}
            >
              <tab.icon className="w-5 h-5" />
              <span className="font-medium text-sm">{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Settings Content */}
        <div className="flex-1">
          {activeTab === "integrations" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <GradientCard hoverEffect={false}>
                <h3 className="text-lg font-semibold text-white mb-6">Connected Integrations</h3>
                
                <div className="space-y-4">
                  {/* GitHub Integration */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-5 rounded-xl bg-slate-900/50 border border-white/5">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center text-white">
                        <GitBranch className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-medium text-white">GitHub</h4>
                          <Badge className="bg-green-500/10 text-green-400 border-green-500/20">Connected</Badge>
                        </div>
                        <p className="text-sm text-slate-400">Allow agents to create issues and pull requests.</p>
                      </div>
                    </div>
                    <Button variant="outline" className="border-slate-700 text-slate-300">Configure</Button>
                  </div>

                  {/* Slack Integration */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-5 rounded-xl bg-slate-900/50 border border-white/5">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-[#E01E5A]/20 flex items-center justify-center text-[#E01E5A]">
                        <Slack className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-medium text-white">Slack</h4>
                          <Badge className="bg-green-500/10 text-green-400 border-green-500/20">Connected</Badge>
                        </div>
                        <p className="text-sm text-slate-400">Send notifications and agent messages to channels.</p>
                      </div>
                    </div>
                    <Button variant="outline" className="border-slate-700 text-slate-300">Configure</Button>
                  </div>

                  {/* Notion Integration */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-5 rounded-xl bg-slate-900/50 border border-white/5">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-slate-200 flex items-center justify-center text-slate-900 font-bold font-serif text-xl">
                        N
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-medium text-white">Notion</h4>
                          <Badge className="bg-green-500/10 text-green-400 border-green-500/20">Connected</Badge>
                        </div>
                        <p className="text-sm text-slate-400">Sync documentation and manage human approvals.</p>
                      </div>
                    </div>
                    <Button variant="outline" className="border-slate-700 text-slate-300">Configure</Button>
                  </div>

                  {/* Calendar Integration */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-5 rounded-xl bg-slate-900/50 border border-white/5">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center text-blue-400">
                        <Calendar className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-medium text-white">Google Calendar</h4>
                          <Badge variant="outline" className="border-slate-700 text-slate-500">Not Connected</Badge>
                        </div>
                        <p className="text-sm text-slate-400">Allow agents to schedule meetings automatically.</p>
                      </div>
                    </div>
                    <Button className="bg-indigo-500 hover:bg-indigo-600 text-white">Connect</Button>
                  </div>
                </div>
              </GradientCard>
            </motion.div>
          )}

          {activeTab === "profile" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <GradientCard hoverEffect={false}>
                <h3 className="text-lg font-semibold text-white mb-6">Company Profile</h3>
                <div className="space-y-4 max-w-md">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300">Company Name</label>
                    <Input defaultValue="Acme Corp" className="bg-slate-900/50 border-white/10 text-white" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300">Workspace Domain</label>
                    <Input defaultValue="acme.devpilot.ai" className="bg-slate-900/50 border-white/10 text-white" />
                  </div>
                  <Button className="mt-4 bg-indigo-500 hover:bg-indigo-600 text-white">Save Changes</Button>
                </div>
              </GradientCard>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
