"use client";

import { useState } from "react";
import { DollarSign, ShieldAlert, Cpu, Sparkles } from "lucide-react";

export default function CostCalculator() {
  const [nodes, setNodes] = useState<number>(12);
  const [dbGb, setDbGb] = useState<number>(500);
  const [trafficTb, setTrafficTb] = useState<number>(10);

  // Cost rules:
  // Self-managed typical costs:
  // Node = $120/mo (unreserved m5.xlarge)
  // DB = $0.25/GB (unoptimized provisioned IOPS + multi-az)
  // Traffic = $0.09/GB ($90/TB)
  const selfManagedNodes = nodes * 120;
  const selfManagedDb = dbGb * 0.25;
  const selfManagedTraffic = trafficTb * 90;
  const selfManagedTotal = selfManagedNodes + selfManagedDb + selfManagedTraffic;

  // DevOpsForge optimized costs:
  // Spot instances & rightsizing: Node = $45/mo
  // Serverless scaling & auto-backups: DB = $0.12/GB
  // CloudFront edge caching + routing savings: Traffic = $0.03/GB ($30/TB)
  const optNodes = nodes * 45;
  const optDb = dbGb * 0.12;
  const optTraffic = trafficTb * 30;
  const optTotal = optNodes + optDb + optTraffic;

  const monthlySavings = selfManagedTotal - optTotal;
  const savingsPct = Math.round((monthlySavings / selfManagedTotal) * 100) || 0;

  return (
    <div className="glass-panel rounded-2xl p-6 md:p-8 relative overflow-hidden">
      {/* Visual glowing border */}
      <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-cyan-500/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        {/* Controls */}
        <div className="space-y-6">
          <div>
            <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest block mb-0.5">
              Efficiency Audit
            </span>
            <h3 className="text-xl font-bold tracking-tight text-white font-display">
              Cloud Cost Savings Calculator
            </h3>
            <p className="text-xs text-slate-400 mt-1.5 leading-relaxed font-sans">
              Adjust your average monthly workload sizes to see how DevOpsForge optimizes your billing footprint.
            </p>
          </div>

          <div className="space-y-5">
            {/* Control 1: Nodes */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="text-slate-300">COMPUTE INSTANCES (VMs/PODs)</span>
                <span className="text-cyan-400 font-bold">{nodes} Nodes</span>
              </div>
              <input
                type="range"
                min="2"
                max="100"
                value={nodes}
                onChange={(e) => setNodes(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-cyan-400"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>2 Nodes</span>
                <span>100 Nodes</span>
              </div>
            </div>

            {/* Control 2: Storage */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="text-slate-300">DATABASE STORAGE (SSD GB)</span>
                <span className="text-cyan-400 font-bold">{dbGb} GB</span>
              </div>
              <input
                type="range"
                min="50"
                max="5000"
                step="50"
                value={dbGb}
                onChange={(e) => setDbGb(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-cyan-400"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>50 GB</span>
                <span>5,000 GB</span>
              </div>
            </div>

            {/* Control 3: Data Transfer */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="text-slate-300">DATA EGRESS / BANDWIDTH</span>
                <span className="text-cyan-400 font-bold">{trafficTb} TB / Mo</span>
              </div>
              <input
                type="range"
                min="1"
                max="100"
                value={trafficTb}
                onChange={(e) => setTrafficTb(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-cyan-400"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>1 TB</span>
                <span>100 TB</span>
              </div>
            </div>
          </div>
        </div>

        {/* Results Block */}
        <div className="glass-panel-glow border-cyan-500/20 rounded-xl p-6 bg-slate-950/60 flex flex-col justify-between h-full min-h-[300px]">
          <div>
            <div className="flex items-center gap-2 text-cyan-400 text-xs font-mono uppercase mb-4">
              <Sparkles className="w-4 h-4 animate-pulse" />
              <span>Optimized Comparison</span>
            </div>

            <div className="space-y-4 mb-6">
              {/* Row 1: Self-managed */}
              <div className="flex justify-between items-center py-2 border-b border-white/5">
                <span className="text-xs text-slate-400 font-sans">Self-Managed AWS Bill</span>
                <span className="text-sm font-semibold text-slate-300 font-mono">
                  ${Math.round(selfManagedTotal).toLocaleString()}/mo
                </span>
              </div>

              {/* Row 2: DevOpsForge */}
              <div className="flex justify-between items-center py-2 border-b border-white/5">
                <span className="text-xs text-slate-400 font-sans">DevOpsForge Config</span>
                <span className="text-sm font-semibold text-cyan-400 font-mono">
                  ${Math.round(optTotal).toLocaleString()}/mo
                </span>
              </div>

              {/* Row 3: Monthly savings */}
              <div className="flex justify-between items-center py-2">
                <span className="text-xs text-slate-400 font-sans">Monthly Savings</span>
                <span className="text-sm font-bold text-emerald-400 font-mono">
                  +${Math.round(monthlySavings).toLocaleString()}/mo
                </span>
              </div>
            </div>
          </div>

          <div className="bg-emerald-500/10 border border-emerald-500/20 p-4 rounded-lg flex items-center gap-4 mt-auto">
            <div className="p-2 rounded bg-emerald-500/15 text-emerald-400 shrink-0">
              <DollarSign className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-wider block font-semibold">
                ESTIMATED CLOUD SAVINGS
              </span>
              <span className="text-xl font-extrabold text-white font-mono">
                {savingsPct}% REDUCTION
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
