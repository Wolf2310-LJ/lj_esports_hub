import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

const DATA_FILE = path.join(process.cwd(), "data", "players.json");

export async function GET() {
    try {
        const data = await fs.readFile(DATA_FILE, "utf-8");
        return NextResponse.json(JSON.parse(data));
    } catch (error) {
        // If file doesn't exist, return empty array
        return NextResponse.json([]);
    }
}

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { name, role, game, team, image } = body;

        let players = [];
        try {
            const data = await fs.readFile(DATA_FILE, "utf-8");
            players = JSON.parse(data);
        } catch (e) {
            // File missing, start empty
        }

        const newPlayer = {
            id: Date.now().toString(),
            name,
            role,
            game,
            team,
            image,
        };

        players.push(newPlayer);
        await fs.writeFile(DATA_FILE, JSON.stringify(players, null, 2));

        return NextResponse.json(newPlayer, { status: 201 });
    } catch (error) {
        return NextResponse.json(
            { error: "Failed to save player" },
            { status: 500 }
        );
    }
}
