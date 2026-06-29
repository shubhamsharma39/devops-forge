"use client";

import { useEffect, useState } from "react";
import { Activity, Bell, Server, TrendingUp, AlertTriangle } from "lucide-react";

export default function DashboardPreview() {
  const [latencyData, setLatencyData] = useState<number[]>([
    45, 52, 49, 61, 58, 48, 55, 60, 50, 48, 52, 45, 47, 53, 58, 50,
  ]);
  const [cpuVal, setCpuVal] = useState(38);
  const [memoryVal, setMemoryVal] = useState(64);
  const [requestsTotal, setRequestsTotal] = useState(48210);

  // Update loop for live feel
  useEffect(() => {
    const fetchMetrics = async () => {
      try {
        const res = await fetch("/api/metrics");
        if (res.ok) {
          const data = await res.json();
          setCpuVal(data.cpu_usage);
          setMemoryVal(data.memory_usage);
          setRequestsTotal((prev) => prev + Math.floor(Math.random() * 12) + 4);
          setLatencyData((prev) => {
            const nextVal = Math.max(
              20,
              Math.min(120, Math.round(data.network_latency * 4.5))
            );
            return [...prev.slice(1), nextVal];
          });
          return;
        }
      } catch (err) {
        // Fallback silently to client-side simulation below
      }

      // Client-side simulation fallback
      setCpuVal((prev) => {
        const delta = Math.floor(Math.random() * 7) - 3;
        return Math.max(10, Math.min(95, prev + delta));
      });

      setMemoryVal((prev) => {
        const delta = Math.floor(Math.random() * 3) - 1;
        return Math.max(10, Math.min(95, prev + delta));
      });

      setRequestsTotal((prev) => prev + Math.floor(Math.random() * 15) + 5);

      setLatencyData((prev) => {
        const nextVal = Math.max(
          20,
          Math.min(120, prev[prev.length - 1] + (Math.floor(Math.random() * 21) - 10))
        );
        return [...prev.slice(1), nextVal];
      });
    };

    // Run first time immediately
    fetchMetrics();

    const timer = setInterval(fetchMetrics, 1200);
    return () => clearInterval(timer);
  }, []);

  // Compute SVG Path points for latency graph
  const width = 500;
  const height = 120;
  const padding = 10;
  const points = latencyData.map((val, idx) => {
    const x = padding + (idx * (width - padding * 2)) / (latencyData.length - 1);
    // invert y coordinate (high latency = lower on screen)
    const y = height - padding - (val * (height - padding * 2)) / 150;
    return `${x},${y}`;
  });

  const linePath = `M ${points.join(" L ")}`;
  // Closed path for filled gradient below the line
  const areaPath = `${linePath} L ${width - padding},${height - padding} L ${padding},${height - padding} Z`;

  return (
    <div className="glass-panel-glow border-white/10 rounded-2xl p-6 bg-[#0B1120]/80 shadow-2xl relative overflow-hidden">
      {/* Title block */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/5 pb-4 mb-6">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-md bg-cyan-500/10 text-cyan-400">
            <Activity className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest block">
              Observability Portal
            </span>
            <h3 className="text-base font-bold text-white font-display">
              Prometheus + Grafana Monitor
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            LIVE METRICS
          </span>
          <span className="text-xs text-slate-500 font-mono">Refresh: 1s</span>
        </div>
      </div>

      {/* Primary stats overview */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        <div className="bg-slate-950/40 p-4 rounded-xl border border-white/5 flex flex-col justify-between">
          <span className="text-[10px] font-mono text-slate-500 block mb-1">TOTAL REQUESTS</span>
          <span className="text-lg font-bold text-white font-mono">{requestsTotal.toLocaleString()}</span>
        </div>
        <div className="bg-slate-950/40 p-4 rounded-xl border border-white/5 flex flex-col justify-between">
          <span className="text-[10px] font-mono text-slate-500 block mb-1">AVG RESPONSE</span>
          <span className="text-lg font-bold text-cyan-400 font-mono">
            {Math.floor(latencyData.reduce((a, b) => a + b, 0) / latencyData.length)}ms
          </span>
        </div>
        <div className="bg-slate-950/40 p-4 rounded-xl border border-white/5 flex flex-col justify-between">
          <span className="text-[10px] font-mono text-slate-500 block mb-1">CPU LOAD</span>
          <div className="flex items-center justify-between gap-2 mt-1">
            <span className="text-lg font-bold text-white font-mono">{cpuVal}%</span>
            <div className="flex-1 max-w-[50px] h-1.5 bg-slate-900 rounded-full overflow-hidden">
              <div
                className={`h-full ${cpuVal > 80 ? "bg-red-500" : "bg-cyan-400"}`}
                style={{ width: `${cpuVal}%` }}
              />
            </div>
          </div>
        </div>
        <div className="bg-slate-950/40 p-4 rounded-xl border border-white/5 flex flex-col justify-between">
          <span className="text-[10px] font-mono text-slate-500 block mb-1">RAM USAGE</span>
          <div className="flex items-center justify-between gap-2 mt-1">
            <span className="text-lg font-bold text-white font-mono">{memoryVal}%</span>
            <div className="flex-1 max-w-[50px] h-1.5 bg-slate-900 rounded-full overflow-hidden">
              <div className="h-full bg-purple-500" style={{ width: `${memoryVal}%` }} />
            </div>
          </div>
        </div>
      </div>

      {/* Latency Graph SVG */}
      <div className="mb-4">
        <span className="text-[10px] font-mono text-slate-500 block mb-2">NETWORK LATENCY JITTER</span>
        <div className="w-full bg-slate-950/60 p-4 rounded-xl border border-white/5 relative">
          <svg className="w-full aspect-[4/1] overflow-visible" viewBox={`0 0 ${width} ${height}`}>
            <defs>
              <linearGradient id="latencyGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#00E5FF" stopOpacity="0.0" />
              </linearGradient>
            </defs>

            {/* Grid helper lines */}
            <line x1="0" y1="10" x2={width} y2="10" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
            <line x1="0" y1="60" x2={width} y2="60" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
            <line x1="0" y1="110" x2={width} y2="110" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />

            {/* Area path */}
            <path d={areaPath} fill="url(#latencyGrad)" />

            {/* Line path */}
            <path d={linePath} stroke="#00E5FF" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />

            {/* Dynamic end point dot */}
            {points.length > 0 && (
              <circle
                cx={points[points.length - 1].split(",")[0]}
                cy={points[points.length - 1].split(",")[1]}
                r="4.5"
                fill="#ffffff"
                stroke="#00E5FF"
                strokeWidth="2.5"
                className="animate-pulse"
              />
            )}
          </svg>
        </div>
      </div>

      {/* Alerts notification queue */}
      <div className="bg-slate-950/40 p-3 rounded-lg border border-white/5 flex items-center justify-between text-[11px] font-mono text-slate-400">
        <div className="flex items-center gap-2">
          <Bell className="w-3.5 h-3.5 text-yellow-400 animate-bounce" />
          <span>Active alert rules configured: 45 metrics active.</span>
        </div>
        <span className="text-emerald-400 font-semibold">ALL CLEAR</span>
      </div>
    </div>
  );
}
