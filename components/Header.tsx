"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Award,
  Briefcase,
  Check,
  Copy,
  FileDown,
  FolderGit2,
  Layers,
  Menu,
  Search,
  X,
  ArrowUpRight,
} from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { AskModal } from "./AskModal";
import { TypingTestModal } from "./TypingTestModal";
import { publicPath } from "@/lib/site-path";
import { playPress, playTick } from "@/lib/sound";

const PRIMARY_LINKS = [
  { label: "Projects", href: "#projects", icon: FolderGit2 },
  { label: "SEO & GEO", href: "#seo", icon: Search },
  { label: "Experience", href: "#experience", icon: Briefcase },
  { label: "Stack", href: "#stack", icon: Layers },
  { label: "Certificates", href: "#certificates", icon: Award },
];

const QUICK_ANCHORS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [askOpen, setAskOpen] = useState(false);
  const [typingOpen, setTypingOpen] = useState(false);
  const [clocks, setClocks] = useState<{ pht: string; et: string } | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  const copyEmail = async () => {
    playPress();
    try {
      await navigator.clipboard.writeText("johnkenttblancaflor@gmail.com");
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {}
  };

  useEffect(() => {
    const update = () => {
      const now = new Date();
      try {
        const pht = new Intl.DateTimeFormat("en-US", {
          timeZone: "Asia/Manila",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(now);
        const et = new Intl.DateTimeFormat("en-US", {
          timeZone: "America/New_York",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }).format(now);
        setClocks({ pht, et });
      } catch {
        setClocks(null);
      }
    };
    update();
    const timer = setInterval(update, 15000);
    return () => clearInterval(timer);
  }, []);

  // Global keyboard shortcuts matching bryllim.com: Cmd/Ctrl+K (Ask) & Cmd/Ctrl+J (Typing test)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setTypingOpen(false);
        setAskOpen((prev) => !prev);
      } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "j") {
        e.preventDefault();
        setAskOpen(false);
        setTypingOpen((prev) => !prev);
      } else if (e.key === "Escape" && isMenuOpen) {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isMenuOpen]);

  useEffect(() => {
    if (!isHome) return;
    const allIds = ["hero", "projects", "seo", "experience", "stack", "skills", "certificates", "about", "contact"];
    const onScroll = () => {
      if (window.scrollY < 100) {
        setActiveSection("hero");
        return;
      }
      let current = "hero";
      for (const id of allIds) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 180) {
          current = id;
        }
      }
      setActiveSection(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  return (
    <>
      {/* Fixed 240px (w-60) left sidebar */}
      <nav
        aria-label="Primary sidebar"
        className="hidden lg:flex fixed inset-y-0 left-0 z-50 w-60 flex-col border-r border-gray-200 bg-bg px-6 py-7 select-none"
      >
        {/* Top brand mark */}
        <Link
          href="/"
          onMouseEnter={() => playTick()}
          className="font-pixel text-[15px] leading-none text-ink hover:opacity-70 transition-opacity"
        >
          John Kent
        </Link>

        {/* Group 1: Main destinations with subtle outline icons */}
        <ul className="mt-7 space-y-2.5 pb-5 border-b border-gray-200">
          {PRIMARY_LINKS.map((item) => {
            const Icon = item.icon;
            const id = item.href.slice(1);
            const active =
              (isHome && activeSection === id) ||
              (!isHome && id === "projects" && pathname.startsWith("/projects"));
            return (
              <li key={item.href}>
                <Link
                  href={isHome ? item.href : `/${item.href}`}
                  onMouseEnter={() => playTick()}
                  onClick={() => playPress()}
                  className={`group flex items-center gap-2.5 font-mono text-[13px] transition-colors ${
                    active ? "text-ink font-medium" : "text-gray-500 hover:text-ink"
                  }`}
                >
                  <Icon
                    size={14}
                    strokeWidth={1.65}
                    className={active ? "text-ink" : "text-gray-400 group-hover:text-ink"}
                    aria-hidden="true"
                  />
                  <span>{item.label}</span>
                  {active && (
                    <span className="ml-auto text-[11px] text-ink" aria-hidden="true">
                      →
                    </span>
                  )}
                </Link>
              </li>
            );
          })}
          <li>
            <a
              href={publicPath("/John-Kent-CV.pdf")}
              download
              onMouseEnter={() => playTick()}
              onClick={() => playPress()}
              className="group flex items-center gap-2.5 font-mono text-[13px] text-gray-500 hover:text-ink transition-colors"
            >
              <FileDown
                size={14}
                strokeWidth={1.65}
                className="text-gray-400 group-hover:text-ink"
                aria-hidden="true"
              />
              <span>Resume PDF</span>
            </a>
          </li>
        </ul>

        {/* Group 2: Section links */}
        <ul className="py-5 space-y-2 border-b border-gray-200">
          {QUICK_ANCHORS.map((item) => {
            const id = item.href.slice(1);
            const active = isHome && activeSection === id;
            return (
              <li key={item.href}>
                <Link
                  href={isHome ? item.href : `/${item.href}`}
                  onMouseEnter={() => playTick()}
                  onClick={() => playPress()}
                  className={`flex items-center justify-between font-mono text-[13px] transition-colors ${
                    active ? "text-ink font-medium" : "text-gray-500 hover:text-ink"
                  }`}
                >
                  <span>{item.label}</span>
                  {active && <span className="text-[11px]" aria-hidden="true">→</span>}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Group 3: Interactive command triggers (⌘+K & ⌘+J) */}
        <div className="py-5 space-y-2.5 border-b border-gray-200">
          <button
            type="button"
            onMouseEnter={() => playTick()}
            onClick={() => {
              playPress();
              setAskOpen(true);
            }}
            className="w-full flex items-center justify-between text-[12px] text-gray-400 hover:text-ink transition-colors"
          >
            <span>Ask anything</span>
            <span className="inline-flex items-center gap-1">
              <kbd className="kbd-cap">⌘</kbd>
              <span className="text-[10px] text-gray-300">+</span>
              <kbd className="kbd-cap">K</kbd>
            </span>
          </button>

          <button
            type="button"
            onMouseEnter={() => playTick()}
            onClick={() => {
              playPress();
              setTypingOpen(true);
            }}
            className="w-full flex items-center justify-between text-[12px] text-gray-400 hover:text-ink transition-colors"
          >
            <span>Typing test</span>
            <span className="inline-flex items-center gap-1">
              <kbd className="kbd-cap">⌘</kbd>
              <span className="text-[10px] text-gray-300">+</span>
              <kbd className="kbd-cap">J</kbd>
            </span>
          </button>
        </div>

        {/* Bottom utility dock: Live PH/US Clock + Theme pill + Contact info */}
        <div className="mt-auto pt-4 space-y-3.5">
          {/* Live Local PH + US Eastern Timezone Indicator */}
          <div className="rounded-lg border border-gray-200 bg-gray-50 px-2.5 py-2 space-y-1 font-mono text-[10px]">
            <div className="flex items-center justify-between gap-2 text-ink">
              <span className="inline-flex items-center gap-1.5 font-medium">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-emerald-500 pulse-dot"
                  aria-hidden="true"
                />
                Tabaco, PH
              </span>
              <span className="tabular text-gray-600">
                {clocks ? `${clocks.pht} PHT` : "--:-- PHT"}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2 text-gray-400">
              <span>US Eastern</span>
              <span className="tabular">{clocks ? `${clocks.et} ET` : "--:-- ET"}</span>
            </div>
            <div className="pt-1 border-t border-gray-200 text-[9.5px] uppercase tracking-wider text-gray-500">
              Peak US Hours Ready
            </div>
          </div>

          <ThemeToggle />

          <div className="space-y-1.5 pt-1">
            <p className="text-[11px] leading-snug text-gray-400">
              For OJT, roles &amp; SEO
            </p>
            <div className="flex items-center justify-between gap-1.5">
              <a
                href="mailto:johnkenttblancaflor@gmail.com"
                className="block font-mono text-[10px] tracking-tight text-ink hover:opacity-70 truncate"
              >
                johnkenttblancaflor@gmail.com
              </a>
              <button
                type="button"
                onClick={copyEmail}
                onMouseEnter={() => playTick()}
                aria-label="Copy email address"
                title={copiedEmail ? "Copied!" : "Copy email"}
                className="shrink-0 grid h-5 w-5 place-items-center rounded border border-gray-200 bg-gray-50 text-gray-500 hover:text-ink hover:border-gray-400 transition-colors"
              >
                {copiedEmail ? (
                  <Check size={10} className="text-emerald-500" aria-hidden="true" />
                ) : (
                  <Copy size={10} aria-hidden="true" />
                )}
              </button>
            </div>
            <div className="flex items-center gap-3 pt-1 font-mono text-[11px] text-gray-400">
              <a
                href="https://github.com/yobb-bit"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 hover:text-ink"
              >
                github
                <ArrowUpRight size={10} aria-hidden="true" />
              </a>
              <a
                href="https://www.facebook.com/itsyaboikent"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 hover:text-ink"
              >
                facebook
                <ArrowUpRight size={10} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile top bar (53px tall matching bryllim.com) */}
      <header className="lg:hidden fixed top-0 left-0 right-0 z-50 h-[53px] border-b border-gray-200 bg-bg/90 backdrop-blur-md">
        <div className="flex h-full items-center justify-between px-6">
          <Link
            href="/"
            className="font-pixel text-[14px] leading-none text-ink"
          >
            John Kent
          </Link>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => {
                playPress();
                setIsMenuOpen((prev) => !prev);
              }}
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-nav-drawer"
              className="grid h-8 w-8 place-items-center rounded-full border border-gray-200 text-gray-500 hover:text-ink"
            >
              {isMenuOpen ? <X size={15} /> : <Menu size={15} />}
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen mobile drawer */}
      {isMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden fixed inset-0 z-40 bg-bg/95 backdrop-blur-md pt-[74px] px-6 pb-8 flex flex-col justify-between overflow-y-auto reveal-item"
        >
          <div className="space-y-6">
            <ul className="space-y-3 border-b border-gray-200 pb-6">
              {PRIMARY_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={isHome ? item.href : `/${item.href}`}
                    onClick={() => setIsMenuOpen(false)}
                    className="block font-mono text-[16px] text-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              {QUICK_ANCHORS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={isHome ? item.href : `/${item.href}`}
                    onClick={() => setIsMenuOpen(false)}
                    className="block font-mono text-[16px] text-gray-500 hover:text-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  setIsMenuOpen(false);
                  setAskOpen(true);
                }}
                className="rounded-full border border-gray-200 bg-gray-50 px-3.5 py-1.5 font-mono text-[12px] text-ink"
              >
                Ask anything
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsMenuOpen(false);
                  setTypingOpen(true);
                }}
                className="rounded-full border border-gray-200 bg-gray-50 px-3.5 py-1.5 font-mono text-[12px] text-ink"
              >
                Typing test
              </button>
              <a
                href={publicPath("/John-Kent-CV.pdf")}
                download
                className="rounded-full bg-ink px-3.5 py-1.5 font-mono text-[12px] text-bg"
              >
                Download CV
              </a>
            </div>
          </div>

          <div className="pt-6 border-t border-gray-200 space-y-2 font-mono text-[12px] text-gray-500">
            <div className="flex items-center justify-between text-[11px] text-gray-500 pb-1">
              <span className="inline-flex items-center gap-1.5 text-ink">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 pulse-dot" aria-hidden="true" />
                Tabaco, PH · Peak US Hours
              </span>
              <span className="tabular">{clocks ? `${clocks.pht} PHT` : ""}</span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <a href="mailto:johnkenttblancaflor@gmail.com" className="block text-ink truncate">
                johnkenttblancaflor@gmail.com
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="shrink-0 inline-flex items-center gap-1 rounded border border-gray-200 bg-gray-50 px-2 py-0.5 text-[10.5px] text-ink"
              >
                {copiedEmail ? (
                  <>
                    <Check size={10} className="text-emerald-500" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={10} aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
            <div className="flex gap-4 pt-1">
              <a href="https://github.com/yobb-bit" target="_blank" rel="noopener noreferrer">
                github ↗
              </a>
              <a href="https://www.facebook.com/itsyaboikent" target="_blank" rel="noopener noreferrer">
                facebook ↗
              </a>
            </div>
          </div>
        </div>
      )}

      <AskModal open={askOpen} onClose={() => setAskOpen(false)} />
      <TypingTestModal open={typingOpen} onClose={() => setTypingOpen(false)} />
    </>
  );
}
