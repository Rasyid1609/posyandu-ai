import React from 'react'

export default function RecentActivity() {
  return (
    <section className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-6">
        <div>
            <h3 className="text-xl font-semibold">
                Recent Activity
            </h3>
            <p className="text-zinc-400 text-sm mt-1">
                Latest updates from the community.
            </p>
        </div>
        <div className="mt-6 space-y-4">
            {[
          "Data balita baru ditambahkan oleh Kader Posyandu RW 05.",
          "AI berhasil mendeteksi 2 kasus risiko stunting.",
          "Laporan kesehatan bulanan berhasil dibuat.",
          "Monitoring hipertensi lansia diperbarui.",
        ].map((activity, index) => (
          <div
            key={index}
            className="flex items-center gap-4 rounded-2xl border border-white/10 bg-black/20 px-5 py-4"
          >
            <div className="w-3 h-3 rounded-full bg-emerald-400" />
            <p className="text-zinc-200 text-sm">{activity}</p>
          </div>
        ))}
        </div>
    </section>
  );
}
