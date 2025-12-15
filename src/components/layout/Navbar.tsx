"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown } from "lucide-react";
import clsx from "clsx";
import { motion, AnimatePresence } from "framer-motion";

const NAV_ITEMS = [
    { label: "Home", href: "/" },
    {
        label: "Teams",
        href: "/teams",
        children: [
            { label: "Pixies", href: "/teams/pixies" },
            { label: "Syndicates", href: "/teams/syndicates" },
            { label: "TAG", href: "/teams/tag" },
            { label: "Noobz", href: "/teams/noobz" },
        ]
    },
    { label: "Creators", href: "/creators" },
    { label: "Shop", href: "/shop" },
    { label: "Partners", href: "/partners" },
    { label: "Contact", href: "/contact" },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
            <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="text-2xl font-bold tracking-tighter uppercase italic">
                    LJ <span className="text-blue-500">Esports</span>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-8">
                    {NAV_ITEMS.map((item) => (
                        <div
                            key={item.label}
                            className="relative group"
                            onMouseEnter={() => item.children && setActiveDropdown(item.label)}
                            onMouseLeave={() => setActiveDropdown(null)}
                        >
                            <Link
                                href={item.href}
                                className="text-sm font-bold uppercase tracking-widest hover:text-blue-500 transition-colors flex items-center gap-1"
                            >
                                {item.label}
                                {item.children && <ChevronDown size={14} />}
                            </Link>

                            {/* Dropdown */}
                            {item.children && (
                                <AnimatePresence>
                                    {activeDropdown === item.label && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: 10 }}
                                            className="absolute top-full left-0 mt-4 px-4 py-4 w-48 bg-zinc-900 border border-zinc-800 rounded-lg shadow-xl"
                                        >
                                            <div className="flex flex-col gap-2">
                                                {item.children.map((child) => (
                                                    <Link
                                                        key={child.label}
                                                        href={child.href}
                                                        className="text-zinc-400 hover:text-white text-sm font-medium transition-colors"
                                                    >
                                                        {child.label}
                                                    </Link>
                                                ))}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            )}
                        </div>
                    ))}
                </div>

                {/* Mobile Toggle */}
                <button
                    className="md:hidden text-white"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: "auto" }}
                        exit={{ height: 0 }}
                        className="md:hidden bg-zinc-900 overflow-hidden"
                    >
                        <div className="p-6 flex flex-col gap-6">
                            {NAV_ITEMS.map((item) => (
                                <div key={item.label}>
                                    <Link
                                        href={item.href}
                                        className="text-lg font-bold uppercase tracking-widest block mb-2"
                                        onClick={() => !item.children && setIsOpen(false)}
                                    >
                                        {item.label}
                                    </Link>
                                    {item.children && (
                                        <div className="pl-4 flex flex-col gap-2 border-l border-zinc-700">
                                            {item.children.map(child => (
                                                <Link
                                                    key={child.label}
                                                    href={child.href}
                                                    className="text-zinc-400"
                                                    onClick={() => setIsOpen(false)}
                                                >
                                                    {child.label}
                                                </Link>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
