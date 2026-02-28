"use server";

import OpenAI from 'openai';
import prisma from "@/lib/prisma";
import { getSession } from "@/lib/session";

const OPENAI_KEY = process.env.OPENAI_API_KEY;
const isDummyKey = !OPENAI_KEY || OPENAI_KEY === "your-api-key-here" || OPENAI_KEY === "dummy-key-for-build";

const openai = new OpenAI({
    apiKey: isDummyKey ? "dummy-key" : OPENAI_KEY,
});

export async function generateWeeklySummary() {
    const session = await getSession();
    if (!session) return { error: "Unauthorized access." };

    if (isDummyKey) {
        return { summary: "System analysis restricted. Neural link offline: Missing OpenAI API access credentials in .env file." };
    }

    try {
        // Get stats from the last 7 days
        const weekAgo = new Date();
        weekAgo.setDate(weekAgo.getDate() - 7);

        const tasks = await prisma.task.findMany({
            where: {
                userId: session.userId,
                createdAt: { gte: weekAgo }
            },
            include: { subTasks: true }
        });

        const completedTasks = tasks.filter(t => t.isCompleted).length;
        const pendingTasks = tasks.filter(t => !t.isCompleted).length;

        const taskListString = tasks.map(t => `- [${t.isCompleted ? 'X' : ' '}] ${t.title}`).join('\n');

        const prompt = `You are an AI assistant in a cyberpunk/futuristic OS environment. Generate a catchy, highly stylized, thematic weekly summary (max 3 sentences) of the user's progress. 
    Metrics: ${completedTasks} resolved, ${pendingTasks} pending. 
    Here are their recent tasks:
    ${taskListString}
    Response should sound like an AI operating system analyzing the user's 'neural link' efficiency.`;

        // Only call OpenAI if there are actually tasks to summarize, otherwise return static string
        if (tasks.length === 0) {
            return { summary: "No data found for the current planetary cycle. Neural efficiency: N/A." };
        }

        const response = await openai.chat.completions.create({
            model: "gpt-3.5-turbo",
            messages: [{ role: "user", content: prompt }],
            temperature: 0.7,
        });

        return { summary: response.choices[0].message.content };
    } catch (error) {
        console.error("Summary error:", error);
        return { error: "Neural link failure. Could not generate progress report." };
    }
}
