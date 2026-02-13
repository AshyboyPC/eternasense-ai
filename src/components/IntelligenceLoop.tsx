import React from 'react';

const IntelligenceLoop: React.FC = () => {
    const steps = [
        { icon: "solar:users-group-rounded-linear", label: "Community Needs", color: "blue" },
        { icon: "solar:pen-new-square-linear", label: "Tool Design", color: "purple" },
        { icon: "solar:rocket-linear", label: "Real-World Deployment", color: "emerald", special: true },
        { icon: "solar:graph-up-linear", label: "Impact Measurement", color: "amber" },
        { icon: "solar:refresh-circle-linear", label: "Adaptive Iteration", color: "rose" }
    ];

    const colorClasses: any = {
        blue: "text-blue-400 border-blue-500/20 shadow-blue-500/10",
        purple: "text-purple-400 border-purple-500/20 shadow-purple-500/10",
        emerald: "text-emerald-400 border-emerald-500/20 shadow-emerald-500/10",
        amber: "text-amber-400 border-amber-500/20 shadow-amber-500/10",
        rose: "text-rose-400 border-rose-500/20 shadow-rose-500/10"
    };

    return (
        <section className="py-32 px-6 bg-[#030304] z-20 border-t border-white/5">
            <div className="max-w-5xl mx-auto text-center">
                <h2 className="font-display text-3xl font-medium mb-16 tracking-tight">EternaSense AI Assistive Development Loop</h2>

                <div className="relative flex flex-col md:flex-row justify-between items-center gap-12">
                    {/* Connecting line */}
                    <div
                        className="absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent hidden md:block">
                    </div>

                    {steps.map((step, index) => (
                        <div key={index} className="relative z-10 bg-[#030304] p-4 flex flex-col items-center gap-6 group">
                            <div
                                className={`w-20 h-20 rounded-full border border-white/10 flex items-center justify-center bg-white/[0.03] transition-all duration-500 group-hover:scale-110 group-hover:border-${step.color}-500/30 ${step.special ? `border-${step.color}-400/30 bg-${step.color}-500/10 shadow-[0_0_40px_rgba(16,185,129,0.15)] animate-pulse` : ''}`}>
                                <iconify-icon
                                    icon={step.icon}
                                    width="28"
                                    className={`${colorClasses[step.color].split(' ')[0]} filter drop-shadow-[0_0_10px_currentColor] transition-all duration-500 group-hover:drop-shadow-[0_0_20px_currentColor]`}
                                ></iconify-icon>
                            </div>
                            <span className={`text-[12px] font-bold tracking-[0.1em] uppercase leading-tight max-w-[100px] transition-colors duration-500 ${step.special ? 'text-emerald-400' : 'text-white/40 group-hover:text-white/80'}`}>
                                {step.label}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default IntelligenceLoop;
