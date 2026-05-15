import React from 'react'

export default function DashboardHeader() {
    return (
        <header className="border-b border-white/10 px-8 py-5 flex items-center justify-between bg-black/10 backdrop-blur-xl">
            <div>
                <h2 className='text-3xl font-bold tracking-tight'>Dashboard</h2>
                <p className="text-zinc-400 mt-1">
                    Smart healthcare monitoring powered by AI
                </p>
            </div>
            <div className="flex items-center gap-4">
                <div className="hidden md:flex items-center bg-white/5 border border-white/10 rounded-2xl px-4 py-2 w-72">
                    <input type="text" placeholder="Search..." className="bg-transparent outline-none text-sm w-full placeholder:text-zinc-500" />
                </div>
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-emerald-400 to-blue-500 flex items-center justify-center font-bold text-black">
                    FR
                </div>
            </div>
        </header>
    );
}
