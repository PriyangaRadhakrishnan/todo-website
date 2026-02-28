"use server";

import prisma from "@/lib/prisma";
import bcrypt from "bcrypt";
import { createSession } from "@/lib/session";

export async function registerUser(formData: FormData) {
    const username = formData.get("username") as string;
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    if (!username || !email || !password) {
        return { error: "All fields are required." };
    }

    try {
        const existingUser = await prisma.user.findFirst({
            where: {
                OR: [{ email }, { username }],
            },
        });

        if (existingUser) {
            return { error: "Node already exists with this email or username." };
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await prisma.user.create({
            data: {
                username,
                email,
                password: hashedPassword,
            },
        });

        await createSession(user.id, user.email);
        return { success: true };
    } catch (error) {
        console.error("Registration error:", error);
        return { error: "Failed to initialize node. System error." };
    }
}

export async function loginUser(formData: FormData) {
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    if (!email || !password) {
        return { error: "Credentials required." };
    }

    try {
        const user = await prisma.user.findUnique({
            where: { email },
        });

        if (!user) {
            return { error: "Invalid credentials." };
        }

        const passwordMatch = await bcrypt.compare(password, user.password);
        if (!passwordMatch) {
            return { error: "Access denied. Invalid credentials." };
        }

        await createSession(user.id, user.email);
        return { success: true };
    } catch (error) {
        console.error("Login error:", error);
        return { error: "System failure. Try again." };
    }
}
