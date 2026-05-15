import React from 'react'

export default function AiInsightCard() {
    const insights = [
    "3 balita mengalami penurunan berat badan selama 2 bulan.",
    "Hipertensi lansia meningkat 12% minggu ini.",
    "Cakupan imunisasi naik 24% dibanding bulan lalu.",
  ];
  return (
    <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-emerald-500/10 to-blue-500/10 backdrop-blur-xl p-6">
        <div className="flex items-center justify-between">
            <div>
                <h3 className="text-xl font-semibold">
                    AI Insight
                </h3>
                <p className="text-zinc-400 text-sm mt-1">
                    Real-Time AI health analysis.
                </p>
            </div>
            <button className="px-4 py-2 rounded-xl bg-emerald-500 text-black font-medium hover:opacity-90 transition">
                Refresh
            </button>
        </div>
        <div className="mt-8 space-y-4">
            {insights.map((insight, index) => (
                <div key={index} className="p-4 rounded-2xl bg-black/10 border border-white/5">
                    <div className="flex items-start gap-3">
                        <div className="w-2 h-2 rounded-full bg-emerald-400 mt-2 shrink-0" />
                        <p className="text-sm leading-relaxed text-zinc-200">
                            {insight}
                        </p>
                    </div>
                </div>
            ))}
        </div>
    </div>
  )
}
