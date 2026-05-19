import React from 'react'

"use client";



"use client";

export default function BalitaHero() {
  return (
    <section className="rounded-[32px] border border-white/10 bg-gradient-to-br from-emerald-500/15 to-blue-500/10 p-8 overflow-hidden relative">
      <div className="absolute top-0 right-0 w-72 h-72 bg-emerald-400/10 blur-3xl rounded-full" />

      <div className="relative flex flex-col xl:flex-row xl:items-center xl:justify-between gap-8">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2 text-sm text-emerald-300">
            👶 Balita Monitoring System
          </div>

          <h1 className="text-5xl font-bold tracking-tight mt-6 leading-tight max-w-2xl">
            Smart toddler health monitoring powered by AI.
          </h1>

          <p className="text-zinc-400 text-lg mt-5 max-w-2xl leading-relaxed">
            Pantau pertumbuhan balita, deteksi risiko stunting,
            dan analisis kesehatan realtime dengan AI.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 min-w-[320px]">
          <div className="rounded-3xl border border-white/10 bg-black/30 p-5">
            <p className="text-zinc-400 text-sm">
              Total Balita
            </p>

            <h3 className="text-4xl font-bold mt-3">
              1,284
            </h3>
          </div>

          <div className="rounded-3xl border border-white/10 bg-black/30 p-5">
            <p className="text-zinc-400 text-sm">
              Risiko Stunting
            </p>

            <h3 className="text-4xl font-bold mt-3 text-amber-300">
              12
            </h3>
          </div>

          <div className="rounded-3xl border border-white/10 bg-black/30 p-5">
            <p className="text-zinc-400 text-sm">
              Imunisasi Lengkap
            </p>

            <h3 className="text-4xl font-bold mt-3 text-emerald-400">
              92%
            </h3>
          </div>

          <div className="rounded-3xl border border-white/10 bg-black/30 p-5">
            <p className="text-zinc-400 text-sm">
              AI Accuracy
            </p>

            <h3 className="text-4xl font-bold mt-3 text-blue-400">
              98%
            </h3>
          </div>
        </div>
      </div>
    </section>
  );
}