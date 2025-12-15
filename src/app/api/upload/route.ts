import { NextResponse } from "next/server";
import { writeFile } from "fs/promises";
import path from "path";
import fs from "fs";

export async function POST(req: Request) {
    const data = await req.formData();
    const file: File | null = data.get("file") as unknown as File;
    const customName = data.get("customName") as string;
    const directory = (data.get("directory") as string) || "uploads"; // Default to 'uploads'

    if (!file) {
        return NextResponse.json({ success: false, message: "No file uploaded" }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Determine filename: Use custom name if provided, else original name
    let filename = file.name;
    if (customName) {
        // Ensure extension is preserved or added
        const ext = path.extname(file.name); // e.g., .png
        if (customName.endsWith(ext)) {
            filename = customName;
        } else {
            filename = customName + ext;
        }
    }

    // Sanitize directory path to prevent traversal
    const safeDir = directory === "teams" ? "assets/teams" : "uploads";

    const uploadDir = path.join(process.cwd(), "public", safeDir);

    // Ensure directory exists
    if (!fs.existsSync(uploadDir)) {
        await fs.promises.mkdir(uploadDir, { recursive: true });
    }

    const filepath = path.join(uploadDir, filename);
    await writeFile(filepath, buffer);

    // Return the public URL
    const publicPath = `/${safeDir}/${filename}`;
    return NextResponse.json({ success: true, path: publicPath });
}
