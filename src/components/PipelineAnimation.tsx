"use client";

import { useState } from "react";
import { Play, CheckCircle2, AlertCircle, RefreshCw, GitBranch, Terminal, Shield, Hammer, FileText, Check } from "lucide-react";

interface PipelineStep {
  name: string;
  desc: string;
  status: "idle" | "running" | "success" | "failed";
  icon: React.ReactNode;
  logs: string[];
}

export default function PipelineAnimation() {
  const [isRunning, setIsRunning] = useState(false);
  const [currentStep, setCurrentStep] = useState<number>(-1);
  const [terminalLogs, setTerminalLogs] = useState<string[]>(["Idle. Click 'Trigger Deploy' to initiate GitOps workflow."]);

  const [steps, setSteps] = useState<PipelineStep[]>([
    {
      name: "Git Push",
      desc: "Triggered via Webhook",
      status: "idle",
      icon: <GitBranch className="w-5 h-5" />,
      logs: [
        "Received webhook from github.com/devopsforge/app",
        "Ref: refs/heads/main",
        "Commit hash: 7d2f9a1 [Author: DevOpsForge Agent]",
        "Checking out repository codebase...",
        "Branch synchronized successfully."
      ]
    },
    {
      name: "Docker Build",
      desc: "Build & Compress Image",
      status: "idle",
      icon: <Hammer className="w-5 h-5" />,
      logs: [
        "docker build --pull -t devopsforge/app:7d2f9a1 .",
        "Step 1/12 : FROM node:20-alpine",
        "Step 2/12 : WORKDIR /usr/src/app",
        "Step 5/12 : RUN npm ci --only=production",
        "Step 12/12 : CMD ['npm', 'start']",
        "Successfully built image devopsforge/app:7d2f9a1",
        "Pushing image to AWS Elastic Container Registry (ECR)...",
        "ECR upload complete. Digest: sha256:88ad7a..."
      ]
    },
    {
      name: "Code Audit",
      desc: "Lint & Unit Testing",
      status: "idle",
      icon: <FileText className="w-5 h-5" />,
      logs: [
        "npm run test:ci",
        "PASS  src/tests/auth.test.ts (4.8s)",
        "PASS  src/tests/api.test.ts (2.3s)",
        "PASS  src/tests/db.test.ts (1.1s)",
        "Test Suites: 3 passed, 3 total",
        "Tests: 24 passed, 24 total",
        "Linter check: ESLint clean. No warnings."
      ]
    },
    {
      name: "Security Scan",
      desc: "Vulnerability Auditing",
      status: "idle",
      icon: <Shield className="w-5 h-5" />,
      logs: [
        "trivy image devopsforge/app:7d2f9a1",
        "Analyzing container layer signatures...",
        "Scanning packages for vulnerabilities...",
        "CRITICAL: 0, HIGH: 0, MEDIUM: 2, LOW: 5",
        "SonarQube Quality Gate: PASSED",
        "OWASP dependency checking: 100% compliant."
      ]
    },
    {
      name: "K8s Deploy",
      desc: "GitOps ArgoCD Rollout",
      status: "idle",
      icon: <Check className="w-5 h-5" />,
      logs: [
        "kustomize edit set image devopsforge/app:7d2f9a1",
        "kubectl apply -k ./kubernetes/overlays/production",
        "deployment.apps/devopsforge-api configured",
        "Waiting for rollout to finish (rolling update)...",
        "New replica set launched. Old tasks draining...",
        "Deploy complete. 100% traffic shifted to new pods."
      ]
    }
  ]);

  const runPipeline = async () => {
    if (isRunning) return;
    setIsRunning(true);
    setTerminalLogs(["[PIPELINE START] Initializing CI/CD environment..."]);
    
    // Reset steps
    setSteps(prev => prev.map(s => ({ ...s, status: "idle" })));

    for (let i = 0; i < steps.length; i++) {
      setCurrentStep(i);
      setSteps(prev => {
        const next = [...prev];
        next[i].status = "running";
        return next;
      });

      // Stream logs for this step to main terminal log
      const stepLogs = steps[i].logs;
      for (const logLine of stepLogs) {
        setTerminalLogs(prev => [...prev, `[${steps[i].name.toUpperCase()}] ${logLine}`]);
        await new Promise(resolve => setTimeout(resolve, 300));
      }

      setSteps(prev => {
        const next = [...prev];
        next[i].status = "success";
        return next;
      });
      await new Promise(resolve => setTimeout(resolve, 500));
    }

    setTerminalLogs(prev => [...prev, "[PIPELINE SUCCESS] Deployment successful. 0 errors detected. Health: 100%"]);
    setIsRunning(false);
    setCurrentStep(-1);
  };

  return (
    <div className="space-y-6">
      {/* Header and Controls */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest block mb-0.5">
            GitOps Automation
          </span>
          <h3 className="text-xl font-bold tracking-tight text-white font-display">
            CI/CD Pipeline Simulator
          </h3>
        </div>
        <button
          onClick={runPipeline}
          disabled={isRunning}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-mono text-xs font-semibold tracking-wide border transition-all duration-200 ${
            isRunning
              ? "bg-slate-900 border-white/5 text-slate-500 cursor-not-allowed"
              : "bg-cyan-500/10 hover:bg-cyan-500/20 border-cyan-500/30 hover:border-cyan-500/50 text-cyan-400 cursor-pointer shadow-lg shadow-cyan-500/5"
          }`}
        >
          {isRunning ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin" />
              BUILDING CONTAINER...
            </>
          ) : (
            <>
              <Play className="w-4 h-4 fill-cyan-400" />
              TRIGGER DEPLOY RUN
            </>
          )}
        </button>
      </div>

      {/* Visual Pipeline Grid */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative">
        {/* Connection line behind cards for large screens */}
        <div className="hidden md:block absolute top-1/2 left-4 right-4 h-0.5 bg-white/5 -translate-y-1/2 z-0" />

        {steps.map((step, idx) => (
          <div
            key={idx}
            className={`relative z-10 glass-panel p-5 rounded-xl border transition-all duration-300 ${
              idx === currentStep
                ? "border-cyan-500/50 bg-cyan-950/20 shadow-[0_0_20px_rgba(6,182,212,0.1)] scale-105"
                : step.status === "success"
                ? "border-emerald-500/30"
                : "border-white/5"
            }`}
          >
            {/* Top Indicator */}
            <div className="flex items-center justify-between mb-4">
              <div className={`p-2 rounded-lg ${
                idx === currentStep
                  ? "bg-cyan-500/10 text-cyan-400"
                  : step.status === "success"
                  ? "bg-emerald-500/10 text-emerald-400"
                  : "bg-white/5 text-slate-400"
              }`}>
                {step.icon}
              </div>
              <div>
                {step.status === "running" && (
                  <RefreshCw className="w-4 h-4 text-cyan-400 animate-spin" />
                )}
                {step.status === "success" && (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                )}
                {step.status === "idle" && (
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-800 block" />
                )}
              </div>
            </div>

            {/* Description */}
            <h4 className="text-sm font-bold text-white font-sans mb-1">{step.name}</h4>
            <p className="text-xs text-slate-400 leading-relaxed font-sans">{step.desc}</p>
          </div>
        ))}
      </div>

      {/* Pipeline Output Log console */}
      <div className="glass-panel-glow border-white/10 rounded-xl p-5 bg-slate-950/80 font-mono text-[11px] leading-relaxed relative overflow-hidden">
        {/* Terminal Header */}
        <div className="flex items-center gap-1.5 border-b border-white/5 pb-3 mb-3 text-slate-500 text-[10px] uppercase tracking-wider">
          <Terminal className="w-4 h-4 text-cyan-400" />
          <span>Pipeline Terminal Log Output</span>
        </div>

        {/* Console logs wrapper */}
        <div className="space-y-1 max-h-[160px] overflow-y-auto no-scrollbar scroll-smooth flex flex-col justify-end">
          {terminalLogs.map((log, idx) => (
            <div key={idx} className="flex gap-2">
              <span className="text-slate-600 select-none">[{idx + 1}]</span>
              <span className={
                log.includes("[PIPELINE SUCCESS]")
                  ? "text-emerald-400 font-semibold"
                  : log.includes("[PIPELINE START]")
                  ? "text-cyan-400 font-semibold"
                  : log.includes("✔")
                  ? "text-emerald-400"
                  : log.includes("Error") || log.includes("CRITICAL")
                  ? "text-red-400"
                  : "text-slate-300"
              }>
                {log}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
