import { getSession } from "@/lib/session"
import prisma from "@/lib/prisma"
import TaskInputForm from "@/components/TaskInputForm"
import TaskList from "@/components/TaskList"
import { generateWeeklySummary } from "@/actions/summary"

export default async function DashboardPage() {
    const session = await getSession()
    if (!session) return null;

    // Auto-Archive Logic (Tasks completed > 3 days ago)
    const threeDaysAgo = new Date();
    threeDaysAgo.setDate(threeDaysAgo.getDate() - 3);

    await prisma.task.updateMany({
        where: {
            userId: session.userId,
            isCompleted: true,
            updatedAt: { lt: threeDaysAgo },
            isArchived: false
        },
        data: { isArchived: true }
    })

    // Fetch active tasks for the user
    const tasks = await prisma.task.findMany({
        where: {
            userId: session.userId,
            isArchived: false
        },
        orderBy: { createdAt: "desc" },
        include: { subTasks: true }
    })

    // Alerts for High Delay
    const criticalTasks = tasks.filter(t => t.delayCount >= 2 && !t.isCompleted);

    // Determine overdue tasks (assuming deadline feature from Schema is used eventually)
    // For now, if a task is older than 5 days and pending, we deem it "overdue" mathematically if no deadline exists
    const fiveDaysAgo = new Date();
    fiveDaysAgo.setDate(fiveDaysAgo.getDate() - 5);
    const overdueTasks = tasks.filter(t => !t.isCompleted && (t.deadline ? new Date(t.deadline) < new Date() : new Date(t.createdAt) < fiveDaysAgo));

    const aiSummary = await generateWeeklySummary();

    return (
        <div className="flex flex-col gap-8 w-full">
            <div className="flex justify-between items-end">
                <div>
                    <h2 className="text-3xl font-bold text-white mb-2">Active Objectives</h2>
                    <p className="text-zinc-400 font-mono text-sm uppercase tracking-wide">
                        {tasks.length} objectives loaded in neural cache.
                    </p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-10">
                <div className="lg:col-span-1 flex flex-col gap-6">
                    <TaskInputForm />

                    <div className="glass-panel p-6 mt-4">
                        <h3 className="text-xl font-bold neon-text-pink mb-4 uppercase text-sm tracking-widest">System_Alerts {"//>"}</h3>
                        <div className="flex flex-col gap-4">
                            {criticalTasks.length > 0 && (
                                <div>
                                    <p className="text-red-500 font-bold text-xs uppercase mb-1">Critical Delay Detected:</p>
                                    <ul className="list-none space-y-2 text-red-500 font-mono text-sm">
                                        {criticalTasks.map(ct => (
                                            <li key={ct.id} className="border-l-2 border-red-500 pl-2">{ct.title}</li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            {overdueTasks.length > 0 && (
                                <div>
                                    <p className="text-yellow-500 font-bold text-xs uppercase mb-1">Overdue Status (Reschedule Req):</p>
                                    <ul className="list-none space-y-2 text-yellow-500 font-mono text-sm">
                                        {overdueTasks.map(ot => (
                                            <li key={ot.id} className="border-l-2 border-yellow-500 pl-2">{ot.title}</li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            {criticalTasks.length === 0 && overdueTasks.length === 0 && (
                                <p className="text-zinc-500 font-mono text-sm">No critical warnings.</p>
                            )}
                        </div>
                    </div>

                    <div className="glass-panel p-6">
                        <h3 className="text-xl font-bold neon-text-blue mb-4 uppercase text-sm tracking-widest">Neural_Summary {"//>"}</h3>
                        <p className="text-zinc-300 font-mono text-sm leading-relaxed">
                            {aiSummary?.summary || "Summary generation failure."}
                        </p>
                    </div>
                </div>

                <div className="lg:col-span-2">
                    <TaskList initialTasks={tasks} />
                </div>
            </div>
        </div>
    )
}
