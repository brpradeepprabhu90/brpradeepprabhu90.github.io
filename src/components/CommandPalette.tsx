import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AudioWaveform,
  Award,
  BookOpen,
  Briefcase,
  Check,
  Cloud,
  Copy,
  Github,
  Home,
  Linkedin,
  Mail,
  MessageSquareQuote,
  Moon,
  Network,
  Search,
  Sun,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { researchPapers } from '../data/research';
import { useTheme } from '../context/ThemeContext';
import { useSound } from '../context/SoundContext';
import type { GlobeMode } from './NeuralGlobeCanvas';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onSelectGlobeMode?: (mode: GlobeMode) => void;
}

interface CommandItem {
  id: string;
  group: string;
  label: string;
  hint?: string;
  icon: React.ReactNode;
  action: () => void;
}

export default function CommandPalette({
  open,
  onClose,
  onSelectGlobeMode,
}: CommandPaletteProps) {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const { enabled: soundEnabled, toggleSound, playTick } = useSound();
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  const goSection = (id: string) => {
    onClose();
    if (window.location.hash === '' || window.location.hash === '#/') {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/', { state: { scrollTo: id } });
    }
  };

  const triggerMode = (mode: GlobeMode) => {
    onSelectGlobeMode?.(mode);
    if (window.location.hash !== '' && window.location.hash !== '#/') {
      navigate('/');
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    onClose();
  };

  const items: CommandItem[] = useMemo(
    () => [
      {
        id: 'nav-home',
        group: 'Navigate',
        label: 'Home — Spatial Observatory',
        hint: '/',
        icon: <Home className="h-4 w-4" />,
        action: () => {
          navigate('/');
          window.scrollTo({ top: 0, behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'nav-research',
        group: 'Navigate',
        label: 'Research Library',
        hint: '/research',
        icon: <BookOpen className="h-4 w-4" />,
        action: () => {
          navigate('/research');
          onClose();
        },
      },
      {
        id: 'nav-experience',
        group: 'Navigate',
        label: 'Engineering & Leadership Timeline',
        hint: '#experience',
        icon: <Briefcase className="h-4 w-4" />,
        action: () => goSection('experience'),
      },
      {
        id: 'nav-credentials',
        group: 'Navigate',
        label: 'Credentials, Education & Honors',
        hint: '#credentials',
        icon: <Award className="h-4 w-4" />,
        action: () => goSection('credentials'),
      },
      {
        id: 'nav-testimonials',
        group: 'Navigate',
        label: 'Peer & Leadership Testimonials',
        hint: '/testimonials',
        icon: <MessageSquareQuote className="h-4 w-4" />,
        action: () => {
          navigate('/testimonials');
          onClose();
        },
      },
      ...researchPapers.map((p) => ({
        id: `paper-${p.slug}`,
        group: 'Research Papers',
        label: p.shortTitle,
        hint: p.category,
        icon: <BookOpen className="h-4 w-4 text-cyan-600 dark:text-[#22D3EE]" />,
        action: () => {
          navigate(`/research/${p.slug}`);
          onClose();
        },
      })),
      {
        id: 'mode-neural',
        group: '3D Observatory Mode',
        label: 'Switch 3D Core → Neural AI',
        hint: 'Synaptic Graph',
        icon: <Network className="h-4 w-4 text-cyan-600 dark:text-[#22D3EE]" />,
        action: () => triggerMode('neural'),
      },
      {
        id: 'mode-cloud',
        group: '3D Observatory Mode',
        label: 'Switch 3D Core → Cloud Mesh',
        hint: 'Kubernetes Pods',
        icon: <Cloud className="h-4 w-4 text-emerald-600 dark:text-[#10B981]" />,
        action: () => triggerMode('cloud'),
      },
      {
        id: 'mode-voice',
        group: '3D Observatory Mode',
        label: 'Switch 3D Core → Voice Wave',
        hint: 'AAC Acoustics',
        icon: <AudioWaveform className="h-4 w-4 text-indigo-500" />,
        action: () => triggerMode('voice'),
      },
      {
        id: 'act-sound',
        group: 'Actions',
        label: `UI Harmonic Sound (${soundEnabled ? 'Mute' : 'Enable'})`,
        icon: soundEnabled ? <Volume2 className="h-4 w-4 text-cyan-600 dark:text-[#22D3EE]" /> : <VolumeX className="h-4 w-4" />,
        action: () => {
          toggleSound();
          onClose();
        },
      },
      {
        id: 'act-theme',
        group: 'Actions',
        label: `Toggle Theme (${theme === 'dark' ? 'Light' : 'Dark'} Mode)`,
        icon: theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />,
        action: () => {
          toggleTheme();
          onClose();
        },
      },
      {
        id: 'act-email',
        group: 'Actions',
        label: copied ? 'Email Copied!' : `Copy Email (${portfolioData.profile.email})`,
        icon: copied ? (
          <Check className="h-4 w-4 text-emerald-500" />
        ) : (
          <Copy className="h-4 w-4" />
        ),
        action: () => {
          navigator.clipboard?.writeText(portfolioData.profile.email).catch(() => {});
          setCopied(true);
          window.setTimeout(() => {
            setCopied(false);
            onClose();
          }, 550);
        },
      },
      {
        id: 'act-linkedin',
        group: 'Actions',
        label: 'Open LinkedIn Profile',
        icon: <Linkedin className="h-4 w-4" />,
        action: () => {
          window.open(portfolioData.profile.linkedinUrl, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'act-github',
        group: 'Actions',
        label: 'Open GitHub Profile',
        icon: <Github className="h-4 w-4" />,
        action: () => {
          window.open(portfolioData.profile.githubUrl, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'act-contact',
        group: 'Actions',
        label: 'Jump to Contact Section',
        icon: <Mail className="h-4 w-4" />,
        action: () => goSection('contact'),
      },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [theme, copied, soundEnabled]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        (item.hint ?? '').toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((i) =>
          filtered.length ? (i - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].action();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, filtered, activeIndex, onClose]);

  const grouped = useMemo(() => {
    const map = new Map<string, CommandItem[]>();
    filtered.forEach((item) => {
      const list = map.get(item.group) ?? [];
      list.push(item);
      map.set(item.group, list);
    });
    return Array.from(map.entries());
  }, [filtered]);

  let flatIdx = -1;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-start justify-center bg-slate-950/60 px-4 pt-[12vh] backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-slate-200 bg-white/95 shadow-2xl backdrop-blur-xl dark:border-[#1F2937] dark:bg-[#111827]/95"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-3.5 dark:border-[#1F2937]">
              <Search className="h-4 w-4 shrink-0 text-cyan-600 dark:text-[#22D3EE]" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to section, paper, 3D mode, or action..."
                className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none dark:text-[#F8FAFC]"
              />
              <kbd className="rounded border border-slate-200 bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] text-slate-500 dark:border-[#1F2937] dark:bg-[#0B0F19] dark:text-slate-400">
                ESC
              </kbd>
            </div>

            {/* Results List */}
            <div className="max-h-[360px] overflow-y-auto p-2">
              {grouped.length === 0 ? (
                <div className="py-10 text-center font-mono text-xs text-slate-500 dark:text-slate-400">
                  No matching commands found.
                </div>
              ) : (
                grouped.map(([group, groupItems]) => (
                  <div key={group} className="mb-2 last:mb-0">
                    <div className="px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-slate-400">
                      {group}
                    </div>
                    {groupItems.map((item) => {
                      flatIdx += 1;
                      const isSelected = flatIdx === activeIndex;
                      const currentIdx = flatIdx;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onMouseEnter={() => setActiveIndex(currentIdx)}
                          onClick={() => {
                            playTick();
                            item.action();
                          }}
                          className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
                            isSelected
                              ? 'bg-cyan-500/15 text-cyan-800 dark:bg-[#22D3EE]/15 dark:text-[#F8FAFC]'
                              : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-[#0B0F19]/60'
                          }`}
                        >
                          <span className="flex items-center gap-3 truncate">
                            <span className="text-slate-500 dark:text-slate-400">
                              {item.icon}
                            </span>
                            <span className="truncate font-medium">
                              {item.label}
                            </span>
                          </span>
                          {item.hint && (
                            <span className="shrink-0 font-mono text-[10px] text-slate-400">
                              {item.hint}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                ))
              )}
            </div>

            {/* Footer Hints */}
            <div className="flex items-center justify-between border-t border-slate-200 px-4 py-2 font-mono text-[10px] text-slate-400 dark:border-[#1F2937]">
              <span>↑↓ navigate • ↵ select</span>
              <span>⌘K / Ctrl+K anytime</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
