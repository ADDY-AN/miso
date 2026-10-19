// app/(dashboard)/admin/page.tsx
"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  LayoutGrid,
  Layers,
  Kanban,
  MessageSquare,
  ShieldCheck,
  Film,
  Settings,
  TrendingUp,
  AlertTriangle,
  Plus,
  ArrowRight,
  ExternalLink,
} from "lucide-react";

interface OrderCard {
  id: string;
  orderNo: string;
  item: string;
  note: string;
  price: number;
  status: "new" | "processing" | "shipped";
}

const INITIAL_ORDERS: OrderCard[] = [
  {
    id: "1",
    orderNo: "#4093",
    item: "Waves Pendant",
    note: "Include 925 Cert.",
    price: 1720,
    status: "new",
  },
  {
    id: "2",
    orderNo: "#4095",
    item: "S. Steel Bracelet",
    note: "Sizing Cert.",
    price: 1720,
    status: "new",
  },
  {
    id: "3",
    orderNo: "#4096",
    item: "Eagle Pendant",
    note: "Include 925 Cert.",
    price: 2320,
    status: "new",
  },
  {
    id: "4",
    orderNo: "#4092",
    item: "Batman Ring",
    note: "Size 8 check",
    price: 1020,
    status: "processing",
  },
  {
    id: "5",
    orderNo: "#4091",
    item: "Waves Pendant",
    note: "Check Chain Length",
    price: 1720,
    status: "processing",
  },
];

