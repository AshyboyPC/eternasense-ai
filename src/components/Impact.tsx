import React from 'react';

const Impact: React.FC = () => {
    const principles = [
        {
            title: "Capabilities Over Diagnoses",
            desc: "Tools are engineered based on specific functional deficits rather than labeled conditions, enabling universal cross-applicability.",
            icon: "solar:ranking-linear",
            color: "blue"
        },
        {
            title: "Configuration Over Customization",
            desc: "Personalization is achieved through adjustable modes and context-aware features, ensuring scalability without bespoke modifications.",
            icon: "solar:settings-linear",
            color: "purple"
        },
        {
            title: "Depth Over Quantity",
            desc: "Focusing on a high-impact portfolio of iteratively refined systems rather than a proliferation of specialized applications.",
            icon: "solar:umbrella-linear",
            color: "emerald"
        },
        {
            title: "Measurable Improvement",
            desc: "All tools must demonstrate quantifiable benefits, such as reductions in task friction or increases in user independence.",
            icon: "solar:graph-up-linear",
            color: "amber"
        }
    ];

    const colorClasses: any = {
        blue: "text-blue-400 border-blue-500/20 bg-blue-500/5",
        purple: "text-purple-400 border-purple-500/20 bg-purple-500/5",
        emerald: "text-emerald-400 border-emerald-500/20 bg-emerald-500/5",
        amber: "text-amber-400 border-amber-500/20 bg-amber-500/5"
    };

    return (
        <section id="philosophy" className="relative py-32 px-6 bg-[#030304] z-20">
            <div className="max-w-5xl mx-auto text-center mb-24">
                <h2 className="font-['Moon_Walk'] text-sm tracking-[0.4em] text-white/30 uppercase mb-8">Design Philosophy</h2>
                <h3 className="font-display text-2xl md:text-5xl font-medium tracking-tight max-w-4xl mx-auto leading-[1.1]">
                    Applied technology grounded in <span className="text-blue-500">principled</span> development.
                </h3>
            </div>

            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {principles.map((item, index) => (
                    <div key={index} className="glass-card p-10 rounded-[2.5rem] relative overflow-hidden group border border-white/5 hover:border-white/10 transition-all duration-500">
                        {/* Dynamic Glow */}
                        <div className={`absolute -right-12 -top-12 w-32 h-32 bg-${item.color}-500/5 rounded-full blur-3xl group-hover:bg-${item.color}-500/10 group-hover:scale-150 transition-all duration-1000`}></div>

                        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-8 bg-white/[0.03] border border-white/5 group-hover:border-${item.color}-500/30 transition-all duration-500`}>
                            <iconify-icon
                                icon={item.icon}
                                width="28"
                                className={`${colorClasses[item.color].split(' ')[0]} filter drop-shadow-[0_0_8px_currentColor] group-hover:drop-shadow-[0_0_15px_currentColor] transition-all`}
                            ></iconify-icon>
                        </div>

                        <h4 className="font-display font-medium text-xl mb-4 text-white/90 group-hover:text-white transition-colors">{item.title}</h4>
                        <p className="text-sm text-eterna-muted leading-relaxed opacity-80 group-hover:opacity-100 transition-opacity">{item.desc}</p>
                    </div>
                ))}
            </div>

            <div className="max-w-4xl mx-auto mt-32 p-10 rounded-[3rem] border border-white/5 bg-[#050507] text-center relative overflow-hidden">
                <div className="absolute inset-0 bg-blue-500/5 blur-[100px] -z-10 animate-pulse-slow"></div>
                <p className="text-eterna-muted text-lg leading-loose italic font-light relative z-10">
                    "EternaSense AI is an applied technology startup dedicated to the development of adaptive assistive AI systems. We create tools that measurably enhance daily functioning, emphasizing support-level interventions that reduce barriers to independence."
                </p>
            </div>
        </section>
    );
};

export default Impact;
