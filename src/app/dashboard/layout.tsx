import { getSession, logout } from "@/lib/session"
import { redirect } from "next/navigation"
import NeonButton from "@/components/ui/NeonButton"

export default async function DashboardLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const session = await getSession()
    if (!session) {
        redirect("/login")
    }

    return (
        <div className="min-h-screen w-full flex flex-col items-center">
            {/* Top Navigation Bar */}
            <header className="w-full max-w-6xl mx-auto flex justify-between items-center p-6 border-b border-zinc-800/50 glass-panel rounded-none mb-8">
                <div className="flex items-center gap-4">
                    <div className="w-3 h-3 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_10px_#00f3ff]" />
                    <h1 className="text-2xl font-bold tracking-widest text-white neon-text-blue uppercase">
                        SYS.NODE_{session.username || session.email.split("@")[0]}
                    </h1>
                </div>
                <form action={logout}>
                    <NeonButton type="submit" color="red" className="text-sm py-2 px-4">
                        Terminate Session
                    </NeonButton>
                </form>
            </header>

            {/* Main Dashboard Content */}
            <main className="w-full max-w-6xl mx-auto flex-1 px-4 sm:px-6">
                {children}
            </main>
        </div>
    )
}
