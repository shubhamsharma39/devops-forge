"use client";

import { useState, useRef, useEffect } from "react";
import { Terminal, Shield, RefreshCw } from "lucide-react";

interface TerminalLine {
  text: string;
  type: "input" | "output" | "error" | "system";
}

export default function InteractiveTerminal() {
  const [history, setHistory] = useState<TerminalLine[]>([
    { text: "DevOpsForge CLI v2.4.0 (Ubuntu 24.04 LTS)", type: "system" },
    { text: "Type 'help' to see a list of available commands.", type: "system" },
  ]);
  const [inputValue, setInputValue] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [history]);

  const handleTerminalClick = () => {
    inputRef.current?.focus();
  };

  const executeCommand = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    const newHistory = [...history, { text: `agent@devopsforge:~$ ${cmd}`, type: "input" as const }];

    if (trimmed === "") {
      setHistory(newHistory);
      return;
    }

    let reply: TerminalLine[] = [];

    switch (trimmed) {
      case "help":
        reply = [
          { text: "Available commands:", type: "output" },
          { text: "  about      - Learn about DevOpsForge mission", type: "output" },
          { text: "  services   - List core DevOps services offered", type: "output" },
          { text: "  status     - Show status of managed infrastructure", type: "output" },
          { text: "  deploy     - Simulate infrastructure rollout", type: "output" },
          { text: "  clear      - Clear terminal screen history", type: "output" },
          { text: "  exit       - Close session context", type: "output" },
        ];
        break;
      case "about":
        reply = [
          { text: "DevOpsForge is a premium cloud engineering agency.", type: "output" },
          { text: "We construct self-healing, automated, security-hardened infrastructures", type: "output" },
          { text: "for high-growth startups and modern enterprises using AWS, K8s, and Terraform.", type: "output" },
          { text: "Our designs cut infrastructure overhead by 40% and increase deployment speeds by 10x.", type: "output" },
        ];
        break;
      case "services":
        reply = [
          { text: "🚀 DevOpsForge Services Directory:", type: "output" },
          { text: "  - AWS / Multi-Cloud Setup & Architecture", type: "output" },
          { text: "  - Infrastructure as Code (Terraform & Ansible)", type: "output" },
          { text: "  - Containerization (Docker, Podman, Kubernetes)", type: "output" },
          { text: "  - CI/CD Automations (GitHub Actions, GitLab, Jenkins)", type: "output" },
          { text: "  - Security Audits, WAF, Wazuh Compliance, SIEM Integration", type: "output" },
          { text: "  - Cost Optimization & Reserved Capacity Rightsizing", type: "output" },
        ];
        break;
      case "status":
        reply = [
          { text: "🔍 Infrastructure Cluster Health Dashboard:", type: "output" },
          { text: "  AWS Region: us-east-1 (N. Virginia)", type: "output" },
          { text: "  VPC Status: Active (10.0.0.0/16)", type: "output" },
          { text: "  EKS Nodes: 3 Active, 0 Unhealthy (m5.xlarge)", type: "output" },
          { text: "  CPU load: 38.5% | Memory utilization: 62.4%", type: "output" },
          { text: "  Prometheus Alertmanager: 0 Active alerts", type: "output" },
          { text: "  Security Posture: Harden compliant (SOC2 Audit Pass)", type: "output" },
        ];
        break;
      case "deploy":
        reply = [
          { text: "⚙ Triggering deployment sequence...", type: "system" },
          { text: "  fetching terraform state...", type: "output" },
          { text: "  locking tfstate file...", type: "output" },
          { text: "  applying infrastructure updates...", type: "output" },
          { text: "  ✔ aws_security_group.ingress: Refreshed config.", type: "output" },
          { text: "  ✔ aws_instance.api_server: Re-provisioned successfully.", type: "output" },
          { text: "  ✔ ArgoCD: Deploy commit 7d2f9a1 synchronised.", type: "output" },
          { text: "  Deployment success! Services status: healthy.", type: "system" },
        ];
        break;
      case "clear":
        setHistory([]);
        setInputValue("");
        return;
      case "exit":
        reply = [{ text: "Session ended. Thank you for visiting DevOpsForge.", type: "system" }];
        break;
      default:
        reply = [
          { text: `bash: command not found: ${trimmed}`, type: "error" },
          { text: "Type 'help' to see list of valid DevOpsForge commands.", type: "system" },
        ];
    }

    setHistory([...newHistory, ...reply]);
    setInputValue("");
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    executeCommand(inputValue);
  };

  return (
    <div
      onClick={handleTerminalClick}
      className="glass-panel-glow border-white/10 rounded-2xl p-6 bg-[#030712]/90 shadow-2xl font-mono text-sm leading-relaxed min-h-[380px] flex flex-col relative overflow-hidden select-text cursor-text"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-4 select-none">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500/80" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
          <div className="w-3 h-3 rounded-full bg-green-500/80" />
          <span className="text-slate-400 text-xs ml-2">agent@devopsforge:~/terminal</span>
        </div>
        <div className="flex items-center gap-1 text-[10px] text-slate-500 uppercase tracking-widest">
          <Terminal className="w-3.5 h-3.5 text-cyan-400" />
          <span>Interactive shell</span>
        </div>
      </div>

      {/* Screen logs */}
      <div ref={containerRef} className="flex-1 overflow-y-auto no-scrollbar space-y-1.5 max-h-[280px] mb-4">
        {history.map((line, idx) => (
          <div
            key={idx}
            className={
              line.type === "input"
                ? "text-slate-200"
                : line.type === "system"
                ? "text-cyan-400 font-semibold"
                : line.type === "error"
                ? "text-red-400"
                : "text-slate-400"
            }
          >
            {line.text}
          </div>
        ))}
      </div>

      {/* Form command prompt */}
      <form onSubmit={handleFormSubmit} className="flex items-center gap-1">
        <span className="text-emerald-400 select-none shrink-0">agent@devopsforge:~$</span>
        <input
          ref={inputRef}
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          className="flex-1 bg-transparent border-0 outline-none text-white focus:ring-0 p-0 m-0 caret-cyan-400"
          autoFocus
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck="false"
        />
      </form>

      {/* Scanline visual overlay */}
      <div className="absolute inset-0 scanline pointer-events-none opacity-5" />
    </div>
  );
}
