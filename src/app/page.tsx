"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import NeonButton from "@/components/ui/NeonButton";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] w-full text-center">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="glass-panel p-10 md:p-16 max-w-2xl w-full mx-auto"
      >
        <motion.h1
          className="text-5xl md:text-7xl font-bold mb-4 neon-text-blue"
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5, repeat: Infinity, repeatType: "reverse", repeatDelay: 3 }}
        >
          SYS.TASK_MGR
        </motion.h1>
        <p className="text-zinc-400 text-lg md:text-xl mb-8 font-mono">
          Industrial-grade neural link established. Ready to synchronize your objectives.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mt-8">
          <Link href="/login">
            <NeonButton color="blue" className="w-48 text-lg py-3">
              Initialize Login
            </NeonButton>
          </Link>
          <Link href="/register">
            <NeonButton color="pink" className="w-48 text-lg py-3">
              Create Node
            </NeonButton>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
