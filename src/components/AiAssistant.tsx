"use client";

import { useState } from "react";
import { MessageSquare, Send, Bot, User, RefreshCw, Sparkles } from "lucide-react";

interface Message {
  text: string;
  sender: "user" | "bot";
}

const PRESET_QUESTIONS = [
  { label: "AWS Cost Optimization", q: "How does DevOpsForge achieve a 40%+ reduction in AWS billing?" },
  { label: "Kubernetes Resilience", q: "How do you design zero-downtime deployments on Kubernetes?" },
  { label: "CI/CD Speedups", q: "What is your pipeline strategy for cutting build times?" },
];

const BOT_RESPONSES: Record<string, string> = {
  "how does devopsforge achieve a 40%+ reduction in aws billing?": 
    "We optimize costs using four primary strategies: (1) Automated rightsizing of instances based on CloudWatch metrics, (2) Implementing Spot Instances for stateless containers & worker nodes, (3) Purchasing Savings Plans / Reserved Instances based on baseline workload metrics, and (4) Utilizing CloudFront CDN to cache static content and reduce database connection scaling overhead. Typically, we cut monthly cloud bills by 35% to 50% in the first 30 days.",
  
  "how do you design zero-downtime deployments on kubernetes?": 
    "Our Kubernetes setups achieve zero downtime via: (1) Rolling updates with readiness & liveness probes to prevent bad releases from shifting traffic, (2) Horizontal Pod Autoscaling (HPA) to scale replicas dynamically with demand, (3) Helm chart version controls to allow 1-click rollbacks, and (4) ArgoCD GitOps to synchronize the cluster state with git commits automatically. Network policies and pod disruption budgets ensure persistent client request routing during updates.",
  
  "what is your pipeline strategy for cutting build times?": 
    "We speed up pipelines by: (1) Multi-stage Docker builds to keep container sizes small, (2) Dependency caching (npm/pip/docker layers) to avoid rebuilding static structures from scratch, (3) Parallel execution of lints, unit testing, and vulnerability checks, and (4) Self-hosted runner scaling (using spot VMs). We frequently trim deploy times down from 45 minutes to under 8 minutes.",
};

export default function AiAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      text: "Hello! I am the DevOpsForge AI Assistant. Ask me anything about our cloud architecture, Kubernetes scaling, or CI/CD pipelines.",
      sender: "bot",
    },
  ]);
  const [inputVal, setInputVal] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const sendMessage = (text: string) => {
    if (!text.trim() || isTyping) return;

    const userMsg: Message = { text, sender: "user" };
    setMessages((prev) => [...prev, userMsg]);
    setInputVal("");
    setIsTyping(true);

    // Fetch response from FastAPI Python backend
    const fetchResponse = async () => {
      try {
        const res = await fetch("/api/consultant", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ message: text }),
        });
        if (res.ok) {
          const data = await res.json();
          setMessages((prev) => [...prev, { text: data.reply, sender: "bot" }]);
          setIsTyping(false);
          return;
        }
      } catch (err) {
        // Fallback silently to client-side logic below
      }

      // Local simulation fallback
      const q = text.toLowerCase().trim();
      let responseText = "That's a great question! For custom deployments, our DevOps engineers analyze your codebase, database scaling factors, and networking rules to architect a tailored AWS/Kubernetes structure. Please drop us a line at devopsforge99745@gmail.com for a detailed consultation call!";

      // Check presets
      for (const [key, val] of Object.entries(BOT_RESPONSES)) {
        if (q.includes(key) || key.includes(q)) {
          responseText = val;
          break;
        }
      }

      setMessages((prev) => [...prev, { text: responseText, sender: "bot" }]);
      setIsTyping(false);
    };

    // Simulate natural typing delay (800ms)
    setTimeout(fetchResponse, 800);
  };

  return (
    <div className="glass-panel rounded-2xl p-6 md:p-8 flex flex-col justify-between min-h-[450px]">
      <div>
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-5">
          <div className="flex items-center gap-2">
            <Bot className="w-5 h-5 text-cyan-400" />
            <h3 className="text-sm font-bold tracking-wider uppercase text-cyan-400 font-mono">
              AI Solutions Consultant
            </h3>
          </div>
          <Sparkles className="w-4 h-4 text-purple-400 animate-pulse" />
        </div>

        {/* Preset suggestions */}
        {messages.length === 1 && (
          <div className="mb-5 space-y-2">
            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">
              Suggested topics:
            </span>
            <div className="flex flex-wrap gap-2">
              {PRESET_QUESTIONS.map((pq, idx) => (
                <button
                  key={idx}
                  onClick={() => sendMessage(pq.q)}
                  className="px-3 py-1.5 bg-slate-900/60 hover:bg-cyan-500/10 border border-white/5 hover:border-cyan-500/20 text-slate-300 hover:text-cyan-400 rounded-lg text-xs font-sans transition-all duration-200 text-left"
                >
                  {pq.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Chat log */}
        <div className="space-y-4 max-h-[220px] overflow-y-auto no-scrollbar mb-5 pr-2">
          {messages.map((m, idx) => (
            <div
              key={idx}
              className={`flex items-start gap-2.5 ${m.sender === "user" ? "flex-row-reverse" : ""}`}
            >
              <div
                className={`p-1.5 rounded ${
                  m.sender === "user" ? "bg-purple-500/15 text-purple-400" : "bg-cyan-500/15 text-cyan-400"
                } shrink-0`}
              >
                {m.sender === "user" ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>
              <div
                className={`p-3 rounded-xl text-xs leading-relaxed max-w-[80%] font-sans ${
                  m.sender === "user"
                    ? "bg-purple-500/10 border border-purple-500/20 text-slate-200"
                    : "bg-slate-900/60 border border-white/5 text-slate-300"
                }`}
              >
                {m.text}
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex items-center gap-2 text-[10px] font-mono text-slate-500">
              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
              <span>Agent is reviewing runbooks...</span>
            </div>
          )}
        </div>
      </div>

      {/* Input controls */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendMessage(inputVal);
        }}
        className="flex gap-2 border-t border-white/5 pt-4 mt-auto"
      >
        <input
          type="text"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          placeholder="Ask a custom question..."
          className="flex-1 bg-slate-900/60 border border-white/5 focus:border-cyan-500/35 outline-none rounded-lg px-3.5 py-2.5 text-xs text-white placeholder-slate-500 font-sans"
        />
        <button
          type="submit"
          className="p-2.5 bg-cyan-500/10 hover:bg-cyan-500/25 border border-cyan-500/35 hover:border-cyan-500/60 text-cyan-400 rounded-lg transition-colors cursor-pointer"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
