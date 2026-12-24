"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import OutlinedHead from "./OutlinedHead";

/** A marker line under a menu link: one stroke while it's hovered (`group`), and on the current page a second one, back the other way */
function MarkerLine({ active }: { active: boolean }) {
  const stroke = "transition-[clip-path] ease-out motion-reduce:transition-none";
  return (
    <svg aria-hidden="true" viewBox="0 0 100 10" preserveAspectRatio="none" fill="#7EC8E3" className="pointer-events-none absolute -left-[3px] top-[calc(100%-3px)] h-2.5 w-[calc(100%+6px)]">
      <path className={`${stroke} duration-300 ${active ? "[clip-path:inset(0)]" : "[clip-path:inset(0_100%_0_0)] group-hover:[clip-path:inset(0)]"}`} d="M0.6 3.6C1 2.7 2 2.7 3 2.6C20 1 38 0.3 55 0.7C72 0.9 88 1.2 98.5 1.9C100.4 2.3 100.3 4.5 98.4 4.7C85 4.1 70 3.4 55 3.5C38 3.3 20 4.1 3.5 5.6C1 5.9 0.1 4.8 0.6 3.6Z" />
      <path className={`${stroke} duration-300 ${active ? "delay-200 [clip-path:inset(0)]" : "[clip-path:inset(0_0_0_100%)]"}`} d="M97 3C75 3.4 45 4.5 23 7C20.8 7.4 21 9.5 23.2 9.6C38 8 50 7.1 62 6.6C74 6 86 5.6 97 5.2Z" />
    </svg>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [navOpacity, setNavOpacity] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  // Reset on navigation (React's "adjust state when a prop changes" pattern, no effect needed).
  const [prevPath, setPrevPath] = useState(pathname);
  if (pathname !== prevPath) {
    setPrevPath(pathname);
    setMenuOpen(false);
  }

  // Shade follows the real scroll position. It's re-read after each navigation (once the new page
  // has been scrolled to the top) rather than assumed to be 0: a stale scroll event from the old,
  // longer page could otherwise land after a reset and leave the bar dark.
  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY;
      const start = window.innerHeight * 0.1;
      const end   = window.innerHeight * 0.3;
      setNavOpacity(Math.min(Math.max((currentY - start) / (end - start), 0), 1));
    };

    onScroll();
    const frame = requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll", onScroll); };
  }, [pathname]);

  const textColor = `rgb(${Math.round(24 + 231 * navOpacity)}, ${Math.round(26 + 229 * navOpacity)}, ${Math.round(24 + 231 * navOpacity)})`;


  const newTab = { target: "_blank", rel: "noopener noreferrer", prefetch: false };
  const navLinks = [
    { href: "/about",       label: "About"        },
    { href: "/data",        label: "Data"        },
    { href: "/design",      label: "Design"      },
    { href: "/photography", label: "Photography"  },
    { href: "/contact",     label: "Contact"      },
    { href: "/RESUME-for-portfolio.pdf", label: "Résumé", newTab },
  ];

  const navBg = `rgb(${Math.round(245 - 205 * navOpacity)}, ${Math.round(240 - 200 * navOpacity)}, ${Math.round(232 - 189 * navOpacity)})`;

  return (
    // Drops in on two strings (globals.css, `nav-drop`)
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 sm:px-6 md:px-10 py-3">
      <div
        className={`flex items-center justify-between w-full px-5 sm:px-8 py-3 rounded-full ${navOpacity > 0 ? "backdrop-blur-md" : ""}`}
        style={{
          backgroundColor: navBg,
          color: textColor,
          border: `1px solid rgba(24, 26, 24, ${(1 - navOpacity) * 0.22})`,
          transition: "background-color 0.15s linear, border-color 0.15s linear",
        }}
      >
        <div className="nav-hung">
          <motion.div
            whileTap={{ scale: 0.92 }}
            transition={{ type: "spring", stiffness: 400, damping: 20 }}
          >
          <Link
            href="/"
            onClick={() => window.scrollTo({ top: 0, behavior: "instant" })}
            className="group flex items-center gap-3 whitespace-nowrap font-[family-name:var(--font-dm-sans)] font-normal transition-colors duration-200"
            style={{ fontSize: "20px", letterSpacing: "0.04em", color: "inherit" }}
            onMouseEnter={e => (e.currentTarget.style.color = "#7EC8E3")}
            onMouseLeave={e => (e.currentTarget.style.color = "inherit")}
          >
            {/* a touch taller than the text; the negative margin keeps the bar's height */}
            <OutlinedHead className="h-8 -my-px" sizes="38px" thick={1} outline={navOpacity} />
            Paco Lau
          </Link>
          </motion.div>
        </div>

        {/* Desktop nav */}
        <nav className="hidden md:flex gap-5 lg:gap-16 font-sans" style={{ fontSize: "16px" }}>
          {navLinks.map(({ href, label, newTab }, i) => {
            const active = pathname.startsWith(href);
            return (
            <div key={href} className="nav-hung" style={{ animationDelay: `${0.03 + i * 0.03}s` }}>
              <Link href={href} {...newTab} aria-current={active ? "page" : undefined} className="relative group block">
                {label}
                <MarkerLine active={active} />
              </Link>
            </div>
            );
          })}
        </nav>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col justify-center items-center gap-1.5 w-10 h-10 cursor-pointer"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(o => !o)}
        >
          <span
            className="block h-0.5 w-6 rounded-full transition-all duration-300"
            style={{
              backgroundColor: textColor,
              transform: menuOpen ? "translateY(8px) rotate(45deg)" : "none",
            }}
          />
          <span
            className="block h-0.5 w-6 rounded-full transition-all duration-300"
            style={{
              backgroundColor: textColor,
              opacity: menuOpen ? 0 : 1,
            }}
          />
          <span
            className="block h-0.5 w-6 rounded-full transition-all duration-300"
            style={{
              backgroundColor: textColor,
              transform: menuOpen ? "translateY(-8px) rotate(-45deg)" : "none",
            }}
          />
        </button>
      </div>

      {/* Mobile dropdown menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scaleY: 0.95 }}
            animate={{ opacity: 1, y: 0, scaleY: 1 }}
            exit={{ opacity: 0, y: -8, scaleY: 0.95 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-full left-4 right-4 mt-2 rounded-2xl overflow-hidden md:hidden"
            style={{
              backgroundColor: navBg,
              border: `1px solid rgba(24,26,24,0.12)`,
              backdropFilter: "blur(12px)",
              transformOrigin: "top",
            }}
          >
            {navLinks.map(({ href, label, newTab }) => (
              <Link
                key={href}
                href={href}
                {...newTab}
                aria-current={pathname.startsWith(href) ? "page" : undefined}
                className={`block px-6 py-4 font-[family-name:var(--font-dm-sans)] text-base border-b last:border-b-0 transition-colors duration-200 ${pathname.startsWith(href) ? "font-semibold" : ""}`}
                style={{
                  color: textColor,
                  borderColor: "rgba(24,26,24,0.08)",
                }}
                onClick={() => setMenuOpen(false)}
                onMouseEnter={e => (e.currentTarget.style.color = "#7EC8E3")}
                onMouseLeave={e => (e.currentTarget.style.color = textColor)}
              >
                <span className="relative inline-block">{label}{pathname.startsWith(href) && <MarkerLine active />}</span>
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
