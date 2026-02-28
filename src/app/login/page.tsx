"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import NeonButton from "@/components/ui/NeonButton";
import { loginUser } from "@/actions/auth";

export default function LoginPage() {
    const router = useRouter();
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        const formData = new FormData(e.currentTarget);
        const result = await loginUser(formData);

        if (result?.error) {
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
                <h2 className="text-3xl font-bold mb-6 neon-text-blue tracking-wider uppercase">Login_Sequence</h2>

                {error && <p className="text-red-500 mb-4">{error}</p>}

                <form onSubmit={handleLogin} className="w-full flex flex-col gap-5">
                    <div className="flex flex-col gap-1 text-left">
                        <label className="text-sm text-zinc-400 font-mono uppercase tracking-widest">User_Email {"//>"}</label>
                        <input
                            type="email"
                            name="email"
                            required
                            className="bg-black/50 border border-zinc-700/50 rounded p-3 text-white focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-colors font-mono"
                        />
                    </div>
                    <div className="flex flex-col gap-1 text-left">
                        <label className="text-sm text-zinc-400 font-mono uppercase tracking-widest">Password {"//>"}</label>
                        <input
                            type="password"
                            name="password"
                            required
                            className="bg-black/50 border border-zinc-700/50 rounded p-3 text-white focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-colors font-mono"
                        />
                    </div>

                    <NeonButton type="submit" color="blue" className="w-full mt-4 py-3">
                        {loading ? "Authenticating..." : "Access System"}
                    </NeonButton>
                </form>

                <p className="mt-6 text-zinc-500 font-mono text-sm">
                    No active node? <Link href="/register" className="text-cyan-400 hover:text-cyan-300 underline">Initialize new node</Link>
                </p>
            </motion.div>
        </div>
    );
}
