import React from 'react'
import Sidebar from './Sidebar'
import DashboardHeader from './DashboardHeader'
import StatsSection from './StatsSection'
import AiInsightCard from './AiInsightCard'
import RecentActivity from './RecentActivity'

export default function DashboardLayout() {
    return (
        <div className="min-h-screen bg-[#09090B] text-white flex">
            <Sidebar />
            <main className="flex-1 overflow-hidden">
                <DashboardHeader />
                <div className="p-8 space-y-8 overflow-y-auto h-[calc(100vh-88px)]">
                    <StatsSection />

                    <section className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                        <div className="xl:col-span-2 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <h3 className="text-xl font-semibold">
                                        Community Health Trends
                                    </h3>
                                    <p className="text-zinc-400 text-sm mt-1">
                                        Monthly healthcare analytics overview.
                                    </p>
                                </div>

                                <button className="px-4 py-2 rounded-xl bg-emerald-500 text-black font-medium hover:opacity-90 transition">
                                    Generate Report
                                </button>
                            </div>

                            <div className="mt-10 h-[320px] rounded-3xl border border-dashed border-white/10 flex items-center justify-center bg-black/20">
                                <div className="text-center">
                                    <div className="text-5xl mb-4">📈</div>
                                    <p className="text-zinc-400">
                                        Recharts Analytics Area
                                    </p>
                                </div>
                            </div>
                        </div>

                        <AiInsightCard />
                    </section>

                    <RecentActivity />
                </div>
            </main>
        </div>
    )
}
