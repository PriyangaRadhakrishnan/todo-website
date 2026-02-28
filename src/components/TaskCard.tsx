"use client";

import { motion, AnimatePresence } from "framer-motion";
import { completeTask, deleteTask } from "@/actions/tasks";
import { processHomeworkBreakdown } from "@/actions/ai";
import { useState } from "react";
import NeonButton from "./ui/NeonButton";

interface TaskProps {
    task: {
        id: string;
        title: string;
        description: string | null;
        priority: string;
        delayCount: number;
        isCompleted: boolean;
        subTasks?: Array<{ id: string; title: string; isCompleted: boolean }>;
    };
}

export default function TaskCard({ task }: TaskProps) {
    const [isDeleting, setIsDeleting] = useState(false);
    const [isProcessing, setIsProcessing] = useState(false);

    // Neon color switch based on priority and delay
    let neonClass = "neon-box-blue";
    if (task.priority === "high") neonClass = "neon-box-pink";
    if (task.delayCount >= 2) neonClass = "neon-box-red animate-pulse";

    const handleComplete = async () => {
        setIsDeleting(true);
        await completeTask(task.id);
    };

    const handleDelete = async () => {
        setIsDeleting(true);
        await deleteTask(task.id);
    };

    const handleFracture = async () => {
        setIsProcessing(true);
        await processHomeworkBreakdown(task.id);
        setIsProcessing(false);
    };

    return (
        <AnimatePresence>
            {!isDeleting && (
                <motion.div
                    layout
                    initial={{ opacity: 0, y: 20, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{
                        opacity: 0,
                        scale: 0.5,
                        rotateX: 90,
                        filter: "blur(10px)",
                        transition: { duration: 0.8, type: "spring" } // The "disintegration" effect
                    }}
                    whileHover={{ y: -5, scale: 1.02 }}
                    className={`glass-panel p-5 flex flex-col justify-between h-full relative overflow-hidden group ${neonClass}`}
                >
                    {/* Holographic scanning line effect */}
                    <div className="absolute top-0 left-0 w-full h-1 bg-white/20 blur opacity-0 group-hover:opacity-100 group-hover:animate-scan z-10" />

                    <div className="flex justify-between items-start mb-4 relative z-20">
                        <div>
                            <h4 className="text-xl font-bold text-white tracking-wide">{task.title}</h4>
                            <span className={`text-[10px] font-mono uppercase px-2 py-1 rounded bg-black/50 border border-white/10 mt-2 inline-block
                ${task.priority === 'high' ? 'text-pink-400' : 'text-cyan-400'}`}>
                                PRIORITY::{task.priority}
                            </span>
                        </div>
                    </div>

                    {task.description && (
                        <p className="text-sm text-zinc-400 mb-4 font-mono relative z-20">{task.description}</p>
                    )}

                    {task.subTasks && task.subTasks.length > 0 && (
                        <div className="mb-4 relative z-20">
                            <p className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-2">Sub-Routines:</p>
                            <ul className="space-y-1">
                                {task.subTasks.map(st => (
                                    <li key={st.id} className="text-sm font-mono text-zinc-300 flex items-center gap-2">
                                        <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full inline-block"></span>
                                        {st.title}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    <div className="flex flex-wrap gap-2 mt-auto relative z-20 pt-4 border-t border-zinc-800/50">
                        <NeonButton
                            color="green"
                            className="flex-1 text-xs py-2"
                            onClick={handleComplete}
                        >
                            Resolve
                        </NeonButton>
                        {(!task.subTasks || task.subTasks.length === 0) && (
                            <NeonButton
                                color="blue"
                                className="flex-1 text-xs py-2"
                                onClick={handleFracture}
                            >
                                {isProcessing ? "Computing..." : "Fracture"}
                            </NeonButton>
                        )}
                        <NeonButton
                            color="red"
                            className="text-xs py-2 px-3"
                            onClick={handleDelete}
                        >
                            Purge
                        </NeonButton>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
