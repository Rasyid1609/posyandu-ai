import React from 'react'

export default function Sidebar() {
    return (
        <aside className="w-72 border-r border-white/10 bg-black/20 backdrop-blur-xl p-6 hidden lg:flex flex-col">
            <div>
                <h1 className='text-2xl font-bold tracking-tight'>Posyandu<span className='text-amerald-400'>Jeruk</span></h1>
                <p className='text-sm text-zinc-400 mt-1'>AI Healthcare Dashboard</p>
            </div>
            <nav className="mt-12 space-y-3">
                {[
                    "Dashboard",
                    "Balita",
                    "Lansia",
                    "Ibu Hamil",
                    "Reports",
                    "AI Insight",
                ].map((item) => (
                    <button
                        key={item}
                        className={`w-full text-left px-4 py-3 rounded-2xl transition-all duration-300 ${item === "Dashboard"
                                ? "bg-emerald-500 text-black font-semibold"
                                : "hover:bg-white/5 text-zinc-300"
                            }`}>
                        {item}
                    </button>
                ))}
            </nav>
        </aside>
    )
}
