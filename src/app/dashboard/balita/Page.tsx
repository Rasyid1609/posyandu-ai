import DashboardHeader from '@/components/dashboard/DashboardHeader';
import Sidebar from '@/components/dashboard/Sidebar';
import React from 'react'
"use client";
const toddlers = [
  {
    name: "Aisyah Putri",
    age: "2 Tahun",
    weight: "11.2 kg",
    height: "84 cm",
    status: "Normal",
  },
  {
    name: "Rafa Pratama",
    age: "3 Tahun",
    weight: "10.1 kg",
    height: "82 cm",
    status: "Perlu Perhatian",
  },
  {
    name: "Nabila Safira",
    age: "1 Tahun",
    weight: "8.4 kg",
    height: "72 cm",
    status: "Normal",
  },
];
export default function Page() {
  return (
    <div className="min-h-screen bg-[#090908] text-white flex">
        <Sidebar/>
        <main className="flex-1 overflow-hidden">
            <DashboardHeader/>
            <div className="p-8 space-y-8 overflow-y-auto h-[calc(100vh-88px)]">
                <section className="rounded-[32px] border border-white bg-gradient-to-br from-emerald-500/15 to-blue-500/10 p-8 overflow-hidden relative">
                    <div className="absolute top-0 right-0 w-72 h-72 bg-emerald-400/10 blur-3xl rounded-full" />
                    <div>
                        <div className="relative flex flex-col xl:flex-row xl:items-center xl:justify-between gap-8">
                            Balita Monitoring System
                        </div>
                        <h1 className="text-5xl font-bold tracking-tight mt-6 leading-tight max-w-2xl">
                            Smart Toodler health monitoring powered by AI.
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
                </section>
                <section className="rounded-3xl border border-emerald-400/10 bg-gradient-to-r from-emerald-500/10 to-blue-500/10 p-6">
                    <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-emerald-400/20 border border-emerald-400/20 flex items-center justify-center text-2xl">
                        ✨
                    </div>

                    <div>
                        <h3 className="text-xl font-semibold">
                        AI Insight Recommendation
                        </h3>

                        <p className="text-zinc-300 mt-3 leading-relaxed max-w-4xl">
                        AI mendeteksi 3 balita mengalami penurunan berat badan
                        dalam 2 bulan terakhir. Disarankan melakukan monitoring
                        nutrisi intensif dan evaluasi pola makan keluarga.
                        </p>
                    </div>
                    </div>
                </section>
                <section className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl overflow-hidden">
            <div className="p-6 border-b border-white/10 flex items-center justify-between">
              <div>
                <h3 className="text-xl font-semibold">
                  Data Balita
                </h3>
                <p className="text-zinc-400 text-sm mt-1">
                  Healthcare monitoring database.
                </p>
              </div>

              <button className="rounded-2xl bg-emerald-500 px-5 py-3 text-black font-semibold hover:opacity-90 transition-all duration-300">
                + Tambah Balita
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-white/5 text-zinc-400 text-sm">
                  <tr>
                    <th className="text-left px-6 py-4 font-medium">
                      Nama
                    </th>
                    <th className="text-left px-6 py-4 font-medium">
                      Umur
                    </th>
                    <th className="text-left px-6 py-4 font-medium">
                      Berat
                    </th>
                    <th className="text-left px-6 py-4 font-medium">
                      Tinggi
                    </th>
                    <th className="text-left px-6 py-4 font-medium">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {toddlers.map((child, index) => (
                    <tr
                      key={index}
                      className="border-t border-white/5 hover:bg-white/[0.03] transition-all duration-300"
                    >
                      <td className="px-6 py-5 font-medium">
                        {child.name}
                      </td>

                      <td className="px-6 py-5 text-zinc-300">
                        {child.age}
                      </td>

                      <td className="px-6 py-5 text-zinc-300">
                        {child.weight}
                      </td>

                      <td className="px-6 py-5 text-zinc-300">
                        {child.height}
                      </td>

                      <td className="px-6 py-5">
                        <span
                          className={`inline-flex items-center rounded-full px-4 py-2 text-sm font-medium ${
                            child.status === "Normal"
                              ? "bg-emerald-400/10 text-emerald-300 border border-emerald-400/10"
                              : "bg-amber-400/10 text-amber-300 border border-amber-400/10"
                          }`}
                        >
                          {child.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
            </div>
        </main>
    </div>
  );
}
