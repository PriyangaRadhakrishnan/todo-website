"use server";

import prisma from "@/lib/prisma";
import { getSession } from "@/lib/session";
import { revalidatePath } from "next/cache";

export async function createTask(formData: FormData) {
    const session = await getSession();
    if (!session) return { error: "Unauthorized access." };

    const title = formData.get("title") as string;
    const description = formData.get("description") as string;
    const priority = formData.get("priority") as string || "medium";

    if (!title) return { error: "Title is required for directive." };

    try {
        await prisma.task.create({
            data: {
                title,
                description,
                priority,
                userId: session.userId,
            }
        });

        revalidatePath("/dashboard");
        return { success: true };
    } catch (error) {
        console.error("Task creation error:", error);
        return { error: "Failed to allocate objective in matrix." };
    }
}

export async function completeTask(taskId: string) {
    const session = await getSession();
    if (!session) return { error: "Unauthorized access." };

    try {
        await prisma.task.update({
            where: { id: taskId, userId: session.userId },
            data: { isCompleted: true }
        });

        revalidatePath("/dashboard");
        return { success: true };
    } catch (error) {
        console.error("Task completion error:", error);
        return { error: "Failed to mark objective as resolved." };
    }
}

export async function deleteTask(taskId: string) {
    const session = await getSession();
    if (!session) return { error: "Unauthorized access." };

    try {
        await prisma.task.delete({
            where: { id: taskId, userId: session.userId }
        });

        revalidatePath("/dashboard");
        return { success: true };
    } catch (error) {
        console.error("Task deletion error:", error);
        return { error: "Failed to purge objective from memory." };
    }
}
