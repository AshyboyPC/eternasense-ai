import React from 'react';

const Roadmap: React.FC = () => {
    const phases = [
        {
            title: "System Activation",
            desc: "EternaSense is officially live. The digital interface is now public, marking the transition from stealth to our primary build phase.",
            icon: "solar:atom-bold-duotone",
            color: "blue",
            status: "LIVE",
            badge: "PHASE 01"
        },
        {
            title: "Engine Leadership",
            desc: "Opening restricted applications for officer and leadership positions. We are looking for high school students to shape the foundation of the company.",
            icon: "solar:users-group-rounded-bold-duotone",
            color: "purple",
            status: "OPEN",
            badge: "RECRUITMENT"
        },
        {
            title: "System Genesis",
            desc: "Mobilizing our newly formed technical engine to define and build our inaugural assistive tool. The first core system will be decided once lead roles are filled.",
            icon: "solar:widget-add-bold-duotone",
            color: "emerald",
            status: "PENDING",
            badge: "CORE_01"
        }
    ];

    const colorMap: any = {
        blue: "text-blue-400 shadow-blue-500/20",
        purple: "text-purple-400 shadow-purple-500/20",
        emerald: "text-emerald-400 shadow-emerald-500/20"
    };

    return (
        <section id="trajectory" className="py-32 px-6 bg-[#050505] z-20">
            <div className="max-w-5xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-20">
                    <div>
                        <h2 className="font-display text-4xl md:text-6xl font-medium tracking-tight text-white mb-4 uppercase">Trajectory</h2>
                        <p className="text-blue-400/60 text-xs tracking-[0.5em] uppercase font-bold px-1">Evolutionary Protocol: Active</p>
                    </div>
                    <div className="h-[1px] flex-1 bg-gradient-to-r from-white/10 to-transparent mb-4 hidden md:block"></div>
                </div>

                <div className="space-y-24 border-l border-white/5 pl-8 md:pl-20 relative">
                    {phases.map((phase, i) => (
                        <div key={i} className={`relative group transition-all duration-700`}>
                            {/* Roadmap Node */}
                            <div className={`absolute -left-[45px] md:-left-[57px] top-2 w-8 h-8 rounded-full bg-[#050505] border-2 flex items-center justify-center transition-all duration-500 border-${phase.color}-500/30 group-hover:border-${phase.color}-400 group-hover:scale-125`}>
                                <div className={`w-3 h-3 rounded-full bg-${phase.color}-400 shadow-[0_0_20px_rgba(255,255,255,0.4)] group-hover:bg-white`}></div>
                            </div>

                            <div className="flex flex-col lg:flex-row lg:items-center gap-8 md:gap-12">
                                {/* Visual Icon Container */}
                                <div className={`w-20 h-20 shrink-0 rounded-[2rem] bg-white/[0.02] border border-white/5 flex items-center justify-center transition-all duration-500 group-hover:border-${phase.color}-500/30 group-hover:bg-white/[0.04] relative`}>
                                    <div className={`absolute inset-0 bg-${phase.color}-500/5 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity`}></div>
                                    <iconify-icon
                                        icon={phase.icon}
                                        width="40"
                                        className={`${colorMap[phase.color].split(' ')[0]} filter drop-shadow-[0_0_12px_currentColor] relative z-10`}
                                    ></iconify-icon>
                                </div>

                                <div className="space-y-4 max-w-2xl">
                                    <div className="flex flex-wrap items-center gap-4">
                                        <span className={`text-[9px] font-bold px-3 py-1 rounded-full border border-${phase.color}-500/20 text-${phase.color}-400 tracking-[0.3em] bg-${phase.color}-500/5`}>
                                            {phase.badge}
                                        </span>
                                        <h3 className="font-display text-3xl font-medium text-white/90 group-hover:text-white transition-colors">{phase.title}</h3>
                                        <div className="flex items-center gap-2">
                                            <div className={`w-1.5 h-1.5 rounded-full bg-${phase.color}-400 animate-pulse`}></div>
                                            <span className={`text-[9px] font-bold uppercase tracking-[0.2em] text-${phase.color}-400/80`}>{phase.status}</span>
                                        </div>
                                    </div>
                                    <p className="text-eterna-muted leading-relaxed text-xl font-light opacity-80 group-hover:opacity-100 transition-opacity">
                                        {phase.desc}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Roadmap;