export default function AdminDashboardPage() {
  const [activeTab, setActiveTab] = useState<
    "kanban" | "variants" | "reels" | "reviews"
  >("kanban");
  const [activeRole, setActiveRole] = useState<"admin" | "employee">("admin");
  const [orders, setOrders] = useState<OrderCard[]>(INITIAL_ORDERS);

  const advanceOrder = (id: string) => {
    setOrders((prev) =>
      prev.map((o) => {
        if (o.id !== id) return o;
        const nextStatus =
          o.status === "new"
            ? "processing"
            : o.status === "processing"
            ? "shipped"
            : "shipped";
        return { ...o, status: nextStatus };
      })
    );
  };

  return (
    <div className="flex min-h-screen bg-[#0d0d0d] text-white">
      {/* Left Sidebar */}
      <aside className="w-64 border-r border-neutral-800 bg-[#121212] flex flex-col justify-between p-6 shrink-0">
        <div className="space-y-8">
          <div>
            <Link
              href="/"
              className="text-4xl font-bold tracking-tight lowercase block"
            >
              miso
            </Link>
            <span className="text-[11px] font-semibold tracking-[0.22em] text-neutral-400 uppercase">
              {activeRole === "admin" ? "ADMIN HUB" : "EMPLOYEE HUB"}
            </span>
          </div>

          <nav className="space-y-1.5 text-sm">
            <button
              onClick={() => setActiveTab("kanban")}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg transition cursor-pointer ${
                activeTab === "kanban"
                  ? "bg-neutral-800 text-white font-medium border-l-2 border-white"
                  : "text-neutral-400 hover:text-white hover:bg-neutral-900"
              }`}
            >
              <Kanban className="h-4 w-4" />
              Order Pipeline (Kanban)
            </button>

            <button
              onClick={() => setActiveTab("variants")}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg transition cursor-pointer ${
                activeTab === "variants"
                  ? "bg-neutral-800 text-white font-medium border-l-2 border-white"
                  : "text-neutral-400 hover:text-white hover:bg-neutral-900"
              }`}
            >
              <Layers className="h-4 w-4" />
              Product Variants
            </button>

            <button
              onClick={() => setActiveTab("reels")}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg transition cursor-pointer ${
                activeTab === "reels"
                  ? "bg-neutral-800 text-white font-medium border-l-2 border-white"
                  : "text-neutral-400 hover:text-white hover:bg-neutral-900"
              }`}
            >
              <Film className="h-4 w-4" />
              Media (Video Reels)
            </button>

            <button
              onClick={() => setActiveTab("reviews")}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg transition cursor-pointer ${
                activeTab === "reviews"
                  ? "bg-neutral-800 text-white font-medium border-l-2 border-white"
                  : "text-neutral-400 hover:text-white hover:bg-neutral-900"
              }`}
            >
              <MessageSquare className="h-4 w-4" />
              Support & Reviews
            </button>
          </nav>
        </div>

        <div className="space-y-3 pt-6 border-t border-neutral-800 text-xs">
          <Link
            href="/"
            className="flex items-center justify-between text-neutral-400 hover:text-white py-1"
          >
            <span>View Live Storefront</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>
          <div className="flex items-center gap-2 text-neutral-500">
            <Settings className="h-4 w-4" />
            <span>Supabase RLS Connected</span>
          </div>
        </div>
      </aside>

      {/* Main Workspace */}
      <main className="flex-1 p-8 overflow-y-auto space-y-8">
        {/* Top Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-3xl font-semibold tracking-tight">
            Fulfillment & Operations
          </h1>

          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full bg-emerald-950/80 border border-emerald-800/60 px-3.5 py-1.5 text-xs font-medium text-emerald-400">
              <ShieldCheck className="h-3.5 w-3.5" />
              Supabase Security Active
            </span>

            {/* Role Switcher to test Admin vs Employee RBAC views */}
            <button
              onClick={() =>
                setActiveRole(activeRole === "admin" ? "employee" : "admin")
              }
              className="rounded-lg border border-neutral-700 bg-neutral-900 px-3.5 py-1.5 text-xs font-medium text-neutral-200 hover:bg-neutral-800 cursor-pointer"
            >
              Role: {activeRole === "admin" ? "Sonia (Admin)" : "Fulfillment Staff (Employee)"} ⇄
            </button>
          </div>
        </div>

        {/* KPI Cards Row (Revenue hidden for Employee role) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {activeRole === "admin" ? (
            <div className="rounded-xl border border-neutral-800 bg-[#161616] p-5 flex items-center justify-between">
              <div>
                <p className="text-xs text-neutral-400">Today&apos;s Revenue</p>
                <p className="text-3xl font-bold mt-1">₹1,52,420</p>
              </div>
              <div className="flex flex-col items-end text-emerald-400 text-xs font-medium">
                <span className="flex items-center gap-1">
                  <TrendingUp className="h-4 w-4" /> +18.4%
                </span>
                <span className="text-[11px] text-neutral-500 mt-1">
                  vs yesterday
                </span>
              </div>
            </div>
          ) : (
            <div className="rounded-xl border border-neutral-800 bg-[#161616] p-5">
              <p className="text-xs text-neutral-400">Assigned Shift Station</p>
              <p className="text-xl font-bold mt-1 text-emerald-400">
                925 Silver & Ring QC
              </p>
            </div>
          )}

          <div className="rounded-xl border border-neutral-800 bg-[#161616] p-5">
            <p className="text-xs text-neutral-400">Pending Orders (24)</p>
            <p className="text-3xl font-bold mt-1">
              {orders.filter((o) => o.status !== "shipped").length + 19}
            </p>
          </div>

          <div className="rounded-xl border border-neutral-800 bg-[#161616] p-5">
            <p className="text-xs text-neutral-400">Return & Size Triage (3)</p>
            <p className="text-3xl font-bold mt-1">3</p>
          </div>
        </div>

        {/* Tab 1: Order Pipeline Kanban */}
        {activeTab === "kanban" && (
          <div className="space-y-4">
            <h2 className="text-sm font-bold uppercase tracking-wider text-neutral-300">
              ORDER FLOW
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Column 1: NEW */}
              <div className="rounded-xl border border-neutral-800 bg-[#141414] p-4 space-y-3">
                <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-neutral-400 pb-2 border-b border-neutral-800">
                  <span>
                    NEW ({orders.filter((o) => o.status === "new").length})
                  </span>
                  <span>•••</span>
                </div>
                {orders
                  .filter((o) => o.status === "new")
                  .map((order) => (
                    <div
                      key={order.id}
                      className="rounded-lg border border-neutral-700/80 bg-[#222222] p-4 space-y-2"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm font-semibold">
                          Order {order.orderNo} - {order.item}
                        </p>
                        <button
                          onClick={() => advanceOrder(order.id)}
                          title="Move to Processing"
                          className="rounded bg-white/10 p-1 hover:bg-white hover:text-black transition cursor-pointer"
                        >
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <p className="text-xs text-amber-300 font-medium">
                        ({order.note})
                      </p>
                      <p className="text-xs text-neutral-300">
                        Rs. {order.price.toLocaleString("en-IN")}.00
                      </p>
                    </div>
                  ))}
              </div>

              {/* Column 2: PROCESSING */}
              <div className="rounded-xl border border-neutral-800 bg-[#141414] p-4 space-y-3">
                <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-neutral-400 pb-2 border-b border-neutral-800">
                  <span>
                    PROCESSING (
                    {orders.filter((o) => o.status === "processing").length})
                  </span>
                  <span>•••</span>
                </div>
                {orders
                  .filter((o) => o.status === "processing")
                  .map((order) => (
                    <div
                      key={order.id}
                      className="rounded-lg border border-neutral-700/80 bg-[#222222] p-4 space-y-2"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm font-semibold">
                          Order {order.orderNo} - {order.item}
                        </p>
                        <button
                          onClick={() => advanceOrder(order.id)}
                          title="Mark Shipped"
                          className="rounded bg-emerald-500/20 text-emerald-300 p-1 hover:bg-emerald-400 hover:text-black transition cursor-pointer"
                        >
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <p className="text-xs text-neutral-400">({order.note})</p>
                      <p className="text-xs text-neutral-300">
                        Rs. {order.price.toLocaleString("en-IN")}.00
                      </p>
                    </div>
                  ))}
              </div>

              {/* Column 3: SHIPPED & LOW STOCK ALERTS */}
              <div className="rounded-xl border border-neutral-800 bg-[#141414] p-4 space-y-3">
                <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-neutral-400 pb-2 border-b border-neutral-800">
                  <span>SHIPPED & STOCK ALERTS</span>
                  <span>•••</span>
                </div>

                {[1, 2, 3].map((alertIdx) => (
                  <div
                    key={alertIdx}
                    className="rounded-lg border border-amber-700/50 bg-amber-950/30 p-4 space-y-1"
                  >
                    <p className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                      <AlertTriangle className="h-3.5 w-3.5" />
                      LOW STOCK: Melt Lighter Case (miso)
                    </p>
                    <p className="text-[11px] text-neutral-300">
                      Only 3 units remaining in warehouse
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Product & Variant Studio */}
        {activeTab === "variants" && (
          <div className="rounded-xl border border-neutral-800 bg-[#141414] p-6 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold">Catalog & Variant Manager</h2>
                <p className="text-xs text-neutral-400">
                  Add or update 925 Sterling Silver & Stainless Steel SKUs
                </p>
              </div>
              <button className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-xs font-bold text-black">
                <Plus className="h-4 w-4" /> Add New SKU
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-neutral-800 text-neutral-400 uppercase">
                  <tr>
                    <th className="py-3 px-4">Product Title</th>
                    <th className="py-3 px-4">Material</th>
                    <th className="py-3 px-4">Price</th>
                    <th className="py-3 px-4">Cert Required</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-800">
                  <tr>
                    <td className="py-3.5 px-4 font-medium">Waves Pendant</td>
                    <td className="py-3.5 px-4 text-emerald-400">925 Sterling Silver</td>
                    <td className="py-3.5 px-4">Rs. 1,720.00</td>
                    <td className="py-3.5 px-4">Yes (Auto-tagged)</td>
                  </tr>
                  <tr>
                    <td className="py-3.5 px-4 font-medium">Melt Lighter Case</td>
                    <td className="py-3.5 px-4">S. Steel</td>
                    <td className="py-3.5 px-4">Rs. 1,999.00</td>
                    <td className="py-3.5 px-4">No</td>
                  </tr>
                  <tr>
                    <td className="py-3.5 px-4 font-medium">Thorn Cuff (Pierce-Free)</td>
                    <td className="py-3.5 px-4">S. Steel</td>
                    <td className="py-3.5 px-4">Rs. 520.00</td>
                    <td className="py-3.5 px-4">No</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 3 & 4 Placeholder */}
        {(activeTab === "reels" || activeTab === "reviews") && (
          <div className="rounded-xl border border-neutral-800 bg-[#141414] p-8 text-center space-y-2">
            <LayoutGrid className="h-8 w-8 mx-auto text-neutral-400" />
            <h3 className="text-base font-bold uppercase">
              {activeTab === "reels"
                ? "Shop The Look Video Reel Manager"
                : "Homie Reviews & Warranty Triage"}
            </h3>
            <p className="text-xs text-neutral-400 max-w-md mx-auto">
              Connected to Storefront GSAP components. Upload new 9:16 vertical videos or approve customer testimonials.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
