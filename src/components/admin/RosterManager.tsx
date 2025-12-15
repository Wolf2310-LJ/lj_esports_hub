"use client";

import { useState } from "react";
import { UserPlus, Save } from "lucide-react";
import clsx from "clsx";

const TEAMS = ["Pixies", "Syndicates", "TAG", "Noobz"];
const GAMES = ["Freefire", "MLBB", "CoDM", "PUBG:M", "Delta Force", "Fighting Games", "Sports"];
const DIVISIONS = ["Mobile", "PC/Console"];

export default function RosterManager() {
    const [formData, setFormData] = useState({
        name: "",
        role: "",
        game: GAMES[0],
        team: TEAMS[0],
        image: "", // Path string
    });
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const res = await fetch("/api/players", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            if (res.ok) {
                alert("Player added successfully!");
                setFormData({ ...formData, name: "", role: "", image: "" });
            } else {
                alert("Failed to add player.");
            }
        } catch (error) {
            alert("Error submitting form.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-lg space-y-6">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <UserPlus size={20} /> Add New Player
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-xs uppercase text-zinc-500 mb-1">IGN / Name</label>
                        <input
                            required
                            className="w-full bg-black border border-zinc-800 rounded p-2 text-white"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        />
                    </div>
                    <div>
                        <label className="block text-xs uppercase text-zinc-500 mb-1">Role (e.g. Captain, Fragger)</label>
                        <input
                            required
                            className="w-full bg-black border border-zinc-800 rounded p-2 text-white"
                            value={formData.role}
                            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-xs uppercase text-zinc-500 mb-1">Team</label>
                        <select
                            className="w-full bg-black border border-zinc-800 rounded p-2 text-white"
                            value={formData.team}
                            onChange={(e) => setFormData({ ...formData, team: e.target.value })}
                        >
                            {TEAMS.map((t) => (
                                <option key={t} value={t}>{t}</option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label className="block text-xs uppercase text-zinc-500 mb-1">Game Title</label>
                        <select
                            className="w-full bg-black border border-zinc-800 rounded p-2 text-white"
                            value={formData.game}
                            onChange={(e) => setFormData({ ...formData, game: e.target.value })}
                        >
                            {GAMES.map((g) => (
                                <option key={g} value={g}>{g}</option>
                            ))}
                        </select>
                    </div>
                </div>

                <div>
                    <label className="block text-xs uppercase text-zinc-500 mb-1">Image Path (from Asset Manager)</label>
                    <input
                        placeholder="/uploads/player.png"
                        className="w-full bg-black border border-zinc-800 rounded p-2 text-white font-mono text-sm"
                        value={formData.image}
                        onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                    />
                    <p className="text-[10px] text-zinc-500 mt-1">
                        Tip: Upload image in Asset Manager first, then copy path here.
                    </p>
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className={clsx(
                        "w-full py-3 rounded font-bold uppercase tracking-widest text-sm transition-all flex items-center justify-center gap-2",
                        loading
                            ? "bg-zinc-800 text-zinc-500"
                            : "bg-blue-600 text-white hover:bg-blue-500"
                    )}
                >
                    <Save size={18} /> {loading ? "Saving..." : "Save Player to Roster"}
                </button>
            </form>
        </div>
    );
}
