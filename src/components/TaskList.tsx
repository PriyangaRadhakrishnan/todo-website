"use client";

import { motion } from "framer-motion";
import TaskCard from "./TaskCard";

interface TaskListProps {
    initialTasks: any[];
}

export default function TaskList({ initialTasks }: TaskListProps) {
    if (!initialTasks || initialTasks.length === 0) {
        return (
            <div className="glass-panel p-10 flex flex-col items-center justify-center text-center border-dashed border-2 border-zinc-700/50">
                <h3 className="text-2xl font-bold neon-text-blue mb-2">DB_EMPTY</h3>
                <p className="text-zinc-500 font-mono">No active directives found in database stream.</p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {initialTasks.map((task) => (
                <TaskCard key={task.id} task={task} />
            ))}
        </div>
    );
}
