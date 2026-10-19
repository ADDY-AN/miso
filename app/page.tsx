"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  MISO_PRODUCTS,
  MisoProduct,
  SHOP_THE_LOOK_REELS,
  HOMIE_REVIEWS,
} from "@/lib/catalog-data";
import { useCart } from "@/store/use-cart";
import { gsap, useGSAP } from "@/lib/gsap";
import {
  VolumeX,
  Maximize2,
  Shield,
  Smile,
  Droplet,
  Star,
  Sparkles,
  ArrowUp,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";
import { ProductCard } from "./components/storefront/product-card";
import { Navbar } from "./components/storefront/navbar";
import { CartDrawer } from "./components/storefront/cart-drawer";
import { HeroScroll3D } from "./components/storefront/hero-scroll-3d";

function GsapAnimatedText({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  return (
    <span className={`inline-block ${className}`} aria-label={text}>
      {text.split("").map((char, idx) => (
        <span
          key={idx}
          className="gsap-char inline-block will-change-transform"
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </span>
  );
}

function InfiniteProductStream({
  items,
  direction = "right",
  speedSeconds = 38,
}: {
  items: MisoProduct[];
  direction?: "right" | "left";
  speedSeconds?: number;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  const repeatedItems = useMemo(
    () => [...items, ...items, ...items],
    [items]
  );

  useGSAP(
    () => {
      if (!trackRef.current) return;

      const startPct = direction === "left" ? 0 : -33.333333;
      const endPct = direction === "left" ? -33.333333 : 0;

      tweenRef.current = gsap.fromTo(
        trackRef.current,
        { xPercent: startPct },
        {
          xPercent: endPct,
          duration: speedSeconds,
          ease: "none",
          repeat: -1,
          force3D: true,
        }
      );
    },
    { scope: wrapRef, dependencies: [direction, speedSeconds] }
  );

  const handleSlowStop = () => {
    if (!tweenRef.current) return;
    gsap.to(tweenRef.current, {
      timeScale: 0,
      duration: 0.45,
      ease: "power2.out",
      overwrite: true,
    });
  };

  const handleSmoothResume = () => {
    if (!tweenRef.current) return;
    gsap.to(tweenRef.current, {
      timeScale: 1,
      duration: 0.55,
      ease: "power2.inOut",
      overwrite: true,
    });
  };

  return (
    <div
      ref={wrapRef}
      onMouseEnter={handleSlowStop}
      onMouseLeave={handleSmoothResume}
      onTouchStart={handleSlowStop}
      onTouchEnd={handleSmoothResume}
      className="relative w-full overflow-hidden py-3"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 sm:w-24 bg-linear-to-r from-[#050508] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 sm:w-24 bg-linear-to-l from-[#050508] to-transparent" />

      <div ref={trackRef} className="flex w-max will-change-transform">
        {repeatedItems.map((product, index) => (
          <ProductCard
            key={`${product.id}-stream-${index}`}
            product={product}
          />
        ))}
      </div>
    </div>
  );
}

export default function HomePage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);

  const addItem = useCart((state) => state.addItem);
  const openCart = useCart((state) => state.openCart);
  const [products, setProducts] = useState<MisoProduct[]>(MISO_PRODUCTS);
  const [vipEmail, setVipEmail] = useState("");
  const [vipJoined, setVipJoined] = useState(false);

  useEffect(() => {
    async function syncLiveMisoCatalog() {
      try {
        const res = await fetch(
          "https://misobysonia.com/products.json?limit=250"
        );
        if (!res.ok) return;
        const data = await res.json();
        const liveItems: Array<{
          title: string;
          images: Array<{ src: string }>;
        }> = data.products || [];

        if (liveItems.length === 0) return;

        setProducts((prev) =>
          prev.map((item) => {
            const normalizedTarget = item.title.toLowerCase().trim();
            const match = liveItems.find(
              (live) =>
                live.title.toLowerCase().trim() === normalizedTarget ||
                live.title.toLowerCase().includes(normalizedTarget) ||
                normalizedTarget.includes(live.title.toLowerCase().trim())
            );

            if (match && match.images && match.images.length > 0) {
              return {
                ...item,
                images: match.images.map((img) => img.src),
              };
            }
            return item;
          })
        );
      } catch {
        // Keep studio fallbacks if offline
      }
    }

    syncLiveMisoCatalog();
  }, []);

  useGSAP(
    () => {
      if (marqueeRef.current) {
        gsap.to(marqueeRef.current, {
          xPercent: -50,
          repeat: -1,
          duration: 28,
          ease: "none",
        });
      }

      gsap.utils.toArray<HTMLElement>(".gsap-section").forEach((section) => {
        const chars = section.querySelectorAll(".gsap-char");
        if (chars.length > 0) {
          gsap.fromTo(
            chars,
            { y: 28, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.7,
              stagger: 0.015,
              ease: "power3.out",
              scrollTrigger: {
                trigger: section,
                start: "top 86%",
              },
            }
          );
        }
      });
    },
    { scope: containerRef }
  );

  const silverPersonality = useMemo(
    () => products.filter((p) => p.section === "personality"),
    [products]
  );
  const pierceFreeCuffs = useMemo(
    () => products.filter((p) => p.section === "pierce_free"),
    [products]
  );
  const everydayBracelets = useMemo(
    () => [
      ...products.filter((p) => p.section === "bracelets"),
      ...products.filter((p) => p.section === "whats_new"),
    ],
    [products]
  );
  const mostWantedAndHardware = useMemo(
    () => [
      ...products.filter((p) => p.section === "most_wanted"),
      ...products.filter((p) => p.section === "accessories"),
    ],
    [products]
  );

  return (
    <div
      ref={containerRef}
      className="relative min-h-screen bg-[#050508] text-zinc-100 overflow-x-hidden"
    >
      {/* Always-Present Shrinking Glassmorphic Navbar */}
      <Navbar />
      <CartDrawer />

      {/* =========================================================
          1. CALLIGRAPHIC "MS" -> BRIGHT PATTERN -> MISO LUXE SCREEN
         ========================================================= */}
      <HeroScroll3D />

      {/* =========================================================
          2. SOFT GEN-Z STATEMENT EDITORIAL BANNER + KINETIC TICKER
         ========================================================= */}
      <div className="w-full overflow-hidden border-y border-white/10 bg-[#08080D] py-3.5">
        <div
          ref={marqueeRef}
          className="flex whitespace-nowrap gap-14 text-[11px] font-mono uppercase tracking-[0.3em] text-zinc-300 w-max"
        >
          {[...Array(2)].map((_, idx) => (
            <div key={idx} className="flex items-center gap-14">
              <span className="text-[#E5D3B3] flex items-center gap-2 font-semibold">
                <Sparkles className="w-3.5 h-3.5" /> MISO BY SONIA • 925 STERLING SILVER
              </span>
              <span className="text-zinc-600">✦</span>
              <span>SOFT LUXURY • BOLD STATEMENT</span>
              <span className="text-zinc-600">✦</span>
              <span className="text-white">FREE SHIPPING ABOVE ₹499</span>
              <span className="text-zinc-600">✦</span>
              <span className="text-[#E5D3B3]">1-YEAR ANTI-TARNISH WARRANTY</span>
              <span className="text-zinc-600">✦</span>
            </div>
          ))}
        </div>
      </div>

      {/* Editorial Manifesto Strip */}
      <section className="py-16 px-4 md:px-8 max-w-6xl mx-auto text-center border-b border-white/8">
        <p className="text-[10px] font-mono uppercase tracking-[0.35em] text-[#E5D3B3] mb-4">
          THE ARCHIVE MANIFESTO
        </p>
        <h2 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-[-0.04em] leading-[1.02] text-white">
          QUIET LUXURY MEETS{" "}
          <span className="font-serif italic font-light text-[#E5D3B3]">
            unapologetic statement.
          </span>
        </h2>
        <p className="mt-4 max-w-xl mx-auto text-xs sm:text-sm text-zinc-400 font-light leading-relaxed">
          Crafted in certified 92.5% Sterling Silver and waterproof 316L hardware.
          Designed to be layered effortlessly, worn in the shower, and kept forever.
        </p>
      </section>

      {/* =========================================================
          CHAPTER 01 // STREAMING RIGHT (->)
          MISO LUXE • 925 STERLING SILVER
         ========================================================= */}
      <section
        id="section-925-silver"
        className="gsap-section py-18 border-b border-white/8 space-y-10"
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex items-baseline gap-5">
            <span className="text-5xl sm:text-7xl font-serif italic font-light text-[#E5D3B3]/35 leading-none select-none">
              01
            </span>
            <div>
              <p className="text-[10px] font-mono uppercase tracking-[0.32em] text-[#E5D3B3] mb-1.5">
                <GsapAnimatedText text="MISO LUXE • CERTIFIED 92.5% SILVER" />
              </p>
              <h2 className="text-3xl sm:text-5xl font-black tracking-[-0.03em] uppercase text-white">
                <GsapAnimatedText text="PICK A PERSONALITY" />
              </h2>
              <p className="text-sm font-serif italic text-zinc-400 mt-1">
                heirloom silver pendants with physical authenticity certification.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 self-start md:self-auto">
            <span className="miso-glass rounded-full px-4 py-2 text-[10px] font-mono uppercase tracking-[0.22em] text-[#E5D3B3]">
              GLIDING RIGHT →
            </span>
          </div>
        </div>

        <InfiniteProductStream
          items={silverPersonality}
          direction="right"
          speedSeconds={38}
        />
      </section>

      {/* =========================================================
          CHAPTER 02 // STREAMING LEFT (<-)
          PIERCE-FREE • JUST CUFF & GO
         ========================================================= */}
      <section
        id="section-pierce-free"
        className="gsap-section py-18 border-b border-white/8 space-y-10"
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex items-baseline gap-5">
            <span className="text-5xl sm:text-7xl font-serif italic font-light text-[#E5D3B3]/35 leading-none select-none">
              02
            </span>
            <div>
              <p className="text-[10px] font-mono uppercase tracking-[0.32em] text-[#E5D3B3] mb-1.5">
                <GsapAnimatedText text="NO PIERCING • ALL ATTITUDE" />
              </p>
              <h2 className="text-3xl sm:text-5xl font-black tracking-[-0.03em] uppercase text-white">
                <GsapAnimatedText text="JUST CUFF & GO" />
              </h2>
              <p className="text-sm font-serif italic text-zinc-400 mt-1">
                sculptural ear architecture that clips on in two seconds flat.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 self-start md:self-auto">
            <span className="miso-glass rounded-full px-4 py-2 text-[10px] font-mono uppercase tracking-[0.22em] text-[#E5D3B3]">
              ← GLIDING LEFT
            </span>
          </div>
        </div>

        <InfiniteProductStream
          items={pierceFreeCuffs}
          direction="left"
          speedSeconds={36}
        />
      </section>

      {/* =========================================================
          CHAPTER 03 // STREAMING RIGHT (->)
          EVERYDAY BRACELETS & CHAINS
         ========================================================= */}
      <section
        id="section-bracelets"
        className="gsap-section py-18 border-b border-white/8 space-y-10"
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex items-baseline gap-5">
            <span className="text-5xl sm:text-7xl font-serif italic font-light text-[#E5D3B3]/35 leading-none select-none">
              03
            </span>
            <div>
              <p className="text-[10px] font-mono uppercase tracking-[0.32em] text-[#E5D3B3] mb-1.5">
                <GsapAnimatedText text="SWEATPROOF • SHOWER SAFE 316L" />
              </p>
              <h2 className="text-3xl sm:text-5xl font-black tracking-[-0.03em] uppercase text-white">
                <GsapAnimatedText text="EVERYDAY WRIST ARMOR" />
              </h2>
              <p className="text-sm font-serif italic text-zinc-400 mt-1">
                minimalist micro-links and bold cuban chains built for daily stacking.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 self-start md:self-auto">
            <span className="miso-glass rounded-full px-4 py-2 text-[10px] font-mono uppercase tracking-[0.22em] text-[#E5D3B3]">
              GLIDING RIGHT →
            </span>
          </div>
        </div>

        <InfiniteProductStream
          items={everydayBracelets}
          direction="right"
          speedSeconds={44}
        />
      </section>

      {/* =========================================================
          CHAPTER 04 // STREAMING LEFT (<-)
          MOST WANTED & HARDWARE ARCHIVE
         ========================================================= */}
      <section
        id="section-most-wanted"
        className="gsap-section py-18 border-b border-white/8 space-y-10"
      >
        <div
          id="section-hardware"
          className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div className="flex items-baseline gap-5">
            <span className="text-5xl sm:text-7xl font-serif italic font-light text-[#E5D3B3]/35 leading-none select-none">
              04
            </span>
            <div>
              <p className="text-[10px] font-mono uppercase tracking-[0.32em] text-[#E5D3B3] mb-1.5">
                <GsapAnimatedText text="CULT FAVORITES & COLLECTIBLE OBJECTS" />
              </p>
              <h2 className="text-3xl sm:text-5xl font-black tracking-[-0.03em] uppercase text-white">
                <GsapAnimatedText text="MAIN CHARACTER KIT" />
              </h2>
              <p className="text-sm font-serif italic text-zinc-400 mt-1">
                molten lighter cases, money clips, signet bands & signature hardware.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={openCart}
            className="self-start md:self-auto inline-flex items-center gap-2 rounded-full bg-[#E5D3B3] hover:bg-white text-black px-5 py-2.5 text-[11px] font-extrabold uppercase tracking-[0.18em] transition cursor-pointer"
          >
            <span>Instant Checkout</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <InfiniteProductStream
          items={mostWantedAndHardware}
          direction="left"
          speedSeconds={42}
        />
      </section>

      {/* =========================================================
          CHAPTER 05 // SHOP THE LOOK REELS
         ========================================================= */}
      <section
        id="shop-the-look"
        className="gsap-section py-18 px-4 md:px-8 max-w-7xl mx-auto border-b border-white/8"
      >
        <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="flex items-baseline gap-5">
            <span className="text-5xl sm:text-7xl font-serif italic font-light text-[#E5D3B3]/35 leading-none select-none">
              05
            </span>
            <div>
              <p className="text-[10px] font-mono uppercase tracking-[0.32em] text-[#E5D3B3] mb-1.5">
                <GsapAnimatedText text="ON-BODY MOTION LOOKBOOK" />
              </p>
              <h2 className="text-3xl sm:text-5xl font-black tracking-[-0.03em] uppercase text-white">
                <GsapAnimatedText text="SHOP THE LOOK" />
              </h2>
            </div>
          </div>
          <span className="text-xs font-serif italic text-[#E5D3B3]">
            tap any frame to add the piece directly to your bag →
          </span>
        </div>

        <div className="flex gap-4 overflow-x-auto no-scrollbar pb-4">
          {SHOP_THE_LOOK_REELS.map((reel, idx) => (
            <div
              key={reel.id}
              onClick={() =>
                addItem(
                  {
                    variantId: reel.variantId,
                    productId: reel.id,
                    title: reel.productTitle,
                    material: "925 Sterling Silver",
                    size: "O/S",
                    price: reel.price,
                    image: reel.poster,
                  },
                  true
                )
              }
              className="relative w-48 sm:w-54 h-84 sm:h-94 rounded-3xl overflow-hidden miso-glass shrink-0 group cursor-pointer transition-all duration-300 hover:border-[#E5D3B3]"
            >
              <img
                src={reel.poster}
                alt={reel.productTitle}
                className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/15 to-black/35" />

              <div className="absolute top-3 left-3 right-3 flex items-center justify-between text-white">
                <span className="miso-glass rounded-full px-2.5 py-0.5 text-[9px] font-mono uppercase">
                  LOOK 0{idx + 1}
                </span>
                <div className="flex gap-1">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-black/50 border border-white/15">
                    <Maximize2 className="h-3 w-3" />
                  </span>
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-black/50 border border-white/15">
                    <VolumeX className="h-3 w-3" />
                  </span>
                </div>
              </div>

              <div className="absolute bottom-3 left-3 right-3">
                <div className="flex items-center gap-2 rounded-2xl miso-glass p-2.5 text-white">
                  <img
                    src={reel.poster}
                    alt={reel.productTitle}
                    className="h-8 w-8 rounded-lg object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-[11px] font-bold truncate">
                      {reel.productTitle}
                    </p>
                    <p className="text-[10px] font-mono text-[#E5D3B3]">
                      ₹{reel.price.toLocaleString("en-IN")}
                    </p>
                  </div>
                  <span className="rounded-full bg-[#E5D3B3] text-black px-2.5 py-1 text-[9px] font-extrabold uppercase shrink-0">
                    + BAG
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================
          CHAPTER 06 // SOFT CHAMPAGNE-PEARL LUXURY REVIEWS
         ========================================================= */}
      <section className="gsap-section py-20 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="relative rounded-3xl bg-linear-to-br from-[#FAF7F2] via-[#F2ECE1] to-[#E6D9C6] text-neutral-950 p-8 sm:p-12 md:p-16 border border-white/50 shadow-[0_30px_90px_rgba(229,211,179,0.16)] overflow-hidden">
          <div className="relative z-10 mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-black/6 border border-black/12 px-4 py-1 text-[10px] font-mono font-bold uppercase tracking-[0.28em] text-neutral-800 mb-3">
                <Sparkles className="w-3 h-3" /> 210,000+ HOMIES WEARING MISO
              </span>
              <h2 className="text-3xl sm:text-5xl font-black tracking-[-0.03em] text-neutral-950">
                <GsapAnimatedText text="COMMUNITY CO-SIGN." />
              </h2>
              <p className="text-base sm:text-lg font-serif italic text-neutral-600 mt-1">
                check what our homies say about the archive.
              </p>
            </div>

            <div className="flex items-center gap-2 rounded-2xl bg-neutral-950 text-white px-5 py-3 self-start md:self-auto">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="h-3.5 w-3.5 fill-[#E5D3B3] text-[#E5D3B3]"
                  />
                ))}
              </div>
              <span className="text-xs font-mono font-bold text-[#E5D3B3] ml-1">
                4.9 ★ (5,141+ REVIEWS)
              </span>
            </div>
          </div>

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {HOMIE_REVIEWS.map((rev) => (
              <div
                key={rev.id}
                className="flex flex-col justify-between min-h-52 rounded-2xl bg-white/92 backdrop-blur-xl p-6 border border-black/8 shadow-[0_12px_35px_rgba(0,0,0,0.04)]"
              >
                <div>
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="h-3.5 w-3.5 fill-neutral-900 text-neutral-900"
                      />
                    ))}
                  </div>
                  {rev.title && (
                    <p className="text-sm font-black uppercase tracking-wider text-neutral-950 mb-1">
                      {rev.title}
                    </p>
                  )}
                  <p className="text-sm font-serif italic text-neutral-700 leading-relaxed">
                    &ldquo;{rev.comment}&rdquo;
                  </p>
                </div>

                <div className="pt-4 border-t border-black/8 mt-6 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-extrabold text-neutral-950">
                      {rev.author}
                    </p>
                    <p className="text-[11px] font-mono text-neutral-500">
                      {rev.item}
                    </p>
                  </div>
                  <span className="rounded-full bg-emerald-500/12 border border-emerald-600/25 px-2.5 py-0.5 text-[9px] font-mono font-bold uppercase text-emerald-900">
                    ● VERIFIED
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          CHAPTER 07 // LUXURY GLASSMORPHIC STATEMENT FOOTER
         ========================================================= */}
      <footer className="relative px-4 md:px-8 pb-12 pt-4 max-w-7xl mx-auto">
        <div className="rounded-3xl miso-glass-bright p-8 sm:p-12 md:p-14 text-white space-y-12">
          {/* Top Glass Trust Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pb-10 border-b border-white/12">
            <div className="flex items-center gap-4 rounded-2xl miso-glass p-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E5D3B3] text-black">
                <Shield className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider">
                  1-Year Anti-Tarnish Warranty
                </p>
                <p className="text-[11px] text-zinc-300 mt-0.5">
                  Hassle-free replacement coverage across India.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-2xl miso-glass p-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E5D3B3] text-black">
                <Smile className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider">
                  210,000+ Community Homies
                </p>
                <p className="text-[11px] text-zinc-300 mt-0.5">
                  Fast dispatch, Partial COD & express delivery.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-2xl miso-glass p-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E5D3B3] text-black">
                <Droplet className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider">
                  Waterproof & Sweatproof
                </p>
                <p className="text-[11px] text-zinc-300 mt-0.5">
                  925 Sterling Silver & 316L Stainless Steel.
                </p>
              </div>
            </div>
          </div>

          {/* Middle Footer Navigation */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#E5D3B3]">
                MISO BY SONIA • ARCHIVE CLUB
              </p>
              <h3 className="text-2xl sm:text-3xl font-black tracking-tight">
                Unlock 5% OFF your first order & early access to 925 Silver drops.
              </h3>

              {vipJoined ? (
                <div className="inline-flex items-center gap-2 rounded-full bg-emerald-950/90 border border-emerald-400/40 px-4 py-2.5 text-xs text-emerald-300">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Welcome to the Inner Circle! Use Code: MISO5</span>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (vipEmail) setVipJoined(true);
                  }}
                  className="flex max-w-md rounded-full miso-glass p-1.5"
                >
                  <input
                    type="email"
                    required
                    placeholder="Enter your email..."
                    value={vipEmail}
                    onChange={(e) => setVipEmail(e.target.value)}
                    className="flex-1 bg-transparent px-4 text-xs text-white placeholder:text-zinc-300 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="rounded-full bg-[#E5D3B3] hover:bg-white text-black px-5 py-2 text-xs font-extrabold uppercase tracking-wider transition cursor-pointer"
                  >
                    Join
                  </button>
                </form>
              )}
            </div>

            <div className="lg:col-span-3 space-y-2.5 text-xs text-zinc-200">
              <h4 className="font-mono font-bold uppercase tracking-widest text-[#E5D3B3] mb-3">
                SHOP BY CATEGORY
              </h4>
              <p>
                <a href="#section-925-silver" className="hover:text-[#E5D3B3] transition">
                  Miso Luxe | 925 Sterling Silver
                </a>
              </p>
              <p>
                <a href="#section-pierce-free" className="hover:text-[#E5D3B3] transition">
                  Pierce-Free • Just Cuff & Go
                </a>
              </p>
              <p>
                <a href="#section-bracelets" className="hover:text-[#E5D3B3] transition">
                  Everyday Waterproof Bracelets
                </a>
              </p>
              <p>
                <a href="#section-most-wanted" className="hover:text-[#E5D3B3] transition">
                  Most Wanted Signatures
                </a>
              </p>
            </div>

            <div className="lg:col-span-2 space-y-2.5 text-xs text-zinc-200">
              <h4 className="font-mono font-bold uppercase tracking-widest text-[#E5D3B3] mb-3">
                SHOP BY PRODUCT
              </h4>
              <p>
                <a href="#section-bracelets" className="hover:text-[#E5D3B3] transition">
                  Bracelets & Links
                </a>
              </p>
              <p>
                <a href="#section-most-wanted" className="hover:text-[#E5D3B3] transition">
                  Rings & Signets
                </a>
              </p>
              <p>
                <a href="#section-925-silver" className="hover:text-[#E5D3B3] transition">
                  925 Pendants
                </a>
              </p>
              <p>
                <a href="#section-hardware" className="hover:text-[#E5D3B3] transition">
                  Caps & Lighter Cases
                </a>
              </p>
            </div>

            <div className="lg:col-span-2 space-y-2.5 text-xs text-zinc-200">
              <h4 className="font-mono font-bold uppercase tracking-widest text-[#E5D3B3] mb-3">
                PORTALS
              </h4>
              <p className="hover:text-white cursor-pointer">Track Order</p>
              <p className="hover:text-white cursor-pointer">Return & Exchange</p>
              <p className="hover:text-white cursor-pointer">1-Year Warranty</p>
              <div className="pt-2">
                <a
                  href="/admin"
                  className="inline-flex items-center gap-1.5 rounded-full bg-emerald-950/90 border border-emerald-400/40 px-4 py-1.5 text-[11px] font-mono font-bold text-emerald-300 hover:bg-emerald-900 transition"
                >
                  <span>Admin Hub →</span>
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Sign-Off (No Full Stop + Smaller Italic "by Sonia") */}
          <div className="pt-8 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-6">
            <span className="flex items-baseline gap-3 text-4xl sm:text-6xl font-black tracking-[-0.04em] lowercase text-liquid-silver">
              <span>miso</span>
              <span className="text-lg sm:text-2xl text-[#E5D3B3] font-serif italic font-light tracking-[0.18em]">
                by Sonia
              </span>
            </span>

            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="miso-glass inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-mono uppercase tracking-widest hover:bg-[#E5D3B3] hover:text-black transition cursor-pointer"
            >
              <span>BACK TO TOP</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
