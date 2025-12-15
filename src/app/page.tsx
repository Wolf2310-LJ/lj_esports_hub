"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const TEAMS = [
  {
    name: "Pixies",
    color: "from-pink-600 to-rose-900",
    href: "/teams/pixies",
    desc: "Dominating the mobile arena with style and precision."
  },
  {
    name: "Syndicates",
    color: "from-green-500 to-emerald-900",
    href: "/teams/syndicates",
    desc: "A brotherhood of tactical mastery."
  },
  {
    name: "TAG",
    color: "from-yellow-400 to-amber-700",
    href: "/teams/tag",
    desc: "The African Goldens. Shining bright on the global stage."
  },
  {
    name: "Noobz",
    color: "from-blue-500 to-orange-500",
    href: "/teams/noobz",
    desc: "Underdogs? Think again. We play to win."
  },
];

export default function Home() {
  return (
    <main className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-900/20 via-black to-black z-0" />

        <div className="relative z-10 text-center max-w-4xl px-6">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-6xl md:text-8xl font-bold uppercase tracking-tighter italic mb-6"
          >
            LJ <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600">Esports</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-xl md:text-2xl text-zinc-400 mb-10 max-w-2xl mx-auto"
          >
            The central command for the next generation of competitive gaming.
            Home to champions across mobile and PC titles.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col md:flex-row gap-4 justify-center"
          >
            <Link
              href="/shop"
              className="px-8 py-4 bg-white text-black font-bold uppercase tracking-widest hover:bg-zinc-200 transition-colors"
            >
              Shop Merch
            </Link>
            <Link
              href="/contact"
              className="px-8 py-4 border border-zinc-700 text-white font-bold uppercase tracking-widest hover:border-white transition-colors"
            >
              Join Us
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Teams Grid */}
      <section className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-6">
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold uppercase tracking-tighter mb-12 border-l-4 border-blue-600 pl-4"
          >
            Our Teams
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEAMS.map((team, idx) => (
              <motion.div
                key={team.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <Link
                  href={team.href}
                  className="block group relative h-80 rounded-xl overflow-hidden border border-zinc-800"
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${team.color} opacity-20 group-hover:opacity-40 transition-opacity duration-500`} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />

                  <div className="absolute bottom-0 left-0 p-6 w-full">
                    <h3 className="text-3xl font-bold uppercase italic mb-2 group-hover:translate-x-2 transition-transform duration-300">
                      {team.name}
                    </h3>
                    <p className="text-sm text-zinc-400 line-clamp-2 mb-4">
                      {team.desc}
                    </p>
                    <div className="flex items-center gap-1 text-xs font-bold uppercase tracking-widest text-white/50 group-hover:text-white transition-colors">
                      View Roster <ArrowRight size={12} />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
