"use client";

import { useState } from "react";
import { Upload, Copy, Check, FileImage } from "lucide-react";
import clsx from "clsx";

export default function AssetManager() {
    const [dragActive, setDragActive] = useState(false);
    const [file, setFile] = useState<File | null>(null);
    const [customName, setCustomName] = useState("");
    const [targetDir, setTargetDir] = useState("teams"); // 'teams' or 'uploads'
    const [uploading, setUploading] = useState(false);
    const [uploadedPath, setUploadedPath] = useState<string | null>(null);
    const [copySuccess, setCopySuccess] = useState(false);

    const handleDrag = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            setFile(e.dataTransfer.files[0]);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        e.preventDefault();
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
        }
    };

    const uploadFile = async () => {
        if (!file) return;

        setUploading(true);
        const formData = new FormData();
        formData.append("file", file);
        if (customName) formData.append("customName", customName);
        formData.append("directory", targetDir);

        try {
            const res = await fetch("/api/upload", {
                method: "POST",
                body: formData,
            });
            const data = await res.json();
            if (data.success) {
                setUploadedPath(data.path);
                setFile(null);
                setCustomName("");
            } else {
                alert("Upload failed: " + data.message);
            }
        } catch (error) {
            alert("Error uploading file");
        } finally {
            setUploading(false);
        }
    };

    const copyToClipboard = () => {
        if (uploadedPath) {
            navigator.clipboard.writeText(uploadedPath);
            setCopySuccess(true);
            setTimeout(() => setCopySuccess(false), 2000);
        }
    };

    return (
        <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-lg space-y-6">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <Upload size={20} /> Asset Manager
            </h3>

            <div
                className={clsx(
                    "border-2 border-dashed rounded-lg p-8 text-center transition-colors cursor-pointer",
                    dragActive
                        ? "border-emerald-500 bg-emerald-500/10"
                        : "border-zinc-700 hover:border-zinc-600 hover:bg-zinc-800/50"
                )}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
                onClick={() => document.getElementById("file-upload")?.click()}
            >
                <input
                    id="file-upload"
                    type="file"
                    className="hidden"
                    accept="image/png, image/jpeg, image/webp"
                    onChange={handleChange}
                />
                {file ? (
                    <div className="flex flex-col items-center text-emerald-400">
                        <FileImage size={40} className="mb-2" />
                        <p className="font-mono text-sm">{file.name}</p>
                    </div>
                ) : (
                    <div className="text-zinc-400">
                        <p className="mb-2">Drag & Drop or Click to Upload</p>
                        <p className="text-xs text-zinc-500">PNG, JPG up to 5MB</p>
                    </div>
                )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-xs uppercase text-zinc-500 mb-1">
                        Rename File (Optional)
                    </label>
                    <input
                        type="text"
                        placeholder="e.g. pixies_logo"
                        value={customName}
                        onChange={(e) => setCustomName(e.target.value)}
                        className="w-full bg-black border border-zinc-800 rounded p-2 text-white text-sm focus:border-emerald-500 outline-none"
                    />
                </div>
                <div>
                    <label className="block text-xs uppercase text-zinc-500 mb-1">
                        Target Folder
                    </label>
                    <select
                        value={targetDir}
                        onChange={(e) => setTargetDir(e.target.value)}
                        className="w-full bg-black border border-zinc-800 rounded p-2 text-white text-sm focus:border-emerald-500 outline-none"
                    >
                        <option value="teams">Team Assets (/public/assets/teams)</option>
                        <option value="uploads">Player Uploads (/public/uploads)</option>
                    </select>
                </div>
            </div>

            <button
                onClick={uploadFile}
                disabled={!file || uploading}
                className={clsx(
                    "w-full py-2 rounded font-bold uppercase tracking-widest text-sm transition-all",
                    !file || uploading
                        ? "bg-zinc-800 text-zinc-500 cursor-not-allowed"
                        : "bg-emerald-500 text-black hover:bg-emerald-400"
                )}
            >
                {uploading ? "Uploading..." : "Upload Asset"}
            </button>

            {uploadedPath && (
                <div className="bg-emerald-900/20 border border-emerald-500/30 p-4 rounded flex items-center justify-between">
                    <div className="truncate text-emerald-400 font-mono text-sm mr-4">
                        {uploadedPath}
                    </div>
                    <button
                        onClick={copyToClipboard}
                        className="text-emerald-500 hover:text-emerald-300 transition-colors"
                        title="Copy Path"
                    >
                        {copySuccess ? <Check size={20} /> : <Copy size={20} />}
                    </button>
                </div>
            )}
        </div>
    );
}
