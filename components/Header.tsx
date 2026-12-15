"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Check,
  Copy,
  FileDown,
  Mail,
  Menu,
  X,
} from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { AskModal } from "./AskModal";
import { TypingTestModal } from "./TypingTestModal";
import { publicPath } from "@/lib/site-path";
import { playPress, playTick } from "@/lib/sound";

const NAV_LINKS = [
  { label: "Home", href: "#hero", id: "hero" },
  { label: "Projects", href: "#projects", id: "projects", count: 3 },
  { label: "SEO & GEO", href: "#seo", id: "seo" },
  { label: "Experience", href: "#experience", id: "experience", count: 3 },
  { label: "Stack", href: "#stack", id: "stack" },
  { label: "Certificates", href: "#certificates", id: "certificates", count: 1 },
  { label: "About", href: "#about", id: "about" },
  { label: "Contact", href: "#contact", id: "contact" },
];

function GithubSvg({ className = "w-[17px] h-[17px]" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.04 11.04 0 0 1 5.79 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.08 0 4.41-2.69 5.39-5.26 5.67.42.36.79 1.07.79 2.15 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
    </svg>
  );
}

function FacebookSvg({ className = "w-[17px] h-[17px]" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M22.675 0H1.325C.593 0 0 .593 0 1.325v21.351C0 23.407.593 24 1.325 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116c.73 0 1.323-.593 1.323-1.325V1.325C24 .593 23.407 0 22.675 0z" />
    </svg>
  );
}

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
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
        }).format(now);
        const et = new Intl.DateTimeFormat("en-US", {
          timeZone: "America/New_York",
          hour: "numeric",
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

  // Global keyboard shortcuts: Cmd/Ctrl+K (Ask) & Cmd/Ctrl+J (Typing test)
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
      {/* Sticky left sidebar inside centered 2-column layout (not glued to viewport edge) */}
      <aside
        aria-label="Primary sidebar"
        className="hidden lg:flex lg:sticky lg:top-0 lg:h-screen flex-col border-r border-gray-200 px-7 py-10 select-none overflow-y-auto"
      >
        {/* Stacked dot-matrix brand lockup */}
        <div>
          <Link
            href="/"
            onMouseEnter={() => playTick()}
            className="block font-pixel font-bold text-[28px] leading-[0.95] tracking-[-0.02em] text-ink hover:opacity-75 transition-opacity"
          >
            John
            <br />
            Kent
          </Link>
          <p className="mt-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-gray-500">
            Full-Stack &amp; SEO
          </p>
        </div>

        {/* Clean airy editorial navigation with item counts */}
        <ul className="mt-9 space-y-2.5">
          {NAV_LINKS.map((item) => {
            const active =
              (isHome && activeSection === item.id) ||
              (!isHome && item.id === "projects" && pathname.startsWith("/projects"));
            return (
              <li key={item.id}>
                <Link
                  href={isHome ? item.href : `/${item.href}`}
                  onMouseEnter={() => playTick()}
                  onClick={() => playPress()}
                  className={`group flex items-center justify-between text-[14.5px] transition-colors ${
                    active ? "text-ink font-medium" : "text-gray-500 hover:text-ink"
                  }`}
                >
                  <span className="inline-flex items-baseline gap-2">
                    <span>{item.label}</span>
                    {item.count !== undefined && (
                      <span className="font-mono text-[11px] text-gray-400 tabular">
                        {item.count}
                      </span>
                    )}
                  </span>
                  {active && (
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-accent"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Interactive command triggers (⌘+K & ⌘+J) */}
        <div className="mt-7 pt-5 border-t border-gray-200 space-y-2">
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
              <kbd className="kbd-cap">J</kbd>
            </span>
          </button>
        </div>

        {/* Bottom utility dock: Live PH/US Time + Monochrome Social Icon Bar + Say Hello CTA */}
        <div className="mt-auto pt-6 space-y-4">
          <div className="space-y-1 font-mono text-[10.5px]">
            <div className="flex items-center gap-1.5 text-ink">
              <span
                className="h-1.5 w-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400 pulse-dot"
                aria-hidden="true"
              />
              <span className="uppercase tracking-[0.08em]">
                Tabaco, PH · {clocks ? clocks.pht : "--:--"}
              </span>
            </div>
            <p className="text-[9.5px] uppercase tracking-[0.06em] text-gray-400 pl-3 whitespace-nowrap">
              ET {clocks ? clocks.et : "--:--"} · Peak US Hours
            </p>
          </div>

          {/* Crisp monochrome social icon bar */}
          <div className="flex items-center gap-3.5 text-gray-500">
            <a
              href="https://github.com/yobb-bit"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              title="GitHub (@yobb-bit)"
              onMouseEnter={() => playTick()}
              className="hover:text-ink transition-colors"
            >
              <GithubSvg />
            </a>
            <a
              href="https://www.facebook.com/itsyaboikent"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              title="Facebook"
              onMouseEnter={() => playTick()}
              className="hover:text-ink transition-colors"
            >
              <FacebookSvg />
            </a>
            <a
              href="mailto:johnkenttblancaflor@gmail.com"
              aria-label="Email John Kent"
              title="johnkenttblancaflor@gmail.com"
              onMouseEnter={() => playTick()}
              className="hover:text-ink transition-colors"
            >
              <Mail size={17} strokeWidth={1.85} aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={copyEmail}
              onMouseEnter={() => playTick()}
              aria-label="Copy email address"
              title={copiedEmail ? "Copied email!" : "Copy email"}
              className="hover:text-ink transition-colors"
            >
              {copiedEmail ? (
                <Check size={16} className="text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
              ) : (
                <Copy size={16} strokeWidth={1.85} aria-hidden="true" />
              )}
            </button>
            <a
              href={publicPath("/John-Kent-CV.pdf")}
              download
              aria-label="Download Resume PDF"
              title="Download Resume PDF"
              onMouseEnter={() => playTick()}
              onClick={() => playPress()}
              className="hover:text-ink transition-colors"
            >
              <FileDown size={17} strokeWidth={1.85} aria-hidden="true" />
            </a>
          </div>

          <div className="space-y-3 pt-0.5">
            <a
              href="#contact"
              onMouseEnter={() => playTick()}
              onClick={() => playPress()}
              className="inline-flex items-center justify-center whitespace-nowrap rounded-full bg-accent px-5 py-2 text-[13px] font-medium text-[#FAF6EE] hover:opacity-90 transition-opacity"
            >
              Say hello
            </a>
            <div>
              <ThemeToggle />
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile top bar (53px tall) */}
      <header className="lg:hidden fixed top-0 left-0 right-0 z-50 h-[53px] border-b border-gray-200 bg-bg/92 backdrop-blur-md">
        <div className="flex h-full items-center justify-between px-6">
          <Link
            href="/"
            className="font-pixel font-bold text-[17px] leading-none text-ink"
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
          className="lg:hidden fixed inset-0 z-40 bg-bg/96 backdrop-blur-md pt-[74px] px-6 pb-8 flex flex-col justify-between overflow-y-auto reveal-item"
        >
          <div className="space-y-6">
            <ul className="space-y-3 border-b border-gray-200 pb-6">
              {NAV_LINKS.map((item) => (
                <li key={item.id}>
                  <Link
                    href={isHome ? item.href : `/${item.href}`}
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-baseline gap-2 text-[17px] text-ink"
                  >
                    <span>{item.label}</span>
                    {item.count !== undefined && (
                      <span className="font-mono text-[11px] text-gray-400">
                        {item.count}
                      </span>
                    )}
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
                className="rounded-full bg-accent px-4 py-1.5 font-mono text-[12px] text-[#FAF6EE]"
              >
                Download CV
              </a>
            </div>
          </div>

          <div className="pt-6 border-t border-gray-200 space-y-2.5 font-mono text-[12px] text-gray-500">
            <div className="flex items-center justify-between text-[11px]">
              <span className="inline-flex items-center gap-1.5 text-ink">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-600 pulse-dot" aria-hidden="true" />
                Tabaco, PH · Peak US Hours
              </span>
              <span className="tabular">{clocks ? clocks.pht : ""}</span>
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
                    <Check size={10} className="text-emerald-600" aria-hidden="true" />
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
            <div className="flex items-center gap-4 pt-1 text-gray-500">
              <a href="https://github.com/yobb-bit" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <GithubSvg />
              </a>
              <a href="https://www.facebook.com/itsyaboikent" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <FacebookSvg />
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
