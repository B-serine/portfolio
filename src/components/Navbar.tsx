"use client";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUp, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import Butterfly from "./Butterfly";

const links = [
  ["about", "About"],
  ["experience", "Experience"],
  ["competitions", "Competitions"],
  ["projects", "Projects"],
  ["skills", "Skills"],
  ["education", "Education"],
  ["contact", "Contact"],
] as const;

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 600);
      const mark = window.innerHeight * 0.35;
      let current = "";
      for (const [id] of links) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= mark) current = id;
      }
      setActive(current);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  // Let the menu finish closing before scrolling: its height animation would otherwise cancel the scroll.
  const goTo = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    setOpen(false);
    window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView();
      history.pushState(null, "", `#${id}`);
    }, 350);
  };

  return (
    <>
      <header className="fixed inset-x-0 top-3 z-40">
        <nav aria-label="Main" className="dark-zone wrap rounded-[1.75rem] border border-white/15 bg-deep/85 px-4 text-white shadow-lg backdrop-blur-xl">
          <div className="flex h-14 items-center justify-between">
            <a href="#home" className="flex items-center gap-2 font-display text-xl" onClick={() => setOpen(false)}>
              <Butterfly className="h-8 w-9" />
              Serine
            </a>
            <ul className="hidden items-center gap-1 lg:flex">
              {links.map(([id, label]) => (
                <li key={id}>
                  <a href={`#${id}`} aria-current={active === id ? "location" : undefined} className="relative block rounded-full px-3 py-2 text-sm font-medium text-blush hover:text-white">
                    {active === id && <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-royal" />}
                    <span className="relative">{label}</span>
                  </a>
                </li>
              ))}
            </ul>
            <button type="button" className="grid size-11 place-items-center rounded-full lg:hidden" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
              {open ? <X /> : <Menu />}
            </button>
          </div>
          <AnimatePresence>
            {open && (
              <motion.ul id="mobile-menu" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="max-h-[75svh] overflow-y-auto lg:hidden">
                {links.map(([id, label]) => (
                  <li key={id} className="border-t border-white/10">
                    <a href={`#${id}`} onClick={(e) => goTo(e, id)} className="block py-3 font-medium">{label}</a>
                  </li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </nav>
      </header>
      <AnimatePresence>
        {scrolled && (
          <motion.a href="#home" aria-label="Back to top" initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.7 }}
            className="fixed right-4 bottom-4 z-30 grid size-12 place-items-center rounded-full border border-white/25 bg-royal text-white shadow-lg">
            <ArrowUp size={20} />
          </motion.a>
        )}
      </AnimatePresence>
    </>
  );
}
