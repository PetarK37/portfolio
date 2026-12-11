import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-scroll";
import { NAV_ITEMS, NAV_OFFSET, CV_PATH } from "../../utils/constants";
import { useTheme } from "../../context/ThemeContext";

function ThemeIcon({ theme }: { theme: "light" | "dark" }) {
  return theme === "dark" ? (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" className="h-4 w-4">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z" />
    </svg>
  ) : (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" className="h-4 w-4">
      <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z" />
    </svg>
  );
}

const iconBtn =
  "grid h-9 w-9 place-items-center rounded-lg border-[1.5px] border-ink bg-surface text-text transition-shadow hover:shadow-[2px_2px_0_var(--color-shadow)] cursor-pointer";

function Navbar() {
  const [activeSection, setActiveSection] = useState("hero");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // A section is "active" when it crosses a thin band around the middle of the viewport,
  // which works regardless of how tall the section is.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ["hero", ...NAV_ITEMS.map((i) => i.id)].forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
          scrolled ? "border-b border-border bg-background/90 backdrop-blur-md" : "border-b border-transparent"
        }`}
      >
        <nav className="mx-auto flex h-16 max-w-content items-center justify-between px-6">
          <Link to="hero" smooth duration={500} className="flex cursor-pointer items-center gap-2 font-display text-lg font-bold tracking-tight">
            <span className="h-3 w-3 rounded-full border-[1.5px] border-ink bg-accent" />
            Petar K.
          </Link>

          <ul className="hidden items-center gap-7 md:flex">
            {NAV_ITEMS.map((item) => {
              const active = activeSection === item.id;
              return (
                <li key={item.id}>
                  <Link
                    to={item.id}
                    smooth
                    duration={500}
                    offset={NAV_OFFSET}
                    className={`relative cursor-pointer text-sm font-medium transition-colors ${
                      active ? "text-text" : "text-text-secondary hover:text-text"
                    }`}
                  >
                    {item.label}
                    <span
                      className={`absolute -bottom-1.5 left-0 h-[3px] rounded-full bg-accent transition-all duration-200 ${
                        active ? "w-full" : "w-0"
                      }`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <button onClick={toggleTheme} className={iconBtn} aria-label="Toggle theme">
              <ThemeIcon theme={theme} />
            </button>
            <a
              href={CV_PATH}
              download
              className="hidden h-9 items-center rounded-lg border-[1.5px] border-ink bg-surface px-3 text-sm font-semibold transition-shadow hover:shadow-[2px_2px_0_var(--color-shadow)] md:inline-flex"
            >
              CV ↓
            </a>
            <button onClick={() => setMobileOpen(true)} className={`${iconBtn} md:hidden`} aria-label="Open menu">
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-[100] bg-background/70 backdrop-blur-sm"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="fixed right-0 top-0 z-[101] flex h-full w-[78%] max-w-[320px] flex-col border-l-[1.5px] border-ink bg-surface p-6"
            >
              <button onClick={() => setMobileOpen(false)} className={`${iconBtn} self-end`} aria-label="Close menu">
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              <ul className="mt-10 flex flex-col gap-5">
                {NAV_ITEMS.map((item, i) => (
                  <li key={item.id}>
                    <Link
                      to={item.id}
                      smooth
                      duration={500}
                      offset={NAV_OFFSET}
                      onClick={() => setMobileOpen(false)}
                      className="flex cursor-pointer items-baseline gap-3 font-display text-2xl font-bold tracking-tight"
                    >
                      <span className="font-mono text-xs font-normal text-text-secondary">0{i + 1}</span>
                      <span className={activeSection === item.id ? "highlight" : ""}>{item.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>

              <a
                href={CV_PATH}
                download
                className="mt-auto inline-flex items-center justify-center rounded-lg border-[1.5px] border-ink bg-accent px-5 py-2.5 text-sm font-semibold text-[#111] shadow-[3px_3px_0_var(--color-shadow)]"
              >
                Download CV ↓
              </a>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

export default Navbar;
