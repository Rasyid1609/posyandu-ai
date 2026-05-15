import React from 'react'
import StatsCard from './StatsCard';

export default function StatsSection() {
    const stats = [
        {
            title: "Total Balita",
            value: "35",
            change: "+12% bulan ini",
            icon: "👶",
        },
        {
            title: "Total Lansia",
            value: "12",
            change: "+4% bulan ini",
            icon: "👴",
        },
        {
            title: "Ibu Hamil",
            value: "10",
            change: "+8% bulan ini",
            icon: "🤰",
        },
        {
            title: "Risiko Tinggi",
            value: "37",
            change: "Perlu perhatian",
            icon: "⚠️",
        },
    ];

    return (
        <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {stats.map((stat) => (
                <StatsCard key={stat.title} {...stat} />
            ))}
        </section>
    );
}
