"use client";

import { motion, AnimatePresence } from "framer-motion";
import { 
  CheckCircle, 
  XCircle, 
  ShieldAlert, 
  Clock,
  History,
  CheckSquare,
  Sparkles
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
import { useAppStore } from "@/lib/mock-data";

export default function ApprovalsPage() {
  const approvals = useAppStore((s) => s.approvals);
  const approveItem = useAppStore((s) => s.approveItem);
  const rejectItem = useAppStore((s) => s.rejectItem);
  const overrideItem = useAppStore((s) => s.overrideItem);

  const pendingApprovals = approvals.filter((a) => a.status === "Pending");
  const resolvedApprovals = approvals.filter((a) => a.status !== "Pending");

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
            {pendingApprovals.length} Pending
          </Badge>
        </div>

        {pendingApprovals.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center py-16 text-center"
          >
            <div className="w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center mb-4">
              <Sparkles className="w-8 h-8 text-green-400" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">All caught up!</h3>
            <p className="text-slate-400 max-w-sm">No pending approvals. Your AI agents are operating within approved parameters.</p>
          </motion.div>
        ) : (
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
                <AnimatePresence>
                  {pendingApprovals.map((approval) => (
                    <motion.tr
                      key={approval.id}
                      layout
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -100, height: 0 }}
                      transition={{ type: "spring", damping: 20 }}
                      className="border-b border-white/5 hover:bg-white/5 transition-colors"
                    >
                      <TableCell className="font-medium text-white">{approval.project}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="border-indigo-500/30 text-indigo-300">
                          {approval.requestedBy}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-slate-300 max-w-[200px]" title={approval.reason}>
                        {approval.reason}
                      </TableCell>
                      <TableCell className="text-red-400 font-medium">+{approval.budget}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button 
                            size="sm" 
                            variant="outline" 
                            onClick={() => approveItem(approval.id)}
                            className="h-8 border-green-500/30 text-green-400 hover:bg-green-500/10 hover:text-green-300 bg-transparent cursor-pointer"
                          >
                            <CheckCircle className="w-4 h-4 mr-1.5" /> Approve
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline" 
                            onClick={() => rejectItem(approval.id)}
                            className="h-8 border-red-500/30 text-red-400 hover:bg-red-500/10 hover:text-red-300 bg-transparent cursor-pointer"
                          >
                            <XCircle className="w-4 h-4 mr-1.5" /> Reject
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline" 
                            onClick={() => overrideItem(approval.id)}
                            className="h-8 border-orange-500/30 text-orange-400 hover:bg-orange-500/10 hover:text-orange-300 bg-transparent cursor-pointer"
                          >
                            <ShieldAlert className="w-4 h-4 mr-1.5" /> Override
                          </Button>
                        </div>
                      </TableCell>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </TableBody>
            </Table>
          </div>
        )}
      </GradientCard>

      {resolvedApprovals.length > 0 && (
        <GradientCard>
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <History className="w-5 h-5 text-slate-400" />
              <h3 className="font-semibold text-lg text-white">Resolved This Session</h3>
            </div>
          </div>

          <div className="space-y-4">
            <AnimatePresence>
              {resolvedApprovals.map((item) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center justify-between p-4 rounded-xl border border-white/5 bg-slate-900/30"
                >
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-white">{item.project}</span>
                      <Badge variant="outline" className={
                        item.status === 'Approved' ? "border-green-500/30 text-green-400" : 
                        item.status === 'Rejected' ? "border-red-500/30 text-red-400" :
                        "border-orange-500/30 text-orange-400"
                      }>
                        {item.status}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-400">
                      <span>{item.requestedBy}</span>
                      <span>•</span>
                      <span>Impact: {item.budget}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-slate-500">
                    <Clock className="w-3.5 h-3.5" />
                    Just now
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </GradientCard>
      )}
    </div>
  );
}
