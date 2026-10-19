"use client";

import React, { useState } from "react";
import { MisoProduct } from "@/lib/catalog-data";
import { useCart } from "@/store/use-cart";
import { Plus, Sparkles, ShieldCheck, Check } from "lucide-react";

export function ProductCard({ product }: { product: MisoProduct }) {
  const [activeImgIndex, setActiveImgIndex] = useState(0);
  const [justAdded, setJustAdded] = useState(false);

  // Selector prevents unnecessary re-renders of the moving stream
  const addItem = useCart((state) => state.addItem);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addItem(
      {
        variantId: product.variantId || `var-${product.id}`,
        productId: product.id,
        title: product.title,
        material: product.material,
        size: "O/S",
        price: product.price,
        image: product.images[0],
      },
      true
    );
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <div
      onClick={handleAddToCart}
      className="group relative w-68 sm:w-74 shrink-0 mr-5 rounded-3xl miso-glass overflow-hidden cursor-pointer transition-all duration-500 hover:-translate-y-2 hover:border-[#E5D3B3]/80 hover:shadow-[0_20px_40px_rgba(229,211,179,0.15)] select-none"
    >
      {/* Top Minimal Badge */}
      <div className="absolute top-3 left-3 right-3 z-20 flex items-center justify-between pointer-events-none">
        {product.badge ? (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-black/80 border border-[#E5D3B3]/45 backdrop-blur-md px-3 py-1 text-[9px] font-mono font-bold uppercase tracking-widest text-[#E5D3B3]">
            <Sparkles className="w-2.5 h-2.5 fill-[#E5D3B3]" />
            {product.badge}
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 rounded-full bg-black/65 border border-white/12 backdrop-blur-md px-2.5 py-1 text-[9px] font-mono uppercase tracking-widest text-zinc-300">
            <ShieldCheck className="w-2.5 h-2.5 text-[#E5D3B3]" />
            WATERPROOF
          </span>
        )}
      </div>

      {/* Product Studio Image */}
      <div className="relative aspect-4/5 w-full overflow-hidden bg-[#111118]">
        <img
          src={product.images[activeImgIndex]}
          alt={product.title}
          className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
          loading="lazy"
        />

        <div className="absolute inset-x-0 bottom-0 h-20 bg-linear-to-t from-[#0A0A0F] via-[#0A0A0F]/40 to-transparent pointer-events-none" />

        {/* Angle Dots */}
        {product.images.length > 1 && (
          <div
            onClick={(e) => e.stopPropagation()}
            className="absolute bottom-3 left-3 z-20 flex items-center gap-1.5"
          >
            {product.images.slice(0, 4).map((_, dotIdx) => (
              <button
                key={dotIdx}
                type="button"
                onClick={() => setActiveImgIndex(dotIdx)}
                aria-label={`Angle ${dotIdx + 1}`}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  dotIdx === activeImgIndex
                    ? "w-5 bg-[#E5D3B3]"
                    : "w-1.5 bg-white/35 hover:bg-white"
                }`}
              />
            ))}
          </div>
        )}

        {/* One-Tap Bag Button */}
        <button
          type="button"
          onClick={handleAddToCart}
          className="absolute bottom-3 right-3 z-20 inline-flex items-center gap-1.5 rounded-full bg-[#E5D3B3] hover:bg-white text-black px-3.5 py-1.5 text-[10px] font-extrabold uppercase tracking-wider shadow-lg transition-colors cursor-pointer"
        >
          {justAdded ? (
            <>
              <Check className="w-3 h-3" />
              <span>ADDED</span>
            </>
          ) : (
            <>
              <Plus className="w-3 h-3" />
              <span>BAG</span>
            </>
          )}
        </button>
      </div>

      {/* Glassmorphic Minimal Meta Footer */}
      <div className="p-4 flex flex-col gap-1 border-t border-white/10 bg-black/20 backdrop-blur-md relative z-20">
        <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-zinc-400">
          <span>{product.material}</span>
          <span className="text-[#E5D3B3]">● IN STOCK</span>
        </div>

        <div className="flex items-baseline justify-between gap-2 mt-0.5">
          <h3 className="text-sm font-semibold tracking-tight text-white group-hover:text-[#E5D3B3] transition-colors truncate">
            {product.title}
          </h3>
          <span className="text-sm font-mono font-bold text-white shrink-0">
            ₹{product.price.toLocaleString("en-IN")}
          </span>
        </div>
      </div>
    </div>
  );
}
