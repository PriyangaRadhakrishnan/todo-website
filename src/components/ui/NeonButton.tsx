"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface NeonButtonProps {
    children: ReactNode;
    onClick?: () => void;
    type?: "button" | "submit" | "reset";
    color?: "blue" | "pink" | "green" | "red";
    className?: string;
}

export default function NeonButton({
    children,
    onClick,
    type = "button",
    color = "blue",
    className = "",
}: NeonButtonProps) {
    const colorMap = {
        blue: "var(--neon-blue)",
        pink: "var(--neon-pink)",
        green: "var(--neon-green)",
        red: "var(--neon-red)",
    };

    const selectedColor = colorMap[color];

    return (
        <motion.button
            type={type}
            onClick={onClick}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`relative px-6 py-2 font-bold uppercase tracking-wider text-white transition-all duration-300 rounded-md ${className}`}
            style={{
                boxShadow: `0 0 10px ${selectedColor}, inset 0 0 5px ${selectedColor}`,
                border: `1px solid ${selectedColor}`,
                textShadow: `0 0 5px ${selectedColor}`,
            }}
            onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = `0 0 20px ${selectedColor}, inset 0 0 10px ${selectedColor}`;
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = `0 0 10px ${selectedColor}, inset 0 0 5px ${selectedColor}`;
            }}
        >
            {children}
        </motion.button>
    );
}
