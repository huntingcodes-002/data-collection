import React from 'react';

interface ControlBarProps {
    hasUnsavedChanges?: boolean;
    onSave?: () => void;
    onDiscard?: () => void;
    activeFilter: 'all' | 'missing' | 'complete';
    onFilterChange: (filter: 'all' | 'missing' | 'complete') => void;
    searchQuery: string;
    onSearchChange: (query: string) => void;
}

export default function ControlBar({
    hasUnsavedChanges = false,
    onSave,
    onDiscard,
    activeFilter,
    onFilterChange,
    searchQuery,
    onSearchChange
}: ControlBarProps) {
    return (
        <section id="control-bar" className="sticky top-[88px] z-40 bg-white/80 backdrop-blur-md border-b border-slate-200/80 px-8 py-4 transition-all duration-300">
            <div className="max-w-[1600px] mx-auto flex items-center justify-between gap-6">
                <div className="flex items-center gap-6 flex-1">
                    {/* Branch Selector - Modernized */}
                    <div className="relative group">
                        <label className="text-[10px] font-bold uppercase text-slate-400 absolute -top-2.5 left-2 bg-white px-1 z-10 tracking-wider transition-colors group-hover:text-indigo-500">Branch Office</label>
                        <div className="relative w-64">
                            <select className="w-full h-11 pl-4 pr-10 text-sm font-medium text-slate-700 bg-white border border-slate-200 rounded-xl appearance-none focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all shadow-sm hover:border-slate-300 cursor-pointer">
                                <option>All Branches (12)</option>
                                <option>Mumbai Corporate (MUM001)</option>
                                <option>Delhi North (DEL042)</option>
                            </select>
                            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 group-hover:text-indigo-500 transition-colors">
                                <i className="fa-solid fa-chevron-down text-xs"></i>
                            </div>
                        </div>
                    </div>

                    {/* Filter Toggle - Segmented Control */}
                    <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200 shadow-inner">
                        <button
                            onClick={() => onFilterChange('all')}
                            className={`px-5 py-2 text-xs font-bold rounded-lg transition-all ${activeFilter === 'all' ? 'bg-white text-indigo-600 shadow-sm ring-1 ring-black/5 transform scale-105' : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'}`}
                        >
                            All
                        </button>
                        <button
                            onClick={() => onFilterChange('missing')}
                            className={`px-5 py-2 text-xs font-bold rounded-lg transition-all ${activeFilter === 'missing' ? 'bg-white text-indigo-600 shadow-sm ring-1 ring-black/5 transform scale-105' : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'}`}
                        >
                            Missing Details
                        </button>
                        <button
                            onClick={() => onFilterChange('complete')}
                            className={`px-5 py-2 text-xs font-bold rounded-lg transition-all ${activeFilter === 'complete' ? 'bg-white text-indigo-600 shadow-sm ring-1 ring-black/5 transform scale-105' : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'}`}
                        >
                            Complete
                        </button>
                    </div>

                    {/* Search - Sleek */}
                    <div className="relative w-96 group">
                        <i className="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors text-sm"></i>
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => onSearchChange(e.target.value)}
                            placeholder="Search by Loan No, App No, or Name..."
                            className="w-full h-11 pl-11 pr-4 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all shadow-sm placeholder:text-slate-400 group-hover:border-slate-300"
                        />

                    </div>
                </div>

                {/* Action Buttons */}
                <div className={`flex items-center gap-3 transition-all duration-500 ease-out ${hasUnsavedChanges ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}`}>
                    <div className="flex items-center gap-2 px-4 py-2 bg-amber-50 border border-amber-100 rounded-full shadow-sm mr-2">
                        <div className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></div>
                        <span className="text-xs font-bold text-amber-700">Unsaved changes</span>
                    </div>
                    <button onClick={onDiscard} className="px-5 py-2.5 text-xs font-bold text-slate-600 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 hover:text-slate-900 transition-all shadow-sm hover:shadow active:scale-95">Discard</button>
                    <button onClick={onSave} className="px-5 py-2.5 text-xs font-bold text-white bg-indigo-600 rounded-xl hover:bg-indigo-700 shadow-lg shadow-indigo-500/30 transition-all hover:shadow-indigo-500/40 hover:-translate-y-0.5 active:scale-95 active:translate-y-0">Save Changes</button>
                </div>
            </div>
        </section>
    );
}
