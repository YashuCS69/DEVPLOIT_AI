"use client";

import { motion } from "framer-motion";
import { 
  CheckCircle, 
  XCircle, 
  ShieldAlert, 
  Clock,
  History,
  CheckSquare
} from "lucide-react";
import { GradientCard } from "@/components/shared/GradientCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { mockApprovals } from "@/lib/mock-data";

export default function ApprovalsPage() {
  return (
    <div className="space-y-6 pb-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Pending Approvals</h1>
          <p className="text-slate-400">Review and authorize high-risk decisions from AI agents.</p>
        </div>
      </div>

      <GradientCard>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <CheckSquare className="w-5 h-5 text-indigo-400" />
            <h3 className="font-semibold text-lg text-white">Action Required</h3>
          </div>
          <Badge className="bg-orange-500/10 text-orange-400 border-orange-500/20">
            {mockApprovals.length} Pending
          </Badge>
        </div>

        <div className="rounded-xl border border-white/10 overflow-hidden bg-slate-900/50">
          <Table>
            <TableHeader className="bg-slate-900 border-b border-white/10">
              <TableRow className="border-none hover:bg-transparent">
                <TableHead className="text-slate-400">Project</TableHead>
                <TableHead className="text-slate-400">Requested By</TableHead>
                <TableHead className="text-slate-400">Reason</TableHead>
                <TableHead className="text-slate-400">Budget Impact</TableHead>
                <TableHead className="text-slate-400 text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockApprovals.map((approval) => (
                <TableRow key={approval.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                  <TableCell className="font-medium text-white">{approval.project}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className="border-indigo-500/30 text-indigo-300">
                      {approval.requestedBy}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-slate-300 max-w-[200px] truncate" title={approval.reason}>
                    {approval.reason}
                  </TableCell>
                  <TableCell className="text-red-400 font-medium">+{approval.budget}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button size="sm" variant="outline" className="h-8 border-green-500/30 text-green-400 hover:bg-green-500/10 hover:text-green-300 bg-transparent">
                        <CheckCircle className="w-4 h-4 mr-1.5" /> Approve
                      </Button>
                      <Button size="sm" variant="outline" className="h-8 border-red-500/30 text-red-400 hover:bg-red-500/10 hover:text-red-300 bg-transparent">
                        <XCircle className="w-4 h-4 mr-1.5" /> Reject
                      </Button>
                      <Button size="sm" variant="outline" className="h-8 border-orange-500/30 text-orange-400 hover:bg-orange-500/10 hover:text-orange-300 bg-transparent">
                        <ShieldAlert className="w-4 h-4 mr-1.5" /> Override
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </GradientCard>

      <GradientCard>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <History className="w-5 h-5 text-slate-400" />
            <h3 className="font-semibold text-lg text-white">Approval History</h3>
          </div>
        </div>

        <div className="space-y-4">
          {[
            { id: "h1", project: "Authentication Module", action: "Approved", budget: "+$2,000", date: "2 days ago", user: "Yash Gupta" },
            { id: "h2", project: "HR Portal", action: "Rejected", budget: "+$15,000", date: "5 days ago", user: "Yash Gupta" },
            { id: "h3", project: "Payment Gateway", action: "Approved", budget: "+$500", date: "1 week ago", user: "System (Auto)" },
          ].map((history) => (
            <div key={history.id} className="flex items-center justify-between p-4 rounded-xl border border-white/5 bg-slate-900/30">
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-white">{history.project}</span>
                  <Badge variant="outline" className={
                    history.action === 'Approved' ? "border-green-500/30 text-green-400" : "border-red-500/30 text-red-400"
                  }>
                    {history.action}
                  </Badge>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <span>Reviewed by {history.user}</span>
                  <span>•</span>
                  <span>Impact: {history.budget}</span>
                </div>
              </div>
              <div className="flex items-center gap-1 text-xs text-slate-500">
                <Clock className="w-3.5 h-3.5" />
                {history.date}
              </div>
            </div>
          ))}
        </div>
      </GradientCard>
    </div>
  );
}
