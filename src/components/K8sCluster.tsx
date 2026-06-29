"use client";

import { useState, useEffect } from "react";
import { Cpu, RefreshCw, Layers, Server, Shield, Radio, Flame, Trash2 } from "lucide-react";

interface Pod {
  id: string;
  name: string;
  type: "frontend" | "backend" | "cache";
  status: "running" | "terminating" | "pending";
  node: number;
}

export default function K8sCluster() {
  const [pods, setPods] = useState<Pod[]>([
    { id: "fe-1", name: "frontend-pod-7d8a", type: "frontend", status: "running", node: 1 },
    { id: "fe-2", name: "frontend-pod-9c4b", type: "frontend", status: "running", node: 2 },
    { id: "be-1", name: "backend-api-3f8c", type: "backend", status: "running", node: 1 },
    { id: "be-2", name: "backend-api-4d9e", type: "backend", status: "running", node: 3 },
    { id: "ca-1", name: "redis-cache-1a2b", type: "cache", status: "running", node: 2 },
    { id: "ca-2", name: "redis-cache-3c4d", type: "cache", status: "running", node: 3 },
  ]);

  const [nodesActive, setNodesActive] = useState<boolean[]>([true, true, true]); // Node 1, 2, 3
  const [events, setEvents] = useState<string[]>([
    "Cluster initialized: 3 Nodes active.",
    "Kubernetes Scheduler: Ready.",
  ]);

  const addEvent = (msg: string) => {
    const timestamp = new Date().toLocaleTimeString();
    setEvents((prev) => [`[${timestamp}] ${msg}`, ...prev].slice(0, 10));
  };

  // Add backend replica
  const scaleUp = () => {
    const activeNodeIndices = nodesActive
      .map((active, idx) => (active ? idx + 1 : null))
      .filter((n) => n !== null) as number[];

    if (activeNodeIndices.length === 0) {
      addEvent("ERROR: No active nodes to schedule pods.");
      return;
    }

    const randomNode = activeNodeIndices[Math.floor(Math.random() * activeNodeIndices.length)];
    const randId = Math.random().toString(36).substring(2, 6);
    const newPod: Pod = {
      id: `be-${randId}`,
      name: `backend-api-${randId}`,
      type: "backend",
      status: "pending",
      node: randomNode,
    };

    setPods((prev) => [...prev, newPod]);
    addEvent(`Scaling: backend-api replica requested.`);
    addEvent(`Scheduler: Scheduled ${newPod.name} on Node ${randomNode}.`);

    setTimeout(() => {
      setPods((prev) =>
        prev.map((p) => (p.id === newPod.id ? { ...p, status: "running" } : p))
      );
      addEvent(`Pod: ${newPod.name} container status updated: RUNNING.`);
    }, 1000);
  };

  // Remove random backend replica
  const scaleDown = () => {
    const backendPods = pods.filter((p) => p.type === "backend" && p.status === "running");
    if (backendPods.length <= 1) {
      addEvent("WARNING: Cannot scale below minimum replica set (1 backend).");
      return;
    }

    const target = backendPods[backendPods.length - 1];
    setPods((prev) =>
      prev.map((p) => (p.id === target.id ? { ...p, status: "terminating" } : p))
    );
    addEvent(`Scaling: draining connection on ${target.name}...`);

    setTimeout(() => {
      setPods((prev) => prev.filter((p) => p.id !== target.id));
      addEvent(`Pod: ${target.name} terminated successfully.`);
    }, 1200);
  };

  // Trigger Node failure
  const failNode = (nodeNum: number) => {
    if (!nodesActive[nodeNum - 1]) return; // already failed

    addEvent(`CRITICAL: Node ${nodeNum} experienced hardware fault! Setting status to NotReady.`);
    
    // Deactivate node
    setNodesActive((prev) => {
      const next = [...prev];
      next[nodeNum - 1] = false;
      return next;
    });

    // Mark pods on that node as terminating/failed
    setPods((prev) =>
      prev.map((p) =>
        p.node === nodeNum ? { ...p, status: "terminating" } : p
      )
    );

    // After delay, remove failed node's pods, schedule replacements on surviving nodes
    setTimeout(() => {
      setPods((prev) => {
        // Filter out the dead pods
        const survivingPods = prev.filter((p) => p.node !== nodeNum);
        const deadPods = prev.filter((p) => p.node === nodeNum);

        // Find surviving nodes
        const survivingNodeIndices = nodesActive
          .map((active, idx) => (idx + 1 !== nodeNum && active ? idx + 1 : null))
          .filter((n) => n !== null) as number[];

        if (survivingNodeIndices.length === 0) {
          addEvent("CRITICAL: All cluster nodes are down! Complete outage.");
          return survivingPods;
        }

        // Reschedule dead pods
        const rescheduled: Pod[] = deadPods.map((dead) => {
          const targetNode =
            survivingNodeIndices[Math.floor(Math.random() * survivingNodeIndices.length)];
          const randId = Math.random().toString(36).substring(2, 6);
          
          addEvent(`Self-Healing: Evicted ${dead.name}. Rescheduling to Node ${targetNode}...`);
          
          return {
            id: `${dead.type}-${randId}`,
            name: `${dead.type}-pod-${randId}`,
            type: dead.type,
            status: "pending",
            node: targetNode,
          };
        });

        // Trigger container startup logs
        setTimeout(() => {
          setPods((currentPods) =>
            currentPods.map((p) =>
              p.status === "pending" ? { ...p, status: "running" } : p
            )
          );
          addEvent("Self-Healing: Rescheduled replicas are now online.");
        }, 1500);

        return [...survivingPods, ...rescheduled];
      });
    }, 1500);
  };

  // Recover all failed nodes
  const recoverNodes = () => {
    setNodesActive([true, true, true]);
    addEvent("Cluster: Recovered all node systems. Rebalancing workloads...");
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
      {/* Visual Cluster Canvas (2/3 width) */}
      <div className="lg:col-span-2 glass-panel rounded-2xl p-6 md:p-8 flex flex-col justify-between relative overflow-hidden min-h-[480px]">
        {/* Title and Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 z-10">
          <div className="flex items-center gap-2">
            <Layers className="w-5 h-5 text-cyan-400" />
            <span className="font-mono text-sm font-semibold tracking-wider uppercase text-cyan-400">
              K8s Cluster Visualizer
            </span>
          </div>
          <div className="flex gap-2">
            <button
              onClick={scaleDown}
              className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 border border-white/5 hover:border-white/10 rounded text-xs font-mono text-slate-300 transition-colors"
            >
              Scale Down API
            </button>
            <button
              onClick={scaleUp}
              className="px-3 py-1.5 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 text-cyan-400 rounded text-xs font-mono transition-colors"
            >
              Scale Up API
            </button>
            <button
              onClick={recoverNodes}
              className="px-3 py-1.5 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 rounded text-xs font-mono transition-colors"
            >
              Recover Nodes
            </button>
          </div>
        </div>

        {/* Nodes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 flex-1 items-stretch py-4 z-10">
          {[1, 2, 3].map((nodeIdx) => {
            const isActive = nodesActive[nodeIdx - 1];
            const nodePods = pods.filter((p) => p.node === nodeIdx);

            return (
              <div
                key={nodeIdx}
                className={`glass-panel p-5 rounded-xl border flex flex-col justify-between transition-all duration-300 ${
                  isActive
                    ? "border-white/5 bg-slate-950/20"
                    : "border-red-500/40 bg-red-950/10 shadow-[0_0_15px_rgba(239,68,68,0.05)]"
                }`}
              >
                {/* Node Status Info */}
                <div>
                  <div className="flex items-center justify-between border-b border-white/5 pb-3 mb-4">
                    <div className="flex items-center gap-1.5">
                      <Server className={`w-4 h-4 ${isActive ? "text-cyan-400" : "text-red-500"}`} />
                      <span className="text-sm font-bold text-white font-mono">Node-0{nodeIdx}</span>
                    </div>
                    {isActive ? (
                      <span className="text-[9px] font-mono bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 px-2 py-0.5 rounded-full uppercase tracking-wider animate-pulse">
                        Ready
                      </span>
                    ) : (
                      <span className="text-[9px] font-mono bg-red-500/10 border border-red-500/30 text-red-500 px-2 py-0.5 rounded-full uppercase tracking-wider">
                        NotReady
                      </span>
                    )}
                  </div>

                  {/* Active Pods */}
                  <div className="space-y-2">
                    {nodePods.map((pod) => (
                      <div
                        key={pod.id}
                        className={`p-2.5 rounded-lg border text-xs font-mono flex items-center justify-between ${
                          pod.status === "running"
                            ? "bg-slate-900/60 border-emerald-500/20 text-slate-300"
                            : pod.status === "pending"
                            ? "bg-slate-900/60 border-yellow-500/30 text-yellow-400 animate-pulse"
                            : "bg-slate-900/60 border-red-500/30 text-red-400"
                        }`}
                      >
                        <div className="flex items-center gap-2 truncate">
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${
                              pod.status === "running"
                                ? "bg-emerald-400"
                                : pod.status === "pending"
                                ? "bg-yellow-400"
                                : "bg-red-400"
                            }`}
                          />
                          <span className="truncate">{pod.name}</span>
                        </div>
                        <span className="text-[9px] text-slate-500 shrink-0 capitalize">
                          {pod.type === "frontend" ? "Web" : pod.type === "backend" ? "API" : "Db"}
                        </span>
                      </div>
                    ))}
                    {nodePods.length === 0 && isActive && (
                      <div className="text-center py-6 text-xs text-slate-500 font-mono">
                        No pods scheduled
                      </div>
                    )}
                  </div>
                </div>

                {/* Kill Node Trigger */}
                {isActive && (
                  <button
                    onClick={() => failNode(nodeIdx)}
                    className="w-full mt-6 py-2 border border-red-500/20 hover:border-red-500/40 text-red-400 hover:bg-red-500/5 text-xs font-mono rounded transition-all duration-200 flex items-center justify-center gap-1.5 group cursor-pointer"
                  >
                    <Flame className="w-3.5 h-3.5 group-hover:animate-bounce" />
                    SIMULATE FAILURE
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Events Log Panel (1/3 width) */}
      <div className="glass-panel-glow border-white/10 rounded-2xl p-6 md:p-8 flex flex-col justify-between bg-slate-950/40">
        <div>
          <div className="flex items-center gap-2 border-b border-white/5 pb-4 mb-6">
            <Radio className="w-5 h-5 text-cyan-400 animate-pulse" />
            <h3 className="text-sm font-bold tracking-wider uppercase text-cyan-400 font-mono">
              Live Cluster Events
            </h3>
          </div>

          <div className="space-y-3 max-h-[300px] overflow-y-auto no-scrollbar font-mono text-xs">
            {events.map((event, idx) => (
              <div
                key={idx}
                className={`leading-relaxed border-l-2 pl-3 ${
                  event.includes("CRITICAL")
                    ? "border-red-500 text-red-400"
                    : event.includes("WARNING")
                    ? "border-yellow-500 text-yellow-400"
                    : event.includes("Self-Healing")
                    ? "border-purple-500 text-purple-300"
                    : event.includes("Scaling") || event.includes("Scheduler")
                    ? "border-cyan-500 text-cyan-300"
                    : "border-slate-800 text-slate-400"
                }`}
              >
                {event}
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-white/5 pt-6 mt-6 flex flex-col gap-2 text-[10px] text-slate-500 font-mono">
          <div className="flex justify-between">
            <span>REPLICAS RUNNING:</span>
            <span className="text-cyan-400 font-semibold">{pods.filter((p) => p.status === "running").length}</span>
          </div>
          <div className="flex justify-between">
            <span>REPLICAS PENDING:</span>
            <span className="text-yellow-400 font-semibold">{pods.filter((p) => p.status === "pending").length}</span>
          </div>
          <div className="flex justify-between">
            <span>READY NODES:</span>
            <span className="text-emerald-400 font-semibold">{nodesActive.filter(Boolean).length}/3</span>
          </div>
        </div>
      </div>
    </div>
  );
}
