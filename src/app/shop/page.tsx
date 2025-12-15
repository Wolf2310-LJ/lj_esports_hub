"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingCart, Plus, Minus, X, Trash2 } from "lucide-react";
import clsx from "clsx";
import Image from "next/image";

// Mock Data Import (In real app, fetch from API)
import PRODUCTS from "../../../data/products.json";

const TEAMS = [
    { id: "all", label: "All Merch", color: "bg-white text-black" },
    { id: "pixies", label: "Pixies Shop", color: "bg-pink-600 text-white" },
    { id: "syndicates", label: "Syndicates Shop", color: "bg-emerald-600 text-white" },
    { id: "tag", label: "TAG Shop", color: "bg-yellow-500 text-black" },
    { id: "noobz", label: "Noobz Shop", color: "bg-blue-600 text-white" },
];

export default function ShopPage() {
    const [activeFilter, setActiveFilter] = useState("all");
    const [cartOpen, setCartOpen] = useState(false);
    const [cart, setCart] = useState<{ product: any; quantity: number }[]>([]);

    const filteredProducts = activeFilter === "all"
        ? PRODUCTS
        : PRODUCTS.filter((p) => p.team === activeFilter);

    const addToCart = (product: any) => {
        setCart((prev) => {
            const existing = prev.find((item) => item.product.id === product.id);
            if (existing) {
                return prev.map((item) =>
                    item.product.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }
            return [...prev, { product, quantity: 1 }];
        });
        setCartOpen(true);
    };

    const removeFromCart = (productId: string) => {
        setCart((prev) => prev.filter((item) => item.product.id !== productId));
    };

    const updateQuantity = (productId: string, delta: number) => {
        setCart((prev) =>
            prev.map((item) => {
                if (item.product.id === productId) {
                    const newQty = Math.max(1, item.quantity + delta);
                    return { ...item, quantity: newQty };
                }
                return item;
            })
        );
    };

    const cartTotal = cart.reduce((total, item) => total + (item.product.price * item.quantity), 0);

    return (
        <main className="min-h-screen bg-black pt-20 flex">
            {/* Main Shop Content */}
            <div className={clsx("flex-1 transition-all duration-300", cartOpen ? "mr-96" : "mr-0")}>
                <div className="max-w-7xl mx-auto px-6 py-12">

                    <div className="flex justify-between items-center mb-12">
                        <h1 className="text-4xl font-bold uppercase italic">Unified Store</h1>
                        <button
                            onClick={() => setCartOpen(!cartOpen)}
                            className="relative bg-zinc-800 p-3 rounded-full hover:bg-zinc-700 transition"
                        >
                            <ShoppingCart size={24} />
                            {cart.length > 0 && (
                                <span className="absolute -top-1 -right-1 bg-red-600 text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
                                    {cart.reduce((a, b) => a + b.quantity, 0)}
                                </span>
                            )}
                        </button>
                    </div>

                    {/* Context Switcher */}
                    <div className="flex flex-wrap gap-4 mb-12 border-b border-zinc-800 pb-8">
                        {TEAMS.map((team) => (
                            <button
                                key={team.id}
                                onClick={() => setActiveFilter(team.id)}
                                className={clsx(
                                    "px-6 py-2 rounded-full text-sm font-bold uppercase tracking-widest transition-all transform hover:scale-105",
                                    activeFilter === team.id ? team.color : "bg-zinc-900 text-zinc-500 hover:bg-zinc-800"
                                )}
                            >
                                {team.label}
                            </button>
                        ))}
                    </div>

                    {/* Product Grid */}
                    <motion.div
                        layout
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
                    >
                        <AnimatePresence>
                            {filteredProducts.map((product) => (
                                <motion.div
                                    layout
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    key={product.id}
                                    className="bg-zinc-900 rounded-xl overflow-hidden border border-zinc-800 group hover:border-zinc-600 transition-colors"
                                >
                                    <div className="aspect-square bg-zinc-800 relative p-8 flex items-center justify-center">
                                        {/* Placeholder for Product Image */}
                                        <div className="text-zinc-600 font-mono text-xs uppercase text-center">
                                            Image: <br />{product.image}
                                        </div>
                                    </div>

                                    <div className="p-6">
                                        <p className="text-xs text-zinc-500 uppercase font-bold mb-1">{product.team}</p>
                                        <h3 className="font-bold text-white mb-2">{product.name}</h3>
                                        <div className="flex items-center justify-between mt-4">
                                            <span className="text-xl font-bold text-emerald-400">${product.price}</span>
                                            <button
                                                onClick={() => addToCart(product)}
                                                className="bg-white text-black p-2 rounded-full hover:bg-zinc-200 transition"
                                            >
                                                <Plus size={16} />
                                            </button>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </motion.div>
                </div>
            </div>

            {/* Persistent Cart Sidebar */}
            <div
                className={clsx(
                    "fixed right-0 top-20 bottom-0 w-96 bg-zinc-900 border-l border-zinc-800 transform transition-transform duration-300 z-40 flex flex-col",
                    cartOpen ? "translate-x-0" : "translate-x-full"
                )}
            >
                <div className="p-6 border-b border-zinc-800 flex items-center justify-between bg-zinc-900">
                    <h2 className="text-xl font-bold uppercase flex items-center gap-2">
                        <ShoppingCart size={20} /> Your Cart
                    </h2>
                    <button onClick={() => setCartOpen(false)} className="text-zinc-500 hover:text-white">
                        <X size={20} />
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                    {cart.length === 0 ? (
                        <div className="text-center text-zinc-500 py-12">
                            <p>Your cart is empty.</p>
                            <p className="text-sm">Go add some team swag!</p>
                        </div>
                    ) : (
                        cart.map(({ product, quantity }) => (
                            <div key={product.id} className="flex gap-4">
                                <div className="w-16 h-16 bg-zinc-800 rounded flex items-center justify-center text-xs text-zinc-600">
                                    IMG
                                </div>
                                <div className="flex-1">
                                    <h4 className="font-bold text-sm line-clamp-1">{product.name}</h4>
                                    <p className="text-xs text-zinc-500 mb-2 capitalize">{product.team}</p>
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm font-bold text-emerald-400">${(product.price * quantity).toFixed(2)}</span>
                                        <div className="flex items-center gap-2 bg-black rounded px-2 py-1">
                                            <button onClick={() => updateQuantity(product.id, -1)} className="text-zinc-400 hover:text-white"><Minus size={12} /></button>
                                            <span className="text-xs w-4 text-center">{quantity}</span>
                                            <button onClick={() => updateQuantity(product.id, 1)} className="text-zinc-400 hover:text-white"><Plus size={12} /></button>
                                        </div>
                                    </div>
                                </div>
                                <button onClick={() => removeFromCart(product.id)} className="text-zinc-600 hover:text-red-500 self-start">
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        ))
                    )}
                </div>

                <div className="p-6 border-t border-zinc-800 bg-zinc-900">
                    <div className="flex justify-between items-center mb-4">
                        <span className="text-zinc-400">Total</span>
                        <span className="text-2xl font-bold text-white">${cartTotal.toFixed(2)}</span>
                    </div>
                    <button className="w-full bg-blue-600 text-white py-3 font-bold uppercase tracking-widest rounded hover:bg-blue-500 transition">
                        Checkout
                    </button>
                </div>
            </div>
        </main>
    );
}
