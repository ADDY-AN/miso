"use client";

import React, { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { useCart } from "@/store/use-cart";
import { gsap, useGSAP } from "@/lib/gsap";
import {
  ShoppingBag,
  ChevronDown,
  Sparkles,
  Menu,
  X,
  ArrowUpRight,
  ShieldCheck,
  Layers,
  Grid,
} from "lucide-react";

interface NavbarProps {
  onSelectFilter?: (filterKey: string, sectionId?: string) => void;
}

const SHOP_BY_CATEGORY = [
  {
    title: "Miso Luxe | 925 Silver",
    subtitle: "Certified 92.5% pure sterling silver archive",
    badge: "LUXE",
    sectionId: "section-925-silver",
  },
  {
    title: "Pierce-Free • Cuff & Go",
    subtitle: "Architectural ear cuffs • Zero piercing required",
    badge: "BESTSELLER",
    sectionId: "section-pierce-free",
  },
  {
    title: "Everyday Waterproof",
    subtitle: "Sweatproof & shower-safe 316L stainless steel",
    badge: "DAILY",
    sectionId: "section-bracelets",
  },
  {
    title: "Most Wanted Stuff",
    subtitle: "Top-rated community favorites",
    badge: "HOT",
    sectionId: "section-most-wanted",
  },
  {
    title: "Main Character Hardware",
    subtitle: "Streetwear caps, lighter cases, flasks & clips",
    badge: "LIMITED",
    sectionId: "section-hardware",
  },
  {
    title: "Shop The Look Reels",
    subtitle: "On-body video lookbook with instant bag add",
    badge: "VIDEO",
    sectionId: "shop-the-look",
  },
];

const SHOP_BY_PRODUCT = [
  {
    name: "Bracelets & Cuffs",
    count: "24 SKUs",
    sectionId: "section-bracelets",
    filter: "Bracelet",
  },
  {
    name: "Rings & Signets",
    count: "18 SKUs",
    sectionId: "section-most-wanted",
    filter: "Ring",
  },
  {
    name: "Pendants & Neckpieces",
    count: "22 SKUs",
    sectionId: "section-925-silver",
    filter: "Pendant",
  },
  {
    name: "Chains & Necklaces",
    count: "16 SKUs",
    sectionId: "section-most-wanted",
    filter: "Necklace",
  },
  {
    name: "Pierce-Free Ear Cuffs",
    count: "14 SKUs",
    sectionId: "section-pierce-free",
    filter: "Cuff",
  },
  {
    name: "Caps & Lighter Cases",
    count: "8 SKUs",
    sectionId: "section-hardware",
    filter: "Accessory",
  },
];

export function Navbar({ onSelectFilter }: NavbarProps) {
  const { openCart, getTotalItems } = useCart();
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeMenu, setActiveMenu] = useState<"category" | "product" | null>(
    null
  );
  const [mobileOpen, setMobileOpen] = useState(false);
  const navContainerRef = useRef<HTMLDivElement>(null);
  const hasRevealedRef = useRef(false);

  // Reveal Navbar after the initial "MS" draw OR immediately if the user scrolls
  useGSAP(() => {
    const tween = gsap.fromTo(
      navContainerRef.current,
      { y: -90, autoAlpha: 0 },
      {
        y: 0,
        autoAlpha: 1,
        duration: 1.2,
        ease: "power3.out",
        delay: 3.2,
        onComplete: () => {
          hasRevealedRef.current = true;
        },
      }
    );

    const revealOnEarlyScroll = () => {
      if (!hasRevealedRef.current && window.scrollY > 10) {
        hasRevealedRef.current = true;
        tween.kill();
        gsap.to(navContainerRef.current, {
          y: 0,
          autoAlpha: 1,
          duration: 0.55,
          ease: "power3.out",
        });
      }
    };

    window.addEventListener("scroll", revealOnEarlyScroll, { passive: true });
    return () => window.removeEventListener("scroll", revealOnEarlyScroll);
  }, []);

  useEffect(() => {
    const initTimer = setTimeout(() => setMounted(true), 0);

    const handleScroll = () => {
      const isPastHeroTop = window.scrollY > 90;
      setScrolled(isPastHeroTop);
      // Close open dropdowns when actively scrolling so they never collide with sections
      if (window.scrollY > 20) {
        setActiveMenu((prev) => (prev ? null : prev));
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      clearTimeout(initTimer);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToSection = (sectionId: string, filterKeyword?: string) => {
    setActiveMenu(null);
    setMobileOpen(false);
    if (onSelectFilter && filterKeyword) {
      onSelectFilter(filterKeyword, sectionId);
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const bagCount = mounted ? getTotalItems() : 0;

  return (
    <>
      {/* Full-Screen Focus Dimmer when Mega-Menu or Mobile Menu is open (Prevents background text bleed) */}
      <div
        onClick={() => {
          setActiveMenu(null);
          setMobileOpen(false);
        }}
        className={`fixed inset-0 z-40 bg-black/65 backdrop-blur-xs transition-opacity duration-300 ${
          activeMenu || mobileOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      />

      <div
        ref={navContainerRef}
        onMouseLeave={() => setActiveMenu(null)}
        className="fixed top-3.5 inset-x-0 z-50 flex flex-col items-center px-3 sm:px-6 pointer-events-none invisible opacity-0"
      >
        {/* Main Floating Glass Capsule */}
        <header
          style={{
            maxWidth: scrolled ? "740px" : "1200px",
            paddingTop: scrolled ? "7px" : "11px",
            paddingBottom: scrolled ? "7px" : "11px",
            paddingLeft: scrolled ? "16px" : "24px",
            paddingRight: scrolled ? "16px" : "24px",
          }}
          className="pointer-events-auto w-full rounded-full bg-[#09090E]/90 backdrop-blur-2xl border border-white/15 shadow-[0_20px_50px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.2)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
        >
          <div className="flex items-center justify-between gap-3">
            {/* Brand Logo */}
            <Link
              href="/"
              className="flex items-baseline gap-2 whitespace-nowrap shrink-0"
            >
              <span
                className={`font-black tracking-tighter lowercase text-white transition-all duration-500 ${
                  scrolled ? "text-xl" : "text-2xl sm:text-3xl"
                }`}
              >
                miso
                <span className="text-[#E5D3B3] font-serif italic font-normal">
                  .
                </span>
              </span>
              <span
                className={`font-mono uppercase tracking-[0.22em] text-zinc-300 transition-all duration-500 overflow-hidden ${
                  scrolled ? "w-0 opacity-0" : "w-auto opacity-100 text-[10px]"
                }`}
              >
                by sonia
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1 whitespace-nowrap">
              <button
                type="button"
                onMouseEnter={() => setActiveMenu("category")}
                onClick={() =>
                  setActiveMenu(activeMenu === "category" ? null : "category")
                }
                className={`inline-flex items-center gap-1.5 rounded-full font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer whitespace-nowrap ${
                  scrolled
                    ? "px-3 py-1 text-[10px]"
                    : "px-3.5 py-1.5 text-[11px]"
                } ${
                  activeMenu === "category"
                    ? "bg-[#E5D3B3] text-black shadow-[0_0_20px_rgba(229,211,179,0.35)]"
                    : "text-zinc-100 hover:bg-white/10"
                }`}
              >
                <span>Shop by Category</span>
                <ChevronDown
                  className={`w-3 h-3 transition-transform duration-300 ${
                    activeMenu === "category" ? "rotate-180" : ""
                  }`}
                />
              </button>

              <button
                type="button"
                onMouseEnter={() => setActiveMenu("product")}
                onClick={() =>
                  setActiveMenu(activeMenu === "product" ? null : "product")
                }
                className={`inline-flex items-center gap-1.5 rounded-full font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer whitespace-nowrap ${
                  scrolled
                    ? "px-3 py-1 text-[10px]"
                    : "px-3.5 py-1.5 text-[11px]"
                } ${
                  activeMenu === "product"
                    ? "bg-[#E5D3B3] text-black shadow-[0_0_20px_rgba(229,211,179,0.35)]"
                    : "text-zinc-100 hover:bg-white/10"
                }`}
              >
                <span>Shop by Product</span>
                <ChevronDown
                  className={`w-3 h-3 transition-transform duration-300 ${
                    activeMenu === "product" ? "rotate-180" : ""
                  }`}
                />
              </button>

              <button
                type="button"
                onMouseEnter={() => setActiveMenu(null)}
                onClick={() => scrollToSection("section-925-silver")}
                className={`inline-flex items-center gap-1 rounded-full font-bold uppercase tracking-wider text-[#E5D3B3] hover:bg-white/10 transition-all cursor-pointer whitespace-nowrap ${
                  scrolled
                    ? "px-3 py-1 text-[10px]"
                    : "px-3.5 py-1.5 text-[11px]"
                }`}
              >
                <Sparkles className="w-3 h-3 shrink-0" />
                <span>Miso Luxe</span>
              </button>

              <button
                type="button"
                onMouseEnter={() => setActiveMenu(null)}
                onClick={() => scrollToSection("shop-the-look")}
                className={`rounded-full font-bold uppercase tracking-wider text-zinc-200 hover:text-white hover:bg-white/10 transition-all cursor-pointer whitespace-nowrap ${
                  scrolled
                    ? "px-3 py-1 text-[10px]"
                    : "px-3.5 py-1.5 text-[11px]"
                }`}
              >
                Reels
              </button>
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-2 shrink-0 whitespace-nowrap">
              <Link
                href="/admin"
                className={`hidden sm:inline-flex items-center gap-1.5 rounded-full bg-white/8 hover:bg-white/15 border border-white/15 font-mono font-bold uppercase tracking-wider text-emerald-300 transition-all ${
                  scrolled
                    ? "px-2.5 py-1 text-[10px]"
                    : "px-3.5 py-1.5 text-[11px]"
                }`}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>Hub</span>
              </Link>

              <button
                type="button"
                onClick={() => {
                  setActiveMenu(null);
                  openCart();
                }}
                className={`inline-flex items-center gap-1.5 rounded-full bg-[#E5D3B3] hover:bg-white text-black font-extrabold uppercase tracking-wider transition-all shadow-[0_0_20px_rgba(229,211,179,0.3)] cursor-pointer ${
                  scrolled ? "px-3 py-1 text-[10px]" : "px-4 py-1.5 text-xs"
                }`}
              >
                <ShoppingBag className="w-3 h-3 shrink-0" />
                <span>Bag ({bagCount})</span>
              </button>

              <button
                type="button"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label="Toggle Menu"
                className="lg:hidden flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white"
              >
                {mobileOpen ? (
                  <X className="w-4 h-4" />
                ) : (
                  <Menu className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>
        </header>

        {/* High-Contrast Smoked Obsidian Mega-Menu (Zero Bleed-Through) */}
        {activeMenu && (
          <div className="pointer-events-auto pt-2.5 w-full max-w-4xl">
            <div className="relative rounded-3xl bg-[#08080D]/96 backdrop-blur-3xl border border-white/18 p-6 text-white shadow-[0_35px_100px_rgba(0,0,0,0.95),inset_0_1px_0_rgba(255,255,255,0.22)] overflow-hidden">
              {/* Subtle Ambient Champagne Top Highlight */}
              <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-44 w-96 rounded-full bg-[#E5D3B3]/12 blur-3xl" />

              {activeMenu === "category" ? (
                <div className="relative z-10">
                  <div className="flex items-center justify-between border-b border-white/12 pb-3.5 mb-4">
                    <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#E5D3B3] flex items-center gap-2">
                      <Layers className="w-3.5 h-3.5" /> SHOP BY CURATED
                      CATEGORY
                    </span>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-400">
                      ONE BRAND • ONE STATEMENT
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                    {SHOP_BY_CATEGORY.map((cat) => (
                      <button
                        key={cat.title}
                        type="button"
                        onClick={() => scrollToSection(cat.sectionId)}
                        className="group text-left rounded-2xl border border-white/12 bg-[#12121A]/95 hover:bg-[#191924] hover:border-[#E5D3B3]/70 p-4 transition-all duration-200 flex flex-col justify-between cursor-pointer shadow-md"
                      >
                        <div className="flex items-center justify-between mb-2.5">
                          <span className="rounded-full bg-[#E5D3B3]/15 border border-[#E5D3B3]/40 px-2.5 py-0.5 text-[9px] font-mono font-bold text-[#E5D3B3]">
                            {cat.badge}
                          </span>
                          <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-[#E5D3B3] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                        </div>
                        <div>
                          <p className="text-xs font-extrabold uppercase tracking-wider text-white group-hover:text-[#E5D3B3] transition-colors">
                            {cat.title}
                          </p>
                          <p className="text-[11px] text-zinc-300 mt-1 line-clamp-2 leading-relaxed">
                            {cat.subtitle}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="relative z-10">
                  <div className="flex items-center justify-between border-b border-white/12 pb-3.5 mb-4">
                    <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#E5D3B3] flex items-center gap-2">
                      <Grid className="w-3.5 h-3.5" /> SHOP BY PRODUCT
                      CLASSIFICATION
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-emerald-300">
                      <ShieldCheck className="w-3.5 h-3.5" /> 1-Year
                      Anti-Tarnish Warranty
                    </span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {SHOP_BY_PRODUCT.map((prod) => (
                      <button
                        key={prod.name}
                        type="button"
                        onClick={() =>
                          scrollToSection(prod.sectionId, prod.filter)
                        }
                        className="group text-left rounded-2xl border border-white/12 bg-[#12121A]/95 hover:bg-[#E5D3B3] hover:text-black p-4 transition-all duration-200 flex items-center justify-between cursor-pointer shadow-md"
                      >
                        <div>
                          <p className="text-xs font-extrabold uppercase tracking-wider text-white group-hover:text-black">
                            {prod.name}
                          </p>
                          <p className="text-[10px] font-mono text-zinc-400 group-hover:text-black/75 mt-1">
                            {prod.count}
                          </p>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-black transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Mobile Smoked Obsidian Drawer */}
        {mobileOpen && (
          <div className="pointer-events-auto lg:hidden mt-2.5 w-full max-w-md rounded-3xl bg-[#08080D]/96 backdrop-blur-3xl border border-white/18 p-5 text-white shadow-2xl space-y-4">
            <div>
              <p className="text-[10px] font-mono uppercase tracking-widest text-[#E5D3B3] mb-2">
                Shop by Category
              </p>
              <div className="grid grid-cols-2 gap-2">
                {SHOP_BY_CATEGORY.map((cat) => (
                  <button
                    key={cat.title}
                    type="button"
                    onClick={() => scrollToSection(cat.sectionId)}
                    className="rounded-xl bg-[#12121A] border border-white/12 px-3 py-2.5 text-left text-[11px] font-bold text-zinc-100 hover:bg-[#E5D3B3] hover:text-black transition"
                  >
                    {cat.title}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-[10px] font-mono uppercase tracking-widest text-[#E5D3B3] mb-2">
                Shop by Product
              </p>
              <div className="grid grid-cols-2 gap-2">
                {SHOP_BY_PRODUCT.map((prod) => (
                  <button
                    key={prod.name}
                    type="button"
                    onClick={() =>
                      scrollToSection(prod.sectionId, prod.filter)
                    }
                    className="rounded-xl border border-white/12 bg-[#12121A] px-3 py-2 text-left text-[11px] font-medium text-zinc-200"
                  >
                    {prod.name}
                  </button>
                ))}
              </div>
            </div>

            <Link
              href="/admin"
              onClick={() => setMobileOpen(false)}
              className="block w-full rounded-xl bg-emerald-950/90 border border-emerald-500/40 py-2.5 text-center text-xs font-mono font-bold uppercase text-emerald-300"
            >
              ● Admin & Employee Kanban Hub
            </Link>
          </div>
        )}
      </div>
    </>
  );
}
