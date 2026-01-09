export default function Header() {
    return (
        <header id="header" className="w-full bg-white/90 backdrop-blur-xl border-b border-slate-200/80 sticky top-0 z-50 transition-all duration-300">
            <div className="max-w-[1600px] mx-auto px-8 py-5 flex items-center justify-between">
                <div className="flex flex-col gap-1">
                    <h1 className="text-xl font-bold text-slate-800 tracking-tight flex items-center gap-3">
                        Disbursed Loans
                        <span className="text-slate-300 font-light">/</span>
                        <span className="text-indigo-600">Customer Details</span>
                    </h1>
                    <p className="text-slate-500 text-sm font-medium">Manage and complete customer documentation for recent disbursals.</p>
                </div>

                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-50 rounded-full border border-slate-200">
                        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                        <span className="text-xs font-semibold text-slate-600">System Online</span>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold shadow-lg shadow-indigo-500/20 cursor-pointer hover:scale-105 transition-transform">
                        AZ
                    </div>
                </div>
            </div>
        </header>
    );
}
