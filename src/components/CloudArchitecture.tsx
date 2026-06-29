"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Server, Shield, Database, Cpu, Cloud, Globe, Network, ArrowRight } from "lucide-react";

interface NodeDetail {
  id: string;
  name: string;
  service: string;
  status: "healthy" | "scaling" | "warning";
  cpu: string;
  ram: string;
  requests: string;
  description: string;
  details: string[];
}

export default function CloudArchitecture() {
  const [selectedNode, setSelectedNode] = useState<string>("alb");

  const nodes: Record<string, NodeDetail> = {
    user: {
      id: "user",
      name: "Global Users",
      service: "Route 53 DNS",
      status: "healthy",
      cpu: "N/A",
      ram: "N/A",
      requests: "45,210 req/m",
      description: "Incoming client requests resolved via latency-based DNS routing.",
      details: ["Geo-proximity routing active", "DDOS shield enabled via AWS Shield", "99.999% DNS availability SLA"],
    },
    cloudfront: {
      id: "cloudfront",
      name: "CloudFront CDN",
      service: "AWS CloudFront Edge",
      status: "healthy",
      cpu: "12%",
      ram: "1.1 GB / Node",
      requests: "38,500 req/m (Cache Hit)",
      description: "Global Edge delivery caching static assets and terminating SSL/TLS closer to the user.",
      details: ["92.4% Cache Hit ratio", "SSL termination at edge", "WAF rules scanning incoming requests"],
    },
    alb: {
      id: "alb",
      name: "Application Load Balancer",
      service: "AWS ALB Layer 7",
      status: "healthy",
      cpu: "24%",
      ram: "4.2 GB",
      requests: "45,210 req/m",
      description: "Layer-7 routing distributing HTTP/HTTPS traffic to ECS Fargate services based on path rules.",
      details: ["Active health checking targets", "Sticky sessions disabled (stateless)", "SSL/TLS cert attached via ACM"],
    },
    ecs: {
      id: "ecs",
      name: "ECS Fargate Cluster",
      service: "AWS ECS (Fargate Serverless)",
      status: "scaling",
      cpu: "68% (Target Auto-scaling)",
      ram: "24.5 GB / 32 GB",
      requests: "45,210 req/m",
      description: "Dockerized API microservices running serverless containers, managed by AWS ECS task definitions.",
      details: ["Running tasks: 6 (Scale Target: 8)", "CPU utilization > 60% threshold met", "Rolling deployment update active"],
    },
    rds: {
      id: "rds",
      name: "Aurora PostgreSQL",
      service: "AWS Aurora Serverless v2",
      status: "healthy",
      cpu: "32%",
      ram: "16.0 GB",
      requests: "8,400 queries/s",
      description: "Multi-AZ relational database storing relational entities with read replicas and automated backups.",
      details: ["Multi-AZ failover enabled", "Connection pooling active (PgBouncer)", "Daily snapshot taken at 02:00 UTC"],
    },
    redis: {
      id: "redis",
      name: "ElastiCache Redis",
      service: "AWS ElastiCache Redis Cluster",
      status: "healthy",
      cpu: "18%",
      ram: "6.2 GB / 8.0 GB",
      requests: "21,120 read/s",
      description: "In-memory database cache reducing query load on relational databases for read-heavy resources.",
      details: ["Cache hit rate: 94.8%", "Replication: 1 Primary, 1 Replica", "Clustering enabled"],
    },
  };

  const selected = nodes[selectedNode] || nodes.alb;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
      {/* Visual Canvas Block (2/3 width) */}
      <div className="lg:col-span-2 glass-panel rounded-2xl p-6 md:p-8 flex flex-col justify-between relative overflow-hidden min-h-[480px]">
        {/* Title */}
        <div className="flex items-center justify-between mb-8 z-10">
          <div className="flex items-center gap-2">
            <Network className="w-5 h-5 text-cyan-400" />
            <span className="font-mono text-sm font-semibold tracking-wider uppercase text-cyan-400">
              Interactive Cloud Architecture
            </span>
          </div>
          <span className="text-[10px] font-mono text-slate-500 bg-white/5 px-2.5 py-1 rounded-full border border-white/5">
            Click nodes to inspect live metrics
          </span>
        </div>

        {/* Moving network grid behind */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.06),transparent_70%)] pointer-events-none" />

        {/* SVG Drawing Canvas */}
        <div className="flex-1 flex items-center justify-center py-6 z-10 relative">
          <svg className="w-full max-w-[650px] aspect-[16/9]" viewBox="0 0 800 450" fill="none">
            {/* Connection Lines (Paths) */}
            {/* User -> CloudFront */}
            <path d="M 100,225 L 240,225" stroke="#3B82F6" strokeWidth="2" strokeDasharray="6,6" className="animate-[dash_20s_linear_infinite]" />
            {/* CloudFront -> ALB */}
            <path d="M 290,225 L 430,225" stroke="#00E5FF" strokeWidth="2" strokeDasharray="6,6" className="animate-[dash_15s_linear_infinite]" />
            {/* ALB -> ECS */}
            <path d="M 480,225 L 620,225" stroke="#8B5CF6" strokeWidth="2" strokeDasharray="6,6" className="animate-[dash_10s_linear_infinite]" />
            {/* ECS -> RDS (Down right) */}
            <path d="M 670,225 Q 720,225 720,310 L 670,310" stroke="#00E5FF" strokeWidth="2" strokeDasharray="6,6" className="animate-[dash_12s_linear_infinite]" />
            {/* ECS -> Redis (Up right) */}
            <path d="M 670,225 Q 720,225 720,140 L 670,140" stroke="#3B82F6" strokeWidth="2" strokeDasharray="6,6" className="animate-[dash_8s_linear_infinite]" />

            {/* SVG Interactive Elements */}
            {/* 1. Global Users Node */}
            <g transform="translate(50, 185)" onClick={() => setSelectedNode("user")} className="cursor-pointer group">
              <rect x="0" y="0" width="100" height="80" rx="12" fill={selectedNode === "user" ? "rgba(59, 130, 246, 0.2)" : "rgba(15, 23, 42, 0.8)"} stroke={selectedNode === "user" ? "#3B82F6" : "rgba(255,255,255,0.1)"} strokeWidth="2" className="transition-colors duration-200" />
              <circle cx="50" cy="30" r="16" fill="rgba(59,130,246,0.1)" />
              <path d="M 42,30 A 8,8 0 0,1 58,30" stroke="#3B82F6" strokeWidth="2" fill="none" />
              <circle cx="50" cy="26" r="4" fill="#3B82F6" />
              <text x="50" y="65" textAnchor="middle" fill="#94a3b8" fontSize="11" fontWeight="600" className="font-mono">Route 53</text>
            </g>

            {/* 2. CloudFront Edge Node */}
            <g transform="translate(240, 185)" onClick={() => setSelectedNode("cloudfront")} className="cursor-pointer group">
              <rect x="0" y="0" width="100" height="80" rx="12" fill={selectedNode === "cloudfront" ? "rgba(6, 182, 212, 0.2)" : "rgba(15, 23, 42, 0.8)"} stroke={selectedNode === "cloudfront" ? "#00E5FF" : "rgba(255,255,255,0.1)"} strokeWidth="2" className="transition-colors duration-200" />
              <circle cx="50" cy="30" r="16" fill="rgba(6,182,212,0.1)" />
              <path d="M 42,26 L 50,18 L 58,26 M 50,18 L 50,38" stroke="#00E5FF" strokeWidth="2" fill="none" />
              <text x="50" y="65" textAnchor="middle" fill="#94a3b8" fontSize="11" fontWeight="600" className="font-mono">CloudFront</text>
            </g>

            {/* 3. ALB Node */}
            <g transform="translate(430, 185)" onClick={() => setSelectedNode("alb")} className="cursor-pointer group">
              <rect x="0" y="0" width="100" height="80" rx="12" fill={selectedNode === "alb" ? "rgba(139, 92, 246, 0.2)" : "rgba(15, 23, 42, 0.8)"} stroke={selectedNode === "alb" ? "#8B5CF6" : "rgba(255,255,255,0.1)"} strokeWidth="2" className="transition-colors duration-200" />
              <circle cx="50" cy="30" r="16" fill="rgba(139,92,246,0.1)" />
              <path d="M 40,25 Q 50,15 60,25 M 40,35 Q 50,45 60,35 M 40,30 L 60,30" stroke="#8B5CF6" strokeWidth="2" fill="none" />
              <text x="50" y="65" textAnchor="middle" fill="#94a3b8" fontSize="11" fontWeight="600" className="font-mono">AWS ALB</text>
            </g>

            {/* 4. ECS Fargate Cluster */}
            <g transform="translate(620, 185)" onClick={() => setSelectedNode("ecs")} className="cursor-pointer group">
              <rect x="0" y="0" width="100" height="80" rx="12" fill={selectedNode === "ecs" ? "rgba(236, 72, 153, 0.2)" : "rgba(15, 23, 42, 0.8)"} stroke={selectedNode === "ecs" ? "#ec4899" : "rgba(255,255,255,0.1)"} strokeWidth="2" className="transition-colors duration-200" />
              <circle cx="50" cy="30" r="16" fill="rgba(236,72,153,0.1)" />
              <rect x="42" y="22" width="16" height="16" rx="3" stroke="#ec4899" strokeWidth="2" fill="none" />
              <circle cx="50" cy="30" r="2" fill="#ec4899" />
              <text x="50" y="65" textAnchor="middle" fill="#94a3b8" fontSize="11" fontWeight="600" className="font-mono">ECS Fargate</text>
            </g>

            {/* 5. Redis Cache Node (Up right) */}
            <g transform="translate(570, 100)" onClick={() => setSelectedNode("redis")} className="cursor-pointer group">
              <rect x="0" y="0" width="100" height="70" rx="12" fill={selectedNode === "redis" ? "rgba(59, 130, 246, 0.2)" : "rgba(15, 23, 42, 0.8)"} stroke={selectedNode === "redis" ? "#3B82F6" : "rgba(255,255,255,0.1)"} strokeWidth="2" className="transition-colors duration-200" />
              <text x="50" y="32" textAnchor="middle" fill="#94a3b8" fontSize="11" fontWeight="600" className="font-mono">Redis</text>
              <text x="50" y="52" textAnchor="middle" fill="#64748b" fontSize="9" className="font-mono">ElastiCache</text>
            </g>

            {/* 6. RDS Database Node (Down right) */}
            <g transform="translate(570, 280)" onClick={() => setSelectedNode("rds")} className="cursor-pointer group">
              <rect x="0" y="0" width="100" height="70" rx="12" fill={selectedNode === "rds" ? "rgba(6, 182, 212, 0.2)" : "rgba(15, 23, 42, 0.8)"} stroke={selectedNode === "rds" ? "#00E5FF" : "rgba(255,255,255,0.1)"} strokeWidth="2" className="transition-colors duration-200" />
              <text x="50" y="32" textAnchor="middle" fill="#94a3b8" fontSize="11" fontWeight="600" className="font-mono">PostgreSQL</text>
              <text x="50" y="52" textAnchor="middle" fill="#64748b" fontSize="9" className="font-mono">Aurora RDS</text>
            </g>
          </svg>

          {/* SVG CSS dash animation */}
          <style>{`
            @keyframes dash {
              to {
                stroke-dashoffset: -1000;
              }
            }
          `}</style>
        </div>
      </div>

      {/* Info Panel Detail Block (1/3 width) */}
      <div className="glass-panel-glow border-white/10 rounded-2xl p-6 md:p-8 flex flex-col justify-between">
        <div>
          {/* Header */}
          <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-6">
            <div>
              <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest block mb-0.5">
                Node Inspector
              </span>
              <h3 className="text-xl font-bold tracking-tight text-white font-display">
                {selected.name}
              </h3>
            </div>
            {/* Status indicator pill */}
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-900 border border-white/5">
              <span
                className={`w-2.5 h-2.5 rounded-full ${
                  selected.status === "healthy"
                    ? "bg-emerald-500 animate-pulse"
                    : selected.status === "scaling"
                    ? "bg-yellow-500 animate-pulse"
                    : "bg-red-500 animate-pulse"
                }`}
              />
              <span className="text-[10px] font-mono uppercase text-slate-300">
                {selected.status}
              </span>
            </div>
          </div>

          {/* Core metrics grid */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-slate-950/40 p-3 rounded-lg border border-white/5">
              <span className="text-[10px] font-mono text-slate-500 block mb-1">CPU UTIL</span>
              <span className="text-sm font-semibold font-mono text-white">{selected.cpu}</span>
            </div>
            <div className="bg-slate-950/40 p-3 rounded-lg border border-white/5">
              <span className="text-[10px] font-mono text-slate-500 block mb-1">MEMORY UTIL</span>
              <span className="text-sm font-semibold font-mono text-white">{selected.ram}</span>
            </div>
            <div className="col-span-2 bg-slate-950/40 p-3 rounded-lg border border-white/5">
              <span className="text-[10px] font-mono text-slate-500 block mb-1">TRAFFIC VOLUME</span>
              <span className="text-sm font-semibold font-mono text-cyan-400">{selected.requests}</span>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-4">
            <div>
              <span className="text-[10px] font-mono text-slate-500 block mb-1">DESCRIPTION</span>
              <p className="text-slate-300 text-sm leading-relaxed font-sans">
                {selected.description}
              </p>
            </div>

            <div>
              <span className="text-[10px] font-mono text-slate-500 block mb-2">RUNNING CONFIGURATION</span>
              <ul className="space-y-2">
                {selected.details.map((detail, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs text-slate-400 font-sans">
                    <ArrowRight className="w-3 h-3 text-cyan-400 mt-0.5 shrink-0" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-white/5 pt-6 mt-6 flex items-center justify-between text-xs text-slate-500 font-mono">
          <span>AWS Provider v5.32</span>
          <span>Terraform Managed</span>
        </div>
      </div>
    </div>
  );
}
