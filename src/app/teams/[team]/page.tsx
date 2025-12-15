import fs from "fs/promises";
import path from "path";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Users, Smartphone, Monitor } from "lucide-react";
import clsx from "clsx";

// Theme Configuration
const TEAM_THEMES: Record<string, { color: string; gradient: string; accent: string }> = {
    pixies: {
        color: "text-pink-500",
        gradient: "from-pink-600 to-rose-900",
        accent: "border-pink-500",
    },
    syndicates: {
        color: "text-green-500",
        gradient: "from-green-500 to-emerald-900",
        accent: "border-green-500",
    },
    tag: {
        color: "text-yellow-400",
        gradient: "from-yellow-400 to-amber-700",
        accent: "border-yellow-400",
    },
    noobz: {
        color: "text-orange-500",
        gradient: "from-blue-600 to-orange-500",
        accent: "border-orange-500",
    },
};

const DATA_FILE = path.join(process.cwd(), "data", "players.json");

async function getPlayers(teamSlug: string) {
    try {
        const data = await fs.readFile(DATA_FILE, "utf-8");
        const allPlayers = JSON.parse(data);
        // Case-insensitive match for team name
        return allPlayers.filter((p: any) => p.team.toLowerCase() === teamSlug.toLowerCase());
    } catch (error) {
        return [];
    }
}

export default async function TeamPage({ params }: { params: Promise<{ team: string }> }) {
    const { team } = await params;
    const theme = TEAM_THEMES[team.toLowerCase()];

    if (!theme) {
        notFound();
    }

    const players = await getPlayers(team);

    // Mobile Division Games
    const MOBILE_GAMES = ["Freefire", "MLBB", "CoDM", "PUBG:M"];

    const mobileRoster = players.filter((p: any) => MOBILE_GAMES.includes(p.game));
    const pcRoster = players.filter((p: any) => !MOBILE_GAMES.includes(p.game));

    return (
        <main className="min-h-screen bg-black pt-20">
            {/* Hero Banner */}
            <section className={clsx("relative h-[40vh] flex items-center justify-center overflow-hidden")}>
                <div className={clsx("absolute inset-0 bg-gradient-to-b opacity-40", theme.gradient)} />
                <div className="relative z-10 text-center">
                    <h1 className="text-6xl md:text-9xl font-bold uppercase italic tracking-tighter opacity-90">
                        {team}
                    </h1>
                    <div className={clsx("h-1 w-24 mx-auto mt-4", theme.accent.replace("border", "bg"))} />
                </div>
            </section>

            {/* Roster Container */}
            <div className="max-w-7xl mx-auto px-6 py-24 space-y-24">

                {/* Section A: Mobile Division */}
                <section>
                    <div className="flex items-center gap-4 mb-12">
                        <Smartphone size={32} className={theme.color} />
                        <h2 className="text-3xl font-bold uppercase tracking-widest text-white">Mobile Division</h2>
                    </div>

                    {mobileRoster.length === 0 ? (
                        <p className="text-zinc-500 italic">No players active in this division.</p>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {mobileRoster.map((player: any) => (
                                <PlayerCard key={player.id} player={player} theme={theme} />
                            ))}
                        </div>
                    )}
                </section>

                {/* Section B: PC/Console Division */}
                <section>
                    <div className="flex items-center gap-4 mb-12">
                        <Monitor size={32} className={theme.color} />
                        <h2 className="text-3xl font-bold uppercase tracking-widest text-white">PC / Console Division</h2>
                    </div>

                    {pcRoster.length === 0 ? (
                        <p className="text-zinc-500 italic">No players active in this division.</p>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {pcRoster.map((player: any) => (
                                <PlayerCard key={player.id} player={player} theme={theme} />
                            ))}
                        </div>
                    )}
                </section>

            </div>
        </main>
    );
}

function PlayerCard({ player, theme }: { player: any, theme: any }) {
    return (
        <div className={clsx("group relative bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden hover:border-zinc-600 transition-colors", theme.accent)}>
            {/* Image Placeholder */}
            <div className="aspect-[3/4] bg-zinc-800 relative overflow-hidden">
                {player.image ? (
                    <Image
                        src={player.image}
                        alt={player.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                ) : (
                    <div className="absolute inset-0 flex items-center justify-center text-zinc-700">
                        <Users size={48} />
                    </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />

                <div className="absolute bottom-0 left-0 p-4 w-full">
                    <p className={clsx("text-xs font-bold uppercase tracking-widest mb-1", theme.color)}>
                        {player.game}
                    </p>
                    <h3 className="text-2xl font-bold uppercase italic text-white mb-1">
                        {player.name}
                    </h3>
                    <p className="text-sm text-zinc-400">
                        {player.role}
                    </p>
                </div>
            </div>
        </div>
    )
}
