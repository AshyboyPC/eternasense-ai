import React from 'react';

const BentoGrid: React.FC = () => {
    const categories = [
        {
            id: "CORE_01",
            title: "Environmental Awareness",
            desc: "Interpreting environmental inputs into simplified signals, highlighting key cues while filtering cognitive noise in complex settings.",
            icon: "solar:radar-2-linear",
            color: "blue",
            span: "md:col-span-8"
        },
        {
            id: "CORE_02",
            title: "Task Scaffolding",
            desc: "Decomposing tasks into sequential steps to minimize decision fatigue and executive load.",
            icon: "solar:layers-minimalistic-linear",
            color: "purple",
            span: "md:col-span-4"
        },
        {
            id: "CORE_03",
            title: "Routine Continuity",
            desc: "Context-aware prompts and behavioral adaptations to externalize situational memory.",
            icon: "solar:alarm-linear",
            color: "emerald",
            span: "md:col-span-4"
        },
        {
            id: "CORE_04",
            title: "Communication Mediation",
            desc: "Translating intent into precise language and clarifying ambiguous social inputs to reduce interaction friction.",
            icon: "solar:chat-round-dots-linear",
            color: "indigo",
            span: "md:col-span-8"
        },
        {
            id: "CORE_05",
            title: "Sensory Regulation",
            desc: "Detected overload environments and adaptive filtering of auditory and visual stimuli.",
            icon: "solar:soundwave-square-linear",
            color: "amber",
            span: "md:col-span-6"
        },
        {
            id: "CORE_06",
            title: "Interaction Assistance",
            desc: "Simplifying pathways and adapting interfaces to match physical coordination and precision states.",
            icon: "solar:hand-stars-linear",
            color: "rose",
            span: "md:col-span-6"
        }
    ];

    const colorMap: any = {
        blue: "text-blue-400 border-blue-500/20 bg-blue-500/10 shadow-blue-500/20",
        purple: "text-purple-400 border-purple-500/20 bg-purple-500/10 shadow-purple-500/20",
        emerald: "text-emerald-400 border-emerald-500/20 bg-emerald-500/10 shadow-emerald-500/20",
        indigo: "text-indigo-400 border-indigo-500/20 bg-indigo-500/10 shadow-indigo-500/20",
        amber: "text-amber-400 border-amber-500/20 bg-amber-500/10 shadow-amber-500/20",
        rose: "text-rose-400 border-rose-500/20 bg-rose-500/10 shadow-rose-500/20"
    };

    const glowMap: any = {
        blue: "bg-blue-500/10 group-hover:bg-blue-500/20",
        purple: "bg-purple-500/10 group-hover:bg-purple-500/20",
        emerald: "bg-emerald-500/10 group-hover:bg-emerald-500/20",
        indigo: "bg-indigo-500/10 group-hover:bg-indigo-500/20",
        amber: "bg-amber-500/10 group-hover:bg-amber-500/20",
        rose: "bg-rose-500/10 group-hover:bg-rose-500/20"
    };

    return (
        <section id="system" className="relative py-32 px-6 border-t border-white/5 bg-[#030304] z-20">
            <div className="max-w-7xl mx-auto">
                <div className="mb-16">
                    <h2 className="font-['Moon_Walk'] text-sm font-semibold tracking-[0.3em] text-blue-400/80 uppercase mb-4">
                        Core System Categories</h2>
                    <p className="font-display text-3xl md:text-5xl font-medium tracking-tight">Modular Intelligence.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[250px]">
                    {categories.map((cat, i) => (
                        <div key={i} className={`${cat.span} glass-card rounded-3xl p-8 relative overflow-hidden group border border-white/5 hover:border-white/10 transition-all duration-500`}>
                            {/* Animated Background Glow */}
                            <div className={`absolute -right-20 -bottom-20 w-80 h-80 ${glowMap[cat.color]} rounded-full blur-[80px] transition-all duration-1000 group-hover:scale-125 group-hover:duration-700 animate-pulse-slow`}></div>

                            {/* System Tag */}
                            <div className="absolute top-0 right-0 p-6 opacity-40 group-hover:opacity-100 transition-opacity">
                                <span className="text-[9px] border border-white/10 px-3 py-1 rounded bg-white/5 font-mono tracking-widest uppercase">{cat.id}</span>
                            </div>

                            {/* Colored Icon */}
                            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 bg-white/[0.03] border border-white/5 group-hover:border-${cat.color}-500/30 transition-all duration-500 scale-100 group-hover:scale-110`}>
                                <iconify-icon icon={cat.icon} width="32" className={`${colorMap[cat.color].split(' ')[0]} filter drop-shadow-[0_0_8px_currentColor]`}></iconify-icon>
                            </div>

                            <h3 className="font-display text-2xl font-medium mb-3 text-white/90 group-hover:text-white transition-colors">{cat.title}</h3>
                            <p className="text-eterna-muted max-w-md text-sm leading-relaxed font-light opacity-80 group-hover:opacity-100 transition-opacity">
                                {cat.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default BentoGrid;
