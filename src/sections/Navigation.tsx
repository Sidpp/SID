import { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Search, X } from "lucide-react";
import {
  navigationConfig,
  latestArticlesConfig,
  artCategoryConfig,
  lifestyleConfig,
  designConfig,
  greenTribeConfig,
} from "@/config";

gsap.registerPlugin(ScrollTrigger);

// ============================================================
// All searchable content pulled from config
// ============================================================
const SEARCH_DATA = [
  // Nav links
  ...navigationConfig.links.map((l) => ({
    label: l.label,
    category: "Page",
    href: l.href,
    detail: "string",
  })),
  // Projects
  ...latestArticlesConfig.articles.map((a) => ({
    label: a.title,
    category: a.category,
    href: "#projects",
    detail: a.subtitle,
  })),
  // Experience events
  ...artCategoryConfig.events.map((e) => ({
    label: e.title,
    category: "Experience",
    href: "#experience",
    detail: `${e.date} · ${e.location}`,
  })),
  // Skills
  ...lifestyleConfig.articles.map((a) => ({
    label: a.title,
    category: "Skill",
    href: "#skills",
    detail: a.excerpt,
  })),
  // Project highlights
  ...designConfig.items.map((d) => ({
    label: d.title,
    category: "Project",
    href: "#projects",
    detail: d.quote,
  })),
  // About members
  ...greenTribeConfig.members.map((m) => ({
    label: m.title,
    category: m.name,
    href: "#about",
    detail: m.excerpt,
  })),
  // Tech expertise
  ...artCategoryConfig.gridArticles.map((g) => ({
    label: g.title,
    category: g.category,
    href: "#experience",
    detail: `${g.readTime} level`,
  })),
];

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const navRef = useRef<HTMLElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);
  const searchOverlayRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Filter results
  const results =
    query.trim().length > 0
      ? SEARCH_DATA.filter(
          (item) =>
            item.label.toLowerCase().includes(query.toLowerCase()) ||
            item.category.toLowerCase().includes(query.toLowerCase()) ||
            (item.detail ?? "").toLowerCase().includes(query.toLowerCase()),
        )
      : [];

  const hasResults = results.length > 0;
  const showNoResults = query.trim().length > 1 && !hasResults;

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion) return;

    const tl = gsap.timeline();
    tl.fromTo(
      logoRef.current,
      { scale: 0.8, rotation: -5, opacity: 0 },
      {
        scale: 1,
        rotation: 0,
        opacity: 1,
        duration: 1.2,
        ease: "elastic.out(1, 0.5)",
      },
    );

    if (linksRef.current) {
      const links = linksRef.current.querySelectorAll("a");
      tl.fromTo(
        links,
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: "power3.out" },
        "-=0.8",
      );
    }

    const trigger = ScrollTrigger.create({
      start: 100,
      onUpdate: (self) => setIsScrolled(self.scroll() > 100),
    });

    return () => {
      trigger.kill();
    };
  }, []);

  useEffect(() => {
    if (!isSearchOpen) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        setIsSearchOpen(false);
        setQuery("");
      }
    };

    // attach directly to the input element, not window
    // capture: true intercepts BEFORE browser default
    inputRef.current?.addEventListener("keydown", handleKey, { capture: true });

    return () => {
      inputRef.current?.removeEventListener("keydown", handleKey, {
        capture: true,
      });
    };
  }, [isSearchOpen]);

  const closeSearch = () => {
    setIsSearchOpen(false);
    setQuery("");
  };
  // Close on ESC
  useEffect(() => {
    if (!isSearchOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setIsSearchOpen(false);
        setQuery("");
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isSearchOpen]);

  const handleResultClick = (href: string) => {
    closeSearch();
    setTimeout(() => {
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }, 300);
  };

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) element.scrollIntoView({ behavior: "smooth" });
  };

  if (!navigationConfig.brandName && navigationConfig.links.length === 0) {
    return null;
  }

  return (
    <>
      <nav
        ref={navRef}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-expo-out ${
          isScrolled ? "py-3 glass border-b border-brand-border/30" : "py-6"
        }`}
      >
        <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
          <div
            className={`flex items-center transition-all duration-700 ease-expo-out ${
              isScrolled
                ? "justify-between"
                : "flex-col gap-6 lg:flex-row lg:justify-between"
            }`}
          >
            {/* Logo */}
            <div
              ref={logoRef}
              className={`font-oswald font-light tracking-widest transition-all duration-700 ease-expo-out ${
                isScrolled ? "text-2xl" : "text-4xl lg:text-5xl"
              }`}
            >
              <a
                href="#"
                className="magnetic cursor-hover text-brand-text hover:text-brand-dark-gray transition-colors"
              >
                {navigationConfig.brandName}
              </a>
            </div>

            {/* Nav Links */}
            <div
              ref={linksRef}
              className={`flex items-center transition-all duration-700 ease-expo-out ${
                isScrolled
                  ? "gap-6 lg:gap-8"
                  : "gap-4 lg:gap-10 flex-wrap justify-center"
              }`}
            >
              {navigationConfig.links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="magnetic cursor-hover font-roboto text-xs tracking-wider uppercase text-brand-dark-gray hover:text-brand-text transition-colors relative liquid-underline"
                >
                  {link.label}
                </a>
              ))}

              <button
                onClick={() => setIsSearchOpen(true)}
                className="magnetic cursor-hover p-2 text-brand-dark-gray hover:text-brand-text transition-colors"
                aria-label={navigationConfig.searchAriaLabel}
              >
                <Search size={18} />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Search Overlay */}
      {isSearchOpen && (
        <div
          ref={searchOverlayRef}
          className="fixed inset-0 z-[100] bg-brand-linen flex flex-col items-center pt-24 px-6 overflow-y-auto"
        >
          {/* Close */}
          <button
            onClick={closeSearch}
            className="absolute top-6 right-6 p-2 text-brand-text hover:text-brand-dark-gray transition-colors cursor-hover"
            aria-label={navigationConfig.closeSearchAriaLabel}
          >
            <X size={32} />
          </button>

          {/* Input */}
          <div className="w-full max-w-2xl">
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={navigationConfig.searchPlaceholder}
              className="w-full bg-transparent border-b-2 border-brand-text py-4 text-3xl lg:text-4xl font-oswald font-light placeholder:text-brand-light-gray focus:outline-none text-brand-text"
            />
            <p className="mt-3 text-sm text-brand-dark-gray font-roboto">
              {navigationConfig.searchHint}
            </p>
          </div>

          {/* Results */}
          <div className="w-full max-w-2xl mt-8 pb-12">
            {/* No results */}
            {showNoResults && (
              <div className="text-center py-12">
                <p className="font-oswald text-2xl text-brand-light-gray mb-2">
                  No results for "{query}"
                </p>
                <p className="font-roboto text-sm text-brand-light-gray">
                  Try searching for a project, skill, or section
                </p>
              </div>
            )}

            {/* Results list */}
            {hasResults && (
              <div className="space-y-2">
                <p className="font-roboto text-xs uppercase tracking-widest text-brand-light-gray mb-4">
                  {results.length} result{results.length !== 1 ? "s" : ""} found
                </p>
                {results.map((item, i) => (
                  <button
                    key={i}
                    onClick={() => handleResultClick(item.href)}
                    className="w-full text-left px-4 py-4 border border-brand-border hover:border-brand-text hover:bg-brand-text/5 transition-all duration-200 group"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="font-oswald text-lg text-brand-text group-hover:text-brand-dark-gray transition-colors">
                          {item.label}
                        </span>
                        {item.detail && (
                          <p className="font-roboto text-xs text-brand-light-gray mt-0.5 line-clamp-1">
                            {item.detail}
                          </p>
                        )}
                      </div>
                      <span className="font-roboto text-xs uppercase tracking-wider text-brand-light-gray border border-brand-border px-2 py-1 ml-4 shrink-0">
                        {item.category}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            )}

            {/* Empty state */}
            {!hasResults && !showNoResults && (
              <div className="space-y-1">
                <p className="font-roboto text-xs uppercase tracking-widest text-brand-light-gray mb-4">
                  Suggestions
                </p>
                {["Projects", "Skills", "Experience", "About", "Contact"].map(
                  (s) => (
                    <button
                      key={s}
                      onClick={() => setQuery(s)}
                      className="block w-full text-left px-4 py-3 font-roboto text-sm text-brand-dark-gray hover:text-brand-text hover:bg-brand-text/5 transition-all border-b border-brand-border/30"
                    >
                      {s}
                    </button>
                  ),
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default Navigation;
