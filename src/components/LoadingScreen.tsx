"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const LOADING_STEPS = [
  { text: "Initializing Terraform providers...", delay: 400, type: "cmd" },
  { text: "✔ Provider registry.terraform.io/hashicorp/aws v5.32.0", delay: 200, type: "success" },
  { text: "✔ Provider registry.terraform.io/hashicorp/kubernetes v2.26.0", delay: 200, type: "success" },
  { text: "terraform apply -auto-approve", delay: 400, type: "cmd" },
  { text: "aws_vpc.devopsforge_vpc: Creating...", delay: 300, type: "info" },
  { text: "aws_subnet.public_a: Creating...", delay: 200, type: "info" },
  { text: "aws_vpc.devopsforge_vpc: Creation complete after 3s [ID: vpc-0a7f1e5]", delay: 200, type: "success" },
  { text: "aws_eks_cluster.kubernetes_prod: Creating...", delay: 400, type: "info" },
  { text: "ℹ Provisioning EKS Node Groups (m5.xlarge)...", delay: 300, type: "info" },
  { text: "aws_eks_cluster.kubernetes_prod: Still creating (10s elapsed)...", delay: 300, type: "info" },
  { text: "aws_eks_cluster.kubernetes_prod: Creation complete after 12s [ID: eks-prod]", delay: 200, type: "success" },
  { text: "kubectl apply -f ./kubernetes/deployments/", delay: 400, type: "cmd" },
  { text: "deployment.apps/nginx-ingress-controller created", delay: 250, type: "success" },
  { text: "deployment.apps/devopsforge-api created", delay: 150, type: "success" },
  { text: "service/devopsforge-lb-service created", delay: 150, type: "success" },
  { text: "Initializing Grafana monitoring dashboards...", delay: 350, type: "info" },
  { text: "✔ Prometheus data sources connected successfully", delay: 200, type: "success" },
  { text: "✔ Wazuh SIEM agent activated on nodes", delay: 250, type: "success" },
  { text: "Establishing secure SSL connection to devopsforge.com...", delay: 300, type: "info" },
  { text: "✔ Let's Encrypt Certificate active [Expires: Oct 2026]", delay: 200, type: "success" },
  { text: "Pipeline Deploy Complete. Systems operational.", delay: 400, type: "highlight" },
];

export default function LoadingScreen({ onFinished }: { onFinished: () => void }) {
  const [logs, setLogs] = useState<typeof LOADING_STEPS>([]);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    if (currentStepIndex < LOADING_STEPS.length) {
      const step = LOADING_STEPS[currentStepIndex];
      const timer = setTimeout(() => {
        setLogs((prev) => [...prev, step]);
        setCurrentStepIndex((prev) => prev + 1);
        
        // Advance progress
        const computedProgress = Math.min(
          99,
          Math.floor((currentStepIndex / LOADING_STEPS.length) * 100)
        );
        setProgress(computedProgress);
      }, step.delay);

      return () => clearTimeout(timer);
    } else {
      // Completed last log
      setProgress(100);
      const timer = setTimeout(() => {
        setIsDone(true);
        // Wait for fadeout animation
        setTimeout(() => {
          onFinished();
        }, 600);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [currentStepIndex, onFinished]);

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          className="fixed inset-0 bg-[#050816] z-9999 flex flex-col justify-between p-6 md:p-12 font-mono text-sm overflow-hidden"
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
        >
          {/* Neon decorative background glow */}
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[160px] pointer-events-none" />
          <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[160px] pointer-events-none" />

          {/* Top terminal controls */}
          <div className="flex items-center justify-between border-b border-white/5 pb-4">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-500/60" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/60" />
              <span className="w-3 h-3 rounded-full bg-green-500/60" />
              <span className="text-white/40 text-xs ml-2 select-none">root@devopsforge:~</span>
            </div>
            <div className="text-cyan-400 text-xs select-none uppercase tracking-widest animate-pulse">
              [ STAGE: DEPLOYING ]
            </div>
          </div>

          {/* Core logs content */}
          <div className="flex-1 my-6 overflow-y-auto no-scrollbar flex flex-col justify-end space-y-1.5 max-h-[60vh]">
            <AnimatePresence initial={false}>
              {logs.map((log, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.15 }}
                  className="flex items-start gap-2"
                >
                  {log.type === "cmd" && (
                    <span className="text-cyan-400 font-bold select-none">$</span>
                  )}
                  <span
                    className={
                      log.type === "success"
                        ? "text-emerald-400"
                        : log.type === "cmd"
                        ? "text-cyan-300"
                        : log.type === "highlight"
                        ? "text-yellow-400 font-bold text-base shadow-neon-text"
                        : "text-slate-400"
                    }
                  >
                    {log.text}
                  </span>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Bottom loading bar & stats */}
          <div className="border-t border-white/5 pt-6 flex flex-col gap-4">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <div className="flex gap-4">
                <span>VPC_CIDR: 10.0.0.0/16</span>
                <span className="hidden md:inline">REGION: AWS_US_EAST_1</span>
                <span className="hidden lg:inline">NODES: 3 ACTIVE (EKS)</span>
              </div>
              <span className="text-cyan-400 font-semibold">{progress}% COMPLETE</span>
            </div>

            {/* Simulated progress bar */}
            <div className="w-full h-1 bg-slate-900 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500"
                style={{ width: `${progress}%` }}
                transition={{ duration: 0.1 }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
