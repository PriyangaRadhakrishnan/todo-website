"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import NeonButton from "@/components/ui/NeonButton";
import { registerUser } from "@/actions/auth";

export default function RegisterPage() {
    const router = useRouter();
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleRegister = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        const formData = new FormData(e.currentTarget);
        const result = await registerUser(formData);

        if (result.error) {
            setError(result.error);
            setLoading(false);
        } else {
            router.push("/dashboard");
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-[80vh] w-full">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="glass-panel p-8 md:p-12 max-w-md w-full mx-auto flex flex-col items-center"
            >
                <h2 className="text-3xl font-bold mb-6 neon-text-pink tracking-wider uppercase">Register_Node</h2>

                {error && <p className="text-red-500 mb-4">{error}</p>}

                <form onSubmit={handleRegister} className="w-full flex flex-col gap-5">
                    <div className="flex flex-col gap-1 text-left">
                        <label className="text-sm text-zinc-400 font-mono uppercase tracking-widest">Username {"//>"}</label>
                        <input
                            type="text"
                            name="username"
                            required
                            className="bg-black/50 border border-zinc-700/50 rounded p-3 text-white focus:outline-none focus:border-pink-400 focus:ring-1 focus:ring-pink-400 transition-colors font-mono"
                        />
                    </div>
                    <div className="flex flex-col gap-1 text-left">
                        <label className="text-sm text-zinc-400 font-mono uppercase tracking-widest">User_Email {"//>"}</label>
                        <input
                            type="email"
                            name="email"
                            required
                            className="bg-black/50 border border-zinc-700/50 rounded p-3 text-white focus:outline-none focus:border-pink-400 focus:ring-1 focus:ring-pink-400 transition-colors font-mono"
                        />
                    </div>
                    <div className="flex flex-col gap-1 text-left">
                        <label className="text-sm text-zinc-400 font-mono uppercase tracking-widest">Password {"//>"}</label>
                        <input
                            type="password"
                            name="password"
                            required
                            className="bg-black/50 border border-zinc-700/50 rounded p-3 text-white focus:outline-none focus:border-pink-400 focus:ring-1 focus:ring-pink-400 transition-colors font-mono"
                        />
                    </div>

                    <NeonButton type="submit" color="pink" className="w-full mt-4 py-3">
                        {loading ? "Allocating..." : "Create Node"}
                    </NeonButton>
                </form>

                <p className="mt-6 text-zinc-500 font-mono text-sm">
                    Node already active? <Link href="/login" className="text-pink-400 hover:text-pink-300 underline">Return to Login</Link>
                </p>
            </motion.div>
        </div>
    );
}
