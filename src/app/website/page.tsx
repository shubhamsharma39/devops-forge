"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { 
  ArrowRight, Shield, Cpu, Activity, Star, Check, Globe, HelpCircle, 
  Terminal as TermIcon, Mail, Phone, Calendar, ArrowUp, Send, CheckCircle2,
  DollarSign, Clock, BookOpen, User, Github, Instagram, Linkedin, MessageSquare
} from "lucide-react";
import DevOpsForgeLogo from "@/components/DevOpsForgeLogo";
import NetworkBackground from "@/components/NetworkBackground";
import CursorEffect from "@/components/CursorEffect";
import CommandPalette from "@/components/CommandPalette";
import CloudArchitecture from "@/components/CloudArchitecture";
import PipelineAnimation from "@/components/PipelineAnimation";
import K8sCluster from "@/components/K8sCluster";
import InteractiveTerminal from "@/components/InteractiveTerminal";
import DashboardPreview from "@/components/DashboardPreview";
import CostCalculator from "@/components/CostCalculator";
import AiAssistant from "@/components/AiAssistant";

export default function WebsitePage() {
  const [activeTab, setActiveTab] = useState("home");
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [faqOpen, setFaqOpen] = useState<number | null>(null);

  // Contact form state
  const [contactForm, setContactForm] = useState({ name: "", email: "", company: "", msg: "" });
  const [formSent, setFormSent] = useState(false);

  // Monitor scroll for back-to-top button
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleEmailCopy = () => {
    navigator.clipboard.writeText("devopsforge99745@gmail.com");
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSent(true);
    setTimeout(() => {
      setContactForm({ name: "", email: "", company: "", msg: "" });
      setFormSent(false);
    }, 3000);
  };

  const services = [
    {
      title: "Cloud Migration & Architecture",
      desc: "Zero-downtime database and container migrations. Multi-region architectures designed on AWS, GCP, or Azure.",
      features: ["AWS/GCP/Azure setup", "On-premise to cloud", "Disaster recovery replica", "Least-privilege network setup"],
    },
    {
      title: "Kubernetes & Orchestration",
      desc: "Enterprise K8s infrastructure setup using Helm, ArgoCD, and automated node scaling to handle millions of active clients.",
      features: ["AWS EKS & GCP GKE", "Helm charts provisioning", "ArgoCD GitOps configs", "Ingress controllers + DNS auto-ssl"],
    },
    {
      title: "CI/CD Pipeline Automations",
      desc: "Fully automated pipelines running testing, lints, package checks, docker image packing, and releases under 8 minutes.",
      features: ["GitHub Actions & GitLab CI", "Jenkins server automation", "SonarQube & Trivy scan", "Rolling canary rollouts"],
    },
    {
      title: "Security & DevSecOps",
      desc: "Hardening system compliance, IAM policies, and active node protection with Wazuh SIEM security systems.",
      features: ["Wazuh XDR SIEM deployment", "Penetration testing audits", "AWS WAF & DDoS protections", "SSL/TLS automated pipelines"],
    },
    {
      title: "Infrastructure as Code (IaC)",
      desc: "Terraform & Ansible automation templates to deploy duplicate test environment structures in under 5 minutes.",
      features: ["Terraform backend clusters", "Ansible provisioning templates", "State locks & validation", "Configuration compliance audits"],
    },
    {
      title: "Platform Engineering (IDP)",
      desc: "Custom internal developer portals that empower your developers to spin up staging DBs and dev environments with one-click CLI tools.",
      features: ["Self-service environment provision", "Kubernetes namespace config", "Dynamic DNS routing", "Cost alert limits"],
    },
  ];

  const technologies = [
    "AWS", "Azure", "Google Cloud", "Docker", "Kubernetes", "Terraform", "Ansible", 
    "GitHub Actions", "GitLab CI", "Jenkins", "ArgoCD", "Prometheus", "Grafana", 
    "Linux", "NGINX", "Apache", "Redis", "MongoDB", "PostgreSQL", "Helm", 
    "Harbor", "SonarQube", "HashiCorp Vault", "Wazuh SIEM", "Elasticsearch", "Python"
  ];

  const pricingPlans = [
    {
      name: "Startup Build",
      price: "$2,450",
      desc: "Perfect for seed-stage startups needing a production-ready cloud template.",
      features: [
        "Infrastructure as Code (Terraform)",
        "Single-region AWS VPC & Subnets",
        "CI/CD Build & Lint pipelines",
        "Dockerized API Setup on AWS ECS",
        "Let's Encrypt Wildcard SSLs",
        "30 Days Managed support"
      ]
    },
    {
      name: "Business Scale",
      price: "$4,800",
      desc: "For mid-market companies scaling traffic and requiring container security audits.",
      features: [
        "Everything in Startup Build",
        "Multi-region auto-scaling Kubernetes (EKS)",
        "Advanced Trivy & SonarQube pipelines",
        "Aurora Serverless DB integration",
        "Grafana observability dashboards",
        "Wazuh Host Intrusion scans",
        "90 Days Managed support"
      ],
      popular: true
    },
    {
      name: "Enterprise Core",
      price: "$8,500",
      desc: "Full security hardening & compliance frameworks for fintech/healthtech platforms.",
      features: [
        "Everything in Business Scale",
        "SOC2/HIPAA AWS Security Hardening",
        "GitOps Deployment via ArgoCD",
        "Wazuh SIEM central server",
        "DevOps Platform Engineer Portal",
        "Disaster Recovery (RTO < 10m)",
        "180 Days Premium support"
      ]
    }
  ];

  const caseStudies = [
    {
      client: "NeoBank FinTech Inc",
      duration: "3 Months",
      challenge: "Manual releases took 4 hours and database latency caused frequent payment gateway connection errors.",
      solution: "Migrated infrastructure to Multi-AZ AWS EKS cluster, introduced connection pooling, and configured least-privilege AWS WAF and SOC2 compliant policies.",
      metricBefore: "4 Hour Deployments",
      metricAfter: "6 Minute GitOps Deployments",
      costSavings: "38% AWS Bill reduction",
      uptime: "99.99%"
    },
    {
      client: "B2B SaaS Analytics",
      duration: "2 Months",
      challenge: "Legacy VMs were unmonitored, leading to hidden memory leaks that crashed core backend components weekly.",
      solution: "Provisioned Terraform-based structures, deployed Grafana/Prometheus alerting stacks, and containerized dependencies with multi-stage Dockerfiles.",
      metricBefore: "8 Weekly Downtimes",
      metricAfter: "Zero Outages (6 Months)",
      costSavings: "46% Cloud Bill savings",
      uptime: "100%"
    }
  ];

  const faqItems = [
    {
      q: "What is GitOps and how does DevOpsForge implement it?",
      a: "GitOps is an operational framework that takes DevOps best practices used for application development, such as version control, collaboration, compliance, and CI/CD, and applies them to infrastructure automation. DevOpsForge implements GitOps using ArgoCD and Kubernetes, ensuring that any commit pushed to your git repository automatically updates the target environment."
    },
    {
      q: "How do you handle cloud security and compliance audits?",
      a: "We deploy secure-by-default blueprints. This includes least-privilege IAM policies, AWS KMS keys encryption, VPC network peering isolation, and active log auditing via CloudTrail. We also integrate Wazuh SIEM security systems that actively scan containers and server hosts for CVE anomalies to guarantee seamless SOC2, ISO27001, and HIPAA audits."
    },
    {
      q: "Can you help optimize our current monthly AWS/GCP bills?",
      a: "Absolutely. We perform deep usage analysis using tools like AWS Cost Explorer and CloudWatch. We target over-provisioned CPU nodes, configure automated scaling policies (scaling down dev/stage systems outside working hours), setup Spot Instance node pools for Kubernetes, and enforce caching. This typically reduces billing by 30% to 50% immediately."
    },
    {
      q: "Do you offer post-implementation support and maintenance?",
      a: "Yes. Every contract includes a dedicated post-launch support period (ranging from 30 to 180 days). We also offer monthly managed service plans where we maintain security patches, respond to Prometheus alerts, optimize resources, and scale pods as your traffic expands."
    }
  ];

  const timelineItems = [
    { year: "2023", event: "DevOpsForge Founded", desc: "Launched as an infrastructure consultancy targeting seed-stage startups." },
    { year: "2024", event: "Kubernetes & GitOps standardisation", desc: "Migrated 40+ legacy server arrays to auto-healing EKS container setups." },
    { year: "2025", event: "Security & DevSecOps Suite", desc: "Integrated Wazuh SIEM threat analysis systems as standard packages." },
    { year: "2026", event: "Enterprise-grade Cloud Agency", desc: "Managing cloud resources valued at millions for startups globally." }
  ];

  return (
    <div className="relative min-h-screen bg-[#050816] text-[#ededed] overflow-x-hidden flex flex-col justify-between selection:bg-cyan-500/20 selection:text-white">
      {/* Custom Glowing Cursor */}
      <CursorEffect />

      {/* Global Command Palette Ctrl+K handler */}
      <CommandPalette />

      {/* Network background nodes */}
      <NetworkBackground />

      {/* Navigation Header */}
      <header className="sticky top-0 z-40 w-full border-b border-white/5 bg-[#050816]/75 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/">
            <DevOpsForgeLogo showText={true} />
          </Link>
          
          <nav className="hidden lg:flex items-center gap-6 font-mono text-xs text-slate-400">
            <a href="#home" className="hover:text-cyan-400 transition-colors">HOME</a>
            <a href="#services" className="hover:text-cyan-400 transition-colors">SERVICES</a>
            <a href="#architecture" className="hover:text-cyan-400 transition-colors">ARCHITECTURE</a>
            <a href="#pipeline" className="hover:text-cyan-400 transition-colors">PIPELINE</a>
            <a href="#k8s" className="hover:text-cyan-400 transition-colors">K8S SIM</a>
            <a href="#metrics" className="hover:text-cyan-400 transition-colors">DASHBOARD</a>
            <a href="#cost-calculator" className="hover:text-cyan-400 transition-colors">PRICING</a>
            <a href="#about" className="hover:text-cyan-400 transition-colors">ABOUT</a>
            <a href="#contact" className="hover:text-cyan-400 transition-colors">CONTACT</a>
          </nav>

          <div className="flex items-center gap-3">
            {/* Ctrl+K indicator */}
            <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded bg-slate-900 border border-white/5 text-[9px] font-mono text-slate-500">
              <kbd>Ctrl</kbd>+<kbd>K</kbd>
            </span>
            <a
              href="#contact"
              className="px-4 py-2 bg-cyan-500/10 hover:bg-cyan-500/25 border border-cyan-500/35 hover:border-cyan-500/60 text-cyan-400 rounded-full font-mono text-[11px] tracking-wider transition-all duration-200"
            >
              CONSULTATION
            </a>
          </div>
        </div>
      </header>

      {/* Master Content */}
      <main className="flex-1 max-w-7xl mx-auto px-6 py-12 md:py-20 relative z-10 space-y-32">
        
        {/* Section 1: Hero */}
        <section id="home" className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[70vh]">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-[10px] font-mono tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
              SYSTEM ACTIVE & PROVISIONED
            </div>
            <h1 className="text-4xl md:text-6xl font-black font-display tracking-tight text-white leading-[1.1]">
              Automate Delivery. <br />
              <span className="text-gradient-cyan-purple">Scale Infrastructure.</span>
            </h1>
            <p className="text-slate-400 text-sm md:text-base leading-relaxed font-sans max-w-xl">
              DevOpsForge engineers scalable cloud infrastructure, automated GitOps CI/CD pipelines, hardened Kubernetes clusters, and centralized security monitoring for fast-growing startups and enterprises.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <a
                href="#contact"
                className="px-6 py-3.5 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-lg font-display text-xs font-bold tracking-wider hover:scale-102 hover:shadow-lg hover:shadow-cyan-500/10 transition-all duration-200"
              >
                BOOK FREE CONSULTATION
              </a>
              <a
                href="#services"
                className="px-6 py-3.5 bg-slate-900/60 hover:bg-slate-900 border border-white/5 hover:border-white/15 text-slate-300 hover:text-white rounded-lg font-display text-xs font-bold tracking-wider transition-all duration-200"
              >
                EXPLORE SERVICES
              </a>
            </div>
          </div>

          {/* Interactive Shell terminal beside Hero */}
          <div>
            <InteractiveTerminal />
          </div>
        </section>

        {/* Section 2: Services */}
        <section id="services" className="space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest block font-bold">
              Agency Capabilities
            </span>
            <h2 className="text-3xl md:text-4xl font-bold font-display text-white">
              Cloud Infrastructure Services
            </h2>
            <p className="text-slate-400 text-xs md:text-sm leading-relaxed font-sans">
              Every system we deliver is hardened, self-healing, fully documented, and built using Infrastructure as Code templates.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, idx) => (
              <div
                key={idx}
                className="glass-panel p-6 rounded-2xl border border-white/5 hover:border-cyan-500/25 hover:bg-[#0c1428]/45 transition-all duration-300 flex flex-col justify-between group interactive-card"
              >
                <div className="space-y-4">
                  <div className="w-10 h-10 rounded-lg bg-cyan-500/10 text-cyan-400 flex items-center justify-center border border-cyan-500/20 group-hover:bg-cyan-500/20 group-hover:text-white transition-colors duration-300">
                    <Cpu className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-white font-mono">{s.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed font-sans">{s.desc}</p>
                </div>

                <ul className="space-y-2 mt-6 border-t border-white/5 pt-4">
                  {s.features.map((f, fIdx) => (
                    <li key={fIdx} className="flex items-center gap-2 text-[10px] font-mono text-slate-400">
                      <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Section 3: Interactive Cloud Architecture */}
        <section id="architecture" className="space-y-8">
          <div className="max-w-2xl">
            <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest block font-bold mb-1">
              AWS Blueprints
            </span>
            <h2 className="text-2xl md:text-3xl font-bold font-display text-white">
              Hardened Multi-AZ Cloud Architecture
            </h2>
            <p className="text-xs text-slate-400 leading-relaxed font-sans mt-2">
              Inspect how data flows through a typical secure microservice environment built by DevOpsForge. Click nodes to run queries.
            </p>
          </div>
          <CloudArchitecture />
        </section>

        {/* Section 4: Technologies Grid */}
        <section className="space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest block font-bold">
              Tech Stack
            </span>
            <h2 className="text-3xl md:text-4xl font-bold font-display text-white">
              Ecosystem Technologies
            </h2>
            <p className="text-slate-400 text-xs md:text-sm leading-relaxed font-sans">
              We leverage battle-tested tools to automate deployments, ensure security compliance, and optimize compute costs.
            </p>
          </div>

          {/* Grid of tech logos */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-4">
            {technologies.map((tech, idx) => (
              <div
                key={idx}
                className="bg-slate-950/40 p-4 rounded-xl border border-white/5 flex flex-col items-center justify-center text-center font-mono text-xs text-slate-400 hover:text-cyan-400 hover:border-cyan-500/20 hover:bg-slate-900/60 transition-all duration-200 shadow-md group select-none"
              >
                <div className="w-8 h-8 rounded-full bg-white/5 group-hover:bg-cyan-500/10 flex items-center justify-center mb-2.5 transition-colors">
                  <Activity className="w-3.5 h-3.5 text-slate-500 group-hover:text-cyan-400" />
                </div>
                <span className="font-semibold text-[11px] truncate w-full">{tech}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Section 5: Pipeline & GitOps */}
        <section id="pipeline" className="space-y-8">
          <div className="max-w-2xl">
            <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest block font-bold mb-1">
              CI/CD Automation
            </span>
            <h2 className="text-2xl md:text-3xl font-bold font-display text-white">
              GitOps Continuous Delivery Pipelines
            </h2>
            <p className="text-xs text-slate-400 leading-relaxed font-sans mt-2">
              See the lifecycle of a single code commit as it passes safety audits, builds, scans, and triggers ArgoCD rollouts automatically.
            </p>
          </div>
          <div className="glass-panel p-6 rounded-2xl border border-white/5">
            <PipelineAnimation />
          </div>
        </section>

        {/* Section 6: Kubernetes Cluster & Self-Healing */}
        <section id="k8s" className="space-y-8">
          <div className="max-w-2xl">
            <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest block font-bold mb-1">
              Container Orchestration
            </span>
            <h2 className="text-2xl md:text-3xl font-bold font-display text-white">
              Kubernetes Resiliency & Self-Healing
            </h2>
            <p className="text-xs text-slate-400 leading-relaxed font-sans mt-2">
              Launch backend API replica pods. Simulate a node hardware failure to watch how K8s self-healing mechanisms reschedule work.
            </p>
          </div>
          <K8sCluster />
        </section>

        {/* Section 7: Observability Dashboard & Grafana */}
        <section id="metrics" className="space-y-8">
          <div className="max-w-2xl">
            <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest block font-bold mb-1">
              Observability
            </span>
            <h2 className="text-2xl md:text-3xl font-bold font-display text-white">
              Prometheus metrics & alerting
            </h2>
            <p className="text-xs text-slate-400 leading-relaxed font-sans mt-2">
              Observed telemetry in real-time. DevOpsForge sets up alerts for connection latency spikes, disk capacities, and memory usage.
            </p>
          </div>
          <DashboardPreview />
        </section>

        {/* Section 8: Cost Calculator & Savings */}
        <section id="cost-calculator" className="space-y-8">
          <div className="max-w-2xl">
            <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest block font-bold mb-1">
              FinOps Optimization
            </span>
            <h2 className="text-2xl md:text-3xl font-bold font-display text-white">
              AWS/K8s Pricing & Resource Calculator
            </h2>
            <p className="text-xs text-slate-400 leading-relaxed font-sans mt-2">
              Contrasts standard unoptimized setups against Spot configurations, rightsized databases, and CDN caching policies.
            </p>
          </div>
          <CostCalculator />
        </section>

        {/* Section 9: Case Studies (Before & After) */}
        <section id="case-studies" className="space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest block font-bold">
              Success Stories
            </span>
            <h2 className="text-3xl md:text-4xl font-bold font-display text-white">
              Enterprise Case Studies
            </h2>
            <p className="text-slate-400 text-xs md:text-sm leading-relaxed font-sans">
              Real-world architectures built by DevOpsForge that unlocked immediate efficiency gains.
            </p>
          </div>

          <div className="space-y-8">
            {caseStudies.map((cs, idx) => (
              <div
                key={idx}
                className="glass-panel p-6 md:p-8 rounded-2xl border border-white/5 grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch"
              >
                {/* Context */}
                <div className="lg:col-span-2 space-y-6 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <span className="px-2.5 py-1 bg-white/5 border border-white/5 rounded text-xs font-mono text-cyan-400">
                        {cs.client}
                      </span>
                      <span className="text-xs text-slate-500 font-mono">Duration: {cs.duration}</span>
                    </div>
                    <h3 className="text-lg font-bold text-white font-mono">Infrastructure Transformation</h3>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <span className="text-[10px] font-mono text-slate-500 block mb-1">THE CHALLENGE</span>
                      <p className="text-xs text-slate-400 leading-relaxed font-sans">{cs.challenge}</p>
                    </div>
                    <div>
                      <span className="text-[10px] font-mono text-slate-500 block mb-1">OUR SOLUTION</span>
                      <p className="text-xs text-slate-400 leading-relaxed font-sans">{cs.solution}</p>
                    </div>
                  </div>
                </div>

                {/* Metrics */}
                <div className="bg-slate-950/60 p-6 rounded-xl border border-white/5 flex flex-col justify-between min-h-[220px]">
                  <div className="space-y-4">
                    <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest block font-semibold">
                      PERFORMANCE METRICS
                    </span>
                    
                    <div className="space-y-3 font-mono">
                      <div className="flex justify-between items-center text-xs py-1 border-b border-white/5">
                        <span className="text-slate-500">Deploy Cycle:</span>
                        <span className="text-red-400 line-through text-[11px] mr-2">{cs.metricBefore}</span>
                        <span className="text-emerald-400 font-semibold">{cs.metricAfter}</span>
                      </div>
                      <div className="flex justify-between items-center text-xs py-1 border-b border-white/5">
                        <span className="text-slate-500">Cloud Bill:</span>
                        <span className="text-emerald-400 font-semibold">{cs.costSavings}</span>
                      </div>
                      <div className="flex justify-between items-center text-xs py-1">
                        <span className="text-slate-500">SLA Uptime:</span>
                        <span className="text-cyan-400 font-semibold">{cs.uptime} Uptime</span>
                      </div>
                    </div>
                  </div>

                  <div className="text-[9px] font-mono text-slate-500 mt-6 pt-4 border-t border-white/5">
                    Verified Deployment Audit
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 10: AI Consultant Chat Widget */}
        <section id="ai-assistant" className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          <div className="lg:col-span-1 space-y-6 flex flex-col justify-between py-2">
            <div>
              <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest block font-bold mb-1">
                Resource Center
              </span>
              <h2 className="text-2xl md:text-3xl font-bold font-display text-white">
                DevOps AI Agent Assistant
              </h2>
              <p className="text-xs text-slate-400 leading-relaxed font-sans mt-2">
                Have specific technical questions about deployment caching, VPC peering settings, or Trivy vulnerability checks? Query our automated DevOps AI assistant for immediate feedback.
              </p>
            </div>
            
            <div className="bg-slate-950/20 border border-white/5 p-4 rounded-xl flex items-center gap-3">
              <BookOpen className="w-5 h-5 text-purple-400 shrink-0 animate-pulse" />
              <div>
                <span className="text-[9px] font-mono text-slate-500 block uppercase">Download profile</span>
                <span className="text-xs font-bold text-slate-300 hover:text-white cursor-pointer transition-colors font-mono">
                  Company Profile PDF (2.4 MB)
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <AiAssistant />
          </div>
        </section>

        {/* Section 11: Pricing Cards */}
        <section id="pricing" className="space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest block font-bold">
              Services Catalog
            </span>
            <h2 className="text-3xl md:text-4xl font-bold font-display text-white">
              Predictable Cloud Pricing
            </h2>
            <p className="text-slate-400 text-xs md:text-sm leading-relaxed font-sans">
              Select a flat-rate infrastructure rollout package. No hidden consulting fees.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {pricingPlans.map((plan, idx) => (
              <div
                key={idx}
                className={`glass-panel p-6 rounded-2xl border flex flex-col justify-between relative transition-all duration-300 hover:scale-[1.02] ${
                  plan.popular 
                    ? "border-cyan-500/40 bg-cyan-950/5 shadow-[0_0_20px_rgba(6,182,212,0.05)]" 
                    : "border-white/5"
                }`}
              >
                {plan.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-gradient-to-r from-cyan-500 to-blue-500 text-[9px] font-mono font-bold uppercase tracking-widest rounded-full text-white">
                    MOST POPULAR
                  </span>
                )}

                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-bold text-white font-mono">{plan.name}</h3>
                    <p className="text-xs text-slate-500 font-sans mt-1.5">{plan.desc}</p>
                  </div>

                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-extrabold font-mono text-white">{plan.price}</span>
                    <span className="text-xs text-slate-500 font-sans">/ flat-rate setup</span>
                  </div>

                  <ul className="space-y-3 pt-6 border-t border-white/5">
                    {plan.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2.5 text-xs text-slate-400">
                        <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="#contact"
                  className={`w-full mt-8 py-3 text-center rounded-lg font-display text-xs font-bold tracking-wider transition-colors duration-200 ${
                    plan.popular
                      ? "bg-cyan-500 hover:bg-cyan-600 text-white"
                      : "bg-slate-900 hover:bg-slate-800 text-slate-300"
                  }`}
                >
                  GET STARTED
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* Section 12: About & Timeline */}
        <section id="about" className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          <div className="space-y-6">
            <div>
              <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest block font-bold mb-1">
                Company History
              </span>
              <h2 className="text-2xl md:text-3xl font-bold font-display text-white">
                Our Cloud Journey & Timeline
              </h2>
              <p className="text-xs text-slate-400 leading-relaxed font-sans mt-2">
                We believe that DevOps is not just a role, but an operational philosophy of efficiency.
              </p>
            </div>

            <div className="space-y-4">
              <div className="p-4 bg-slate-950/40 border border-white/5 rounded-xl space-y-1.5">
                <span className="text-[9px] font-mono text-slate-500 block uppercase">MISSION</span>
                <p className="text-xs text-slate-300 font-sans leading-relaxed">
                  To empower engineering teams to ship features 10x faster without worrying about server downtimes or security leaks.
                </p>
              </div>
              <div className="p-4 bg-slate-950/40 border border-white/5 rounded-xl space-y-1.5">
                <span className="text-[9px] font-mono text-slate-500 block uppercase">CERTIFICATIONS</span>
                <p className="text-xs text-slate-300 font-sans leading-relaxed">
                  AWS Certified DevOps Engineers, Certified Kubernetes Administrators (CKA), Terraform Associates.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-8 pl-0 lg:pl-6 relative border-l border-white/5 ml-0 lg:ml-6">
            {timelineItems.map((item, idx) => (
              <div key={idx} className="relative pl-6 space-y-2">
                <span className="absolute -left-1.5 top-1.5 w-3 h-3 rounded-full bg-cyan-400 border-2 border-slate-950" />
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono font-bold text-cyan-400">{item.year}</span>
                  <h4 className="text-sm font-bold text-white font-mono">{item.event}</h4>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed font-sans">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 13: FAQ Accordion */}
        <section className="space-y-12 max-w-3xl mx-auto">
          <div className="text-center space-y-3">
            <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest block font-bold">
              Technical QA
            </span>
            <h2 className="text-3xl md:text-4xl font-bold font-display text-white">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {faqItems.map((item, idx) => {
              const isOpen = faqOpen === idx;
              return (
                <div key={idx} className="glass-panel rounded-xl border border-white/5 overflow-hidden">
                  <button
                    onClick={() => setFaqOpen(isOpen ? null : idx)}
                    className="w-full text-left px-5 py-4 flex items-center justify-between text-slate-300 hover:text-white font-mono text-xs md:text-sm font-semibold transition-colors"
                  >
                    <span>{item.q}</span>
                    <HelpCircle className={`w-4 h-4 text-cyan-400 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-xs text-slate-400 leading-relaxed border-t border-white/5 font-sans">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Section 14: Contact Form */}
        <section id="contact" className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
          <div className="space-y-8 flex flex-col justify-between">
            <div className="space-y-4">
              <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest block font-bold">
                Get In Touch
              </span>
              <h2 className="text-3xl md:text-4xl font-bold font-display text-white leading-tight">
                Let&apos;s Build Something <br />
                Solid Together.
              </h2>
              <p className="text-xs text-slate-400 leading-relaxed font-sans max-w-md">
                Ready to optimize your deployment workflows and audit cloud vulnerabilities? Shoot us a message or schedule a consultation call.
              </p>
            </div>

            <div className="space-y-4 font-mono text-xs text-slate-400">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white/5 rounded border border-white/5 text-cyan-400">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[9px] text-slate-500 block uppercase">Email</span>
                  <button 
                    onClick={handleEmailCopy}
                    className="hover:text-white transition-colors cursor-pointer text-left"
                  >
                    devopsforge99745@gmail.com {copiedEmail && <span className="text-[10px] text-emerald-400 ml-1.5">(Copied!)</span>}
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2 bg-white/5 rounded border border-white/5 text-cyan-400">
                  <Instagram className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[9px] text-slate-500 block uppercase">Instagram</span>
                  <a href="https://instagram.com/devops.forge" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                    @devops.forge
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2 bg-white/5 rounded border border-white/5 text-cyan-400">
                  <Calendar className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[9px] text-slate-500 block uppercase">Calendly Booking</span>
                  <a href="https://calendly.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                    Schedule a 30m Free Call
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-panel-glow border-white/10 rounded-2xl p-6 md:p-8 bg-slate-950/40">
            {formSent ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4">
                <CheckCircle2 className="w-12 h-12 text-emerald-400 animate-bounce" />
                <h3 className="text-base font-bold text-white font-mono">Inquiry Registered</h3>
                <p className="text-xs text-slate-400 font-sans max-w-xs leading-relaxed">
                  We reply to all inquiries within 24 hours. Check your inbox for confirmation details!
                </p>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-4">
                <h3 className="text-base font-bold text-white font-mono mb-4 border-b border-white/5 pb-3">
                  Submit Project Details
                </h3>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-mono text-slate-500 uppercase">Your Name</label>
                    <input
                      type="text"
                      required
                      value={contactForm.name}
                      onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                      className="w-full bg-slate-900/60 border border-white/5 rounded-lg px-3.5 py-2.5 text-xs focus:border-cyan-500/35 outline-none font-sans"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-mono text-slate-500 uppercase">Your Email</label>
                    <input
                      type="email"
                      required
                      value={contactForm.email}
                      onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                      className="w-full bg-slate-900/60 border border-white/5 rounded-lg px-3.5 py-2.5 text-xs focus:border-cyan-500/35 outline-none font-sans"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-slate-500 uppercase">Company Name</label>
                  <input
                    type="text"
                    required
                    value={contactForm.company}
                    onChange={(e) => setContactForm({ ...contactForm, company: e.target.value })}
                    className="w-full bg-slate-900/60 border border-white/5 rounded-lg px-3.5 py-2.5 text-xs focus:border-cyan-500/35 outline-none font-sans"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-slate-500 uppercase">Project Outline</label>
                  <textarea
                    rows={4}
                    required
                    value={contactForm.msg}
                    onChange={(e) => setContactForm({ ...contactForm, msg: e.target.value })}
                    placeholder="e.g. AWS cluster cost optimization or Kubernetes migration help..."
                    className="w-full bg-slate-900/60 border border-white/5 rounded-lg px-3.5 py-2.5 text-xs focus:border-cyan-500/35 outline-none font-sans"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/35 hover:border-cyan-500/60 text-cyan-400 text-xs font-mono font-bold rounded-lg tracking-wider transition-colors cursor-pointer flex items-center justify-center gap-2"
                >
                  <Send className="w-3.5 h-3.5" />
                  SUBMIT INQUIRY
                </button>
              </form>
            )}
          </div>
        </section>

      </main>

      {/* Floating Action / Back-to-Top Button */}
      {showScrollTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-6 right-6 z-40 p-3 bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/35 rounded-full text-cyan-400 hover:text-white transition-all duration-200 cursor-pointer shadow-lg shadow-cyan-500/5 animate-[bounce_3s_infinite]"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}

      {/* Cookie Consent Banner */}
      <div className="fixed bottom-6 left-6 z-40 max-w-xs glass-panel p-4 rounded-xl border border-white/10 flex flex-col gap-3">
        <span className="text-[10px] font-sans text-slate-400 leading-relaxed">
          We use cookies to measure traffic and optimize system performance metrics.
        </span>
        <div className="flex gap-2">
          <button className="px-3 py-1.5 bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/25 text-cyan-400 text-[10px] font-mono rounded cursor-pointer transition-colors">
            ACCEPT ALL
          </button>
          <button className="px-3 py-1.5 hover:bg-white/5 text-slate-500 text-[10px] font-mono rounded cursor-pointer transition-colors">
            DECLINE
          </button>
        </div>
      </div>

      {/* Detailed Footer */}
      <footer className="w-full border-t border-white/5 bg-[#030611] py-16 relative z-10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Col 1 */}
          <div className="space-y-4">
            <DevOpsForgeLogo />
            <p className="text-xs text-slate-500 leading-relaxed font-sans max-w-xs">
              World-class premium DevOps engineering & cloud solutions. hard-securing platforms worth millions.
            </p>
          </div>

          {/* Col 2 */}
          <div className="space-y-3 font-mono text-xs">
            <span className="text-slate-400 font-bold uppercase block">SERVICES</span>
            <ul className="space-y-2 text-slate-500">
              <li><a href="#services" className="hover:text-white">Cloud Migrations</a></li>
              <li><a href="#services" className="hover:text-white">Kubernetes Setup</a></li>
              <li><a href="#services" className="hover:text-white">GitOps Pipelines</a></li>
              <li><a href="#services" className="hover:text-white">Security Auditing</a></li>
            </ul>
          </div>

          {/* Col 3 */}
          <div className="space-y-3 font-mono text-xs">
            <span className="text-slate-400 font-bold uppercase block">INTERACTIVE DEMOS</span>
            <ul className="space-y-2 text-slate-500">
              <li><a href="#k8s" className="hover:text-white">Kubernetes Scaling</a></li>
              <li><a href="#pipeline" className="hover:text-white">CI/CD Pipeline</a></li>
              <li><a href="#cost-calculator" className="hover:text-white">Cost Estimator</a></li>
              <li><a href="#ai-assistant" className="hover:text-white">AI Assistant Chat</a></li>
            </ul>
          </div>

          {/* Col 4 */}
          <div className="space-y-3 font-mono text-xs">
            <span className="text-slate-400 font-bold uppercase block">COMPLIANCE</span>
            <ul className="space-y-2 text-slate-500">
              <li>SOC2 Security Compliant</li>
              <li>HIPAA Health Audited</li>
              <li>ISO 27001 Certified</li>
              <li>OWASP Web Compliance</li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px] text-slate-500">
          <span>© {new Date().getFullYear()} DevOpsForge. All rights reserved.</span>
          <div className="flex gap-6">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">PRIVACY POLICY</Link>
            <Link href="/terms-of-service" className="hover:text-white transition-colors">TERMS OF SERVICE</Link>
            <Link href="/cookie-policy" className="hover:text-white transition-colors">COOKIE POLICY</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
