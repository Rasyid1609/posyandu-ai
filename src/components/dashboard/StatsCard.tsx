import React from 'react'

type StatsCardProps = {
    title: string;
    value: string;
    change: string;
    icon: string;
};
export default function StatsCard({
    title,
    value,
    change,
    icon,
}: StatsCardProps) {

    return (
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 hover:border-emerald-400/40 transition-all duration-300">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-blue-500/5" />
            <div className="relative flex items-start justify-between">
                <div>
                    <p className="text-zinc-400 text-sm">{title}</p>
                    <h3 className="text-4xl font-bold mt-3 tracking-tight">{value}</h3>
                    <p className="text-emerald-400 text-sm mt-3">{change}</p>
                </div>
                <div className="w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-xl flex items-center justify-center shrink-0">
                    <span className="text-2xl">{icon}</span>
                </div>
            </div>
        </div>
    );
}
