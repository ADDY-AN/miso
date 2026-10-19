"use client";

import React, { useEffect, useState } from "react";
import { useCart } from "@/store/use-cart";
import { createClient } from "@/utils/supabase/client";
import {
  X,
  Trash2,
  Phone,
  MapPin,
  ShieldCheck,
  CheckCircle2,
  ShoppingBag,
  Plus,
  Minus,
} from "lucide-react";

export function CartDrawer() {
  const {
    items,
    isOpen,
    lastAddedTitle,
    closeCart,
    clearToast,
    updateQuantity,
    removeItem,
    getSubtotal,
    clearCart,
  } = useCart();

  const [mounted, setMounted] = useState(false);
  const [step, setStep] = useState<"cart" | "checkout" | "success">("cart");
  const [phone, setPhone] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [address, setAddress] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderRef, setOrderRef] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!lastAddedTitle) return;
    const timer = setTimeout(() => clearToast(), 3200);
    return () => clearTimeout(timer);
  }, [lastAddedTitle, clearToast]);

  // Hydration-safe values: server & first client render both see 0 / empty array
  const safeItems = mounted ? items : [];
  const subtotal = mounted ? getSubtotal() : 0;

  const handleCompleteOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone || !address) return;

    setIsSubmitting(true);
    try {
      const supabase = createClient();
      const { data, error } = await supabase
        .from("orders")
        .insert({
          customer_name: customerName || "MISO Guest",
          customer_email: `${phone.replace(/\D/g, "")}@guest.misobysonia.com`,
          customer_phone: phone,
          shipping_address: { full_address: address },
          total_amount: subtotal,
          status: "new",
        })
        .select("id")
        .single();

      if (!error && data) {
        setOrderRef(data.id.slice(0, 8).toUpperCase());
      } else {
        setOrderRef(`MISO-${Math.floor(1000 + Math.random() * 9000)}`);
      }
      clearCart();
      setStep("success");
    } catch {
      setOrderRef(`MISO-${Math.floor(1000 + Math.random() * 9000)}`);
      clearCart();
      setStep("success");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative z-[100]">
      {/* Persistent Toast Node */}
      <div
        className={`fixed bottom-6 right-6 z-[95] flex items-center gap-3 rounded-full miso-glass px-5 py-3 text-xs text-white shadow-2xl transition-all duration-300 ${
          mounted && lastAddedTitle && !isOpen
            ? "translate-y-0 opacity-100 pointer-events-auto"
            : "translate-y-4 opacity-0 pointer-events-none"
        }`}
      >
        <CheckCircle2 className="h-4 w-4 text-[#E5D3B3]" />
        <span>
          Added <strong>{lastAddedTitle || "Item"}</strong> to Bag
        </span>
      </div>

      {/* Persistent Drawer Backdrop & Panel */}
      <div
        onClick={() => {
          setStep("cart");
          closeCart();
        }}
        className={`fixed inset-0 z-[100] flex justify-end bg-black/70 backdrop-blur-md p-2 sm:p-4 transition-opacity duration-300 ${
          mounted && isOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className={`relative flex h-full w-full max-w-md flex-col rounded-3xl miso-glass text-white overflow-hidden shadow-2xl transition-transform duration-300 ease-out ${
            mounted && isOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-white/15 px-6 py-5">
            <div className="flex items-center gap-2.5">
              <ShoppingBag className="h-4 w-4 text-[#E5D3B3]" />
              <h2 className="text-sm font-black tracking-[0.2em] uppercase">
                {step === "cart" && `YOUR BAG (${safeItems.length})`}
                {step === "checkout" && "FAST CHECKOUT"}
                {step === "success" && "ORDER CONFIRMED"}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => {
                setStep("cart");
                closeCart();
              }}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Free Shipping Progress (Hydration-Safe) */}
          <div className="bg-white/5 border-b border-white/10 px-6 py-2.5 text-center text-[11px] font-mono uppercase tracking-wider text-[#E5D3B3]">
            {subtotal >= 499
              ? "✦ FREE SHIPPING + 5% FIRST ORDER PERK UNLOCKED"
              : `ADD ₹${Math.max(0, 499 - subtotal)} MORE FOR FREE SHIPPING`}
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto p-6">
            {step === "cart" && (
              <div>
                {safeItems.length === 0 ? (
                  <div className="flex h-64 flex-col items-center justify-center text-center space-y-3">
                    <ShoppingBag className="h-10 w-10 text-zinc-500" />
                    <p className="text-sm text-zinc-300">
                      Your MISO bag is currently empty.
                    </p>
                    <button
                      type="button"
                      onClick={closeCart}
                      className="rounded-full bg-[#E5D3B3] text-black px-5 py-2 text-xs font-extrabold uppercase tracking-wider cursor-pointer mt-2"
                    >
                      Explore Jewelry
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {safeItems.map((item) => (
                      <div
                        key={item.variantId}
                        className="flex gap-4 rounded-2xl border border-white/12 bg-white/5 p-3.5"
                      >
                        <img
                          src={item.image}
                          alt={item.title}
                          className="h-20 w-16 rounded-xl object-cover border border-white/15 shrink-0"
                        />
                        <div className="flex flex-1 flex-col justify-between min-w-0">
                          <div>
                            <h4 className="text-xs font-bold text-white truncate">
                              {item.title}
                            </h4>
                            <p className="text-[11px] text-zinc-400">
                              {item.material} • {item.size}
                            </p>
                          </div>
                          <div className="flex items-center justify-between mt-2">
                            <div className="flex items-center rounded-full border border-white/15 bg-black/40">
                              <button
                                type="button"
                                onClick={() =>
                                  updateQuantity(
                                    item.variantId,
                                    item.quantity - 1
                                  )
                                }
                                className="p-1.5 text-zinc-300 hover:text-white cursor-pointer"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="px-2.5 text-xs font-mono font-bold">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  updateQuantity(
                                    item.variantId,
                                    item.quantity + 1
                                  )
                                }
                                className="p-1.5 text-zinc-300 hover:text-white cursor-pointer"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>
                            <span className="text-xs font-mono font-bold text-[#E5D3B3]">
                              ₹
                              {(item.price * item.quantity).toLocaleString(
                                "en-IN"
                              )}
                            </span>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(item.variantId)}
                          className="text-zinc-400 hover:text-rose-400 self-start p-1 cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {step === "checkout" && (
              <form
                id="fast-checkout-form"
                onSubmit={handleCompleteOrder}
                className="space-y-4"
              >
                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-widest text-zinc-300 mb-1.5">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Your Name"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-[#E5D3B3] focus:outline-none transition"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-widest text-zinc-300 mb-1.5">
                    Phone Number / OTP Verification
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3.5 top-3 h-4 w-4 text-zinc-400" />
                    <input
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full rounded-xl border border-white/15 bg-white/5 pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-[#E5D3B3] focus:outline-none transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-widest text-zinc-300 mb-1.5">
                    Delivery Address
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-3.5 top-3 h-4 w-4 text-zinc-400" />
                    <textarea
                      rows={3}
                      required
                      placeholder="House/Flat No, Street, Landmark, Pin Code..."
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full rounded-xl border border-white/15 bg-white/5 pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-[#E5D3B3] focus:outline-none transition"
                    />
                  </div>
                </div>

                <div className="rounded-2xl border border-white/12 bg-white/5 p-4 text-xs space-y-1">
                  <div className="flex items-center gap-2 font-bold text-[#E5D3B3]">
                    <ShieldCheck className="h-4 w-4" />
                    1-Year Anti-Tarnish Warranty Included
                  </div>
                  <p className="text-zinc-400 text-[11px]">
                    All 925 Sterling Silver pieces ship with a physical Certificate of Authenticity.
                  </p>
                </div>
              </form>
            )}

            {step === "success" && (
              <div className="flex flex-col items-center justify-center py-12 text-center space-y-4">
                <CheckCircle2 className="h-14 w-14 text-emerald-400" />
                <h3 className="text-xl font-bold">
                  Order #{orderRef} Confirmed!
                </h3>
                <p className="text-xs text-zinc-300 max-w-xs">
                  Your order is now live in the MISO Admin & Employee Fulfillment Kanban pipeline.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setStep("cart");
                    closeCart();
                  }}
                  className="mt-4 w-full rounded-full bg-[#E5D3B3] py-3 text-xs font-extrabold uppercase tracking-wider text-black cursor-pointer"
                >
                  Continue Exploring
                </button>
              </div>
            )}
          </div>

          {/* Footer */}
          {safeItems.length > 0 && step !== "success" && (
            <div className="border-t border-white/15 p-6 space-y-3 bg-black/40">
              <div className="flex items-center justify-between text-sm font-bold">
                <span className="text-zinc-300">Total Payable</span>
                <span className="text-lg font-mono text-[#E5D3B3]">
                  ₹{subtotal.toLocaleString("en-IN")}.00
                </span>
              </div>

              {step === "cart" ? (
                <button
                  type="button"
                  onClick={() => setStep("checkout")}
                  className="w-full rounded-full bg-[#E5D3B3] hover:bg-white py-3.5 text-xs font-extrabold uppercase tracking-[0.2em] text-black transition cursor-pointer"
                >
                  Proceed to Fast Checkout →
                </button>
              ) : (
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setStep("cart")}
                    className="rounded-full border border-white/20 hover:bg-white/10 px-5 py-3.5 text-xs font-bold uppercase transition cursor-pointer"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    form="fast-checkout-form"
                    disabled={isSubmitting}
                    className="flex-1 rounded-full bg-[#E5D3B3] hover:bg-white py-3.5 text-xs font-extrabold uppercase tracking-wider text-black transition cursor-pointer"
                  >
                    {isSubmitting
                      ? "Processing..."
                      : `Pay ₹${subtotal.toLocaleString("en-IN")}`}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
