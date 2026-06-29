"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ShieldAlert, Cpu, Terminal, DollarSign, BookOpen, Compass, X } from "lucide-react";

interface CommandItem {
  icon: React.ReactNode;
  label: string;
  category: string;
  action: () => void;
}

export default function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
      setSearch("");
    }
  }, [isOpen]);

  const commands: CommandItem[] = [
    // Navigation
    {
      category: "Navigation",
      label: "Go to Main Website",
      icon: <Compass className="w-4 h-4 text-cyan-400" />,
      action: () => {
        router.push("/website");
        setIsOpen(false);
      },
    },
    {
      category: "Navigation",
      label: "Services - What We Offer",
      icon: <Cpu className="w-4 h-4 text-blue-400" />,
      action: () => {
        router.push("/website#services");
        setIsOpen(false);
      },
    },
    {
      category: "Navigation",
      label: "Solutions - Industry Focus",
      icon: <ShieldAlert className="w-4 h-4 text-emerald-400" />,
      action: () => {
        router.push("/website#solutions");
        setIsOpen(false);
      },
    },
    {
      category: "Navigation",
      label: "Case Studies - Success Stories",
      icon: <BookOpen className="w-4 h-4 text-purple-400" />,
      action: () => {
        router.push("/website#case-studies");
        setIsOpen(false);
      },
    },
    {
      category: "Navigation",
      label: "Pricing & Cloud Plans",
      icon: <DollarSign className="w-4 h-4 text-yellow-400" />,
      action: () => {
        router.push("/website#pricing");
        setIsOpen(false);
      },
    },
    {
      category: "Navigation",
      label: "Contact & Consultations",
      icon: <Terminal className="w-4 h-4 text-red-400" />,
      action: () => {
        router.push("/website#contact");
        setIsOpen(false);
      },
    },

    // Tools & Interactive
    {
      category: "Tools & Demos",
      label: "Open Interactive CLI Terminal",
      icon: <Terminal className="w-4 h-4 text-pink-400" />,
      action: () => {
        router.push("/website#terminal");
        setIsOpen(false);
      },
    },
    {
      category: "Tools & Demos",
      label: "Open Cloud Cost Calculator",
      icon: <DollarSign className="w-4 h-4 text-indigo-400" />,
      action: () => {
        router.push("/website#cost-calculator");
        setIsOpen(false);
      },
    },
    {
      category: "Tools & Demos",
      label: "Open AI DevOps Assistant",
      icon: <Cpu className="w-4 h-4 text-orange-400" />,
      action: () => {
        router.push("/website#ai-assistant");
        setIsOpen(false);
      },
    },
  ];

  const filteredCommands = commands.filter((cmd) =>
    cmd.label.toLowerCase().includes(search.toLowerCase()) ||
    cmd.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh] px-4 md:px-0">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-[#050816]/80 backdrop-blur-md"
            onClick={() => setIsOpen(false)}
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ type: "spring", duration: 0.3 }}
            className="relative w-full max-w-xl glass-panel-glow rounded-xl overflow-hidden shadow-2xl flex flex-col border border-white/10"
          >
            {/* Search Input Bar */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10 bg-slate-950/40">
              <Search className="w-5 h-5 text-slate-400 shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Type a command or search page..."
                className="w-full bg-transparent border-0 outline-none text-white text-base placeholder-slate-500 font-sans"
              />
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 rounded-md hover:bg-white/5 text-slate-500 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* List */}
            <div className="max-h-[350px] overflow-y-auto p-2 no-scrollbar">
              {filteredCommands.length > 0 ? (
                Object.entries(
                  filteredCommands.reduce((acc, current) => {
                    if (!acc[current.category]) acc[current.category] = [];
                    acc[current.category].push(current);
                    return acc;
                  }, {} as Record<string, CommandItem[]>)
                ).map(([category, items]) => (
                  <div key={category} className="mb-3">
                    <h3 className="px-3 py-1.5 text-[10px] font-bold text-slate-500 uppercase tracking-wider font-mono">
                      {category}
                    </h3>
                    <div className="space-y-0.5">
                      {items.map((item, index) => (
                        <button
                          key={index}
                          onClick={item.action}
                          className="w-full text-left px-3 py-2.5 rounded-lg flex items-center gap-3 hover:bg-white/5 text-slate-300 hover:text-white transition-all duration-150 font-sans group"
                        >
                          <div className="p-1.5 rounded-md bg-white/5 group-hover:bg-cyan-500/10 transition-colors">
                            {item.icon}
                          </div>
                          <span className="text-sm font-medium flex-1">
                            {item.label}
                          </span>
                          <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[9px] font-mono text-slate-500 bg-white/5 rounded border border-white/5 uppercase select-none">
                            Enter
                          </kbd>
                        </button>
                      ))}
                    </div>
                  </div>
                ))
              ) : (
                <div className="py-12 text-center text-slate-500 text-sm font-sans">
                  No commands found matching &quot;{search}&quot;.
                </div>
              )}
            </div>

            {/* Sticky Command Palette Footer */}
            <div className="px-4 py-2 bg-slate-950/60 border-t border-white/5 flex items-center justify-between text-[10px] text-slate-500 font-mono">
              <span className="flex items-center gap-1.5">
                Press <kbd className="px-1 py-0.5 bg-white/5 rounded border border-white/5">Esc</kbd> to close
              </span>
              <span>
                Search active. {filteredCommands.length} commands found.
              </span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
