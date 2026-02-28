"use server";

import OpenAI from 'openai';
import prisma from "@/lib/prisma";
import { getSession } from "@/lib/session";
import { revalidatePath } from "next/cache";

const OPENAI_KEY = process.env.OPENAI_API_KEY;
const isDummyKey = !OPENAI_KEY || OPENAI_KEY === "your-api-key-here" || OPENAI_KEY === "dummy-key-for-build";

const openai = new OpenAI({
    apiKey: isDummyKey ? "dummy-key" : OPENAI_KEY,
});

export async function processHomeworkBreakdown(taskId: string) {
    const session = await getSession();
    if (!session) return { error: "Unauthorized access." };

    if (isDummyKey) {
        return { error: "Neural link offline: Missing OpenAI API access credentials. Update your .env file." };
    }

    try {
        const task = await prisma.task.findUnique({
            where: { id: taskId, userId: session.userId },
            include: { subTasks: true }
        });

        if (!task) return { error: "Objective not found." };
        if (task.subTasks.length > 0) return { error: "Objective already fractured." };

        const prompt = `Break down the following homework task into 3 to 5 logical, ordered, and actionable sub-tasks. Return ONLY a JSON array of strings containing the sub-task titles, nothing else.
    Task Title: ${task.title}
    Task Description: ${task.description || 'None'}`;

        const response = await openai.chat.completions.create({
            model: "gpt-3.5-turbo",
            messages: [{ role: "user", content: prompt }],
            temperature: 0.2,
        });

        const content = response.choices[0].message.content;
        if (!content) throw new Error("No response from AI brain.");

        const subTaskTitles: string[] = JSON.parse(content);

        // Insert subtasks into DB
        await prisma.$transaction(
            subTaskTitles.map((title) =>
                prisma.subTask.create({
                    data: {
                        title,
                        taskId: task.id
                    }
                })
            )
        );

        revalidatePath("/dashboard");
        return { success: true };
    } catch (error) {
        console.error("AI processing error:", error);
        return { error: "Neural link failure. Could not process objective." };
    }
}
