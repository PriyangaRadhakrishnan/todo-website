"use client";

import { useState } from "react";
import NeonButton from "./ui/NeonButton";
import { createTask } from "@/actions/tasks";
import { useRouter } from "next/navigation";

export default function TaskInputForm() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        const formData = new FormData(e.currentTarget);
        const result = await createTask(formData);

        if (result?.error) {
            setError(result.error);
        } else {
            (e.target as HTMLFormElement).reset();
            router.refresh(); // Refresh the page to load new task via Server Component
        }

        setLoading(false);
    };

    return (
        <div className="glass-panel p-6 flex flex-col gap-4">
            <h3 className="text-xl font-bold neon-text-blue uppercase tracking-widest text-sm mb-2">New_Objective {"//>"}</h3>

            {error && <p className="text-red-500 text-sm">{error}</p>}

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <input
                    type="text"
                    name="title"
                    placeholder="Enter directive title..."
                    required
                    className="bg-black/50 border border-zinc-700/50 rounded p-3 text-white focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-colors font-mono"
                />

                <textarea
                    name="description"
                    placeholder="Optional: Enter detailed parameters..."
                    className="bg-black/50 border border-zinc-700/50 rounded p-3 text-white focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-colors font-mono resize-none h-24"
                />

                <div className="flex justify-between items-center mt-2 gap-4">
                    <select
                        name="priority"
                        className="bg-black/80 border border-zinc-700/50 text-white p-2 rounded focus:outline-none focus:border-cyan-400 font-mono text-sm uppercase flex-1"
                    >
                        <option value="low">Priority: Low</option>
                        <option value="medium">Priority: Med</option>
                        <option value="high">Priority: High</option>
                    </select>

                    <NeonButton type="submit" color="blue" className="flex-1 py-2 text-sm">
                        {loading ? "Transmitting..." : "Append Node"}
                    </NeonButton>
                </div>
            </form>
        </div>
    );
}
