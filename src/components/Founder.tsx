import React from 'react';

const Founder: React.FC = () => {
    return (
        <section id="founder" className="relative py-32 px-6 bg-[#030304] z-20 border-t border-white/5 overflow-hidden">
            {/* Ambient Background Glows */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-500/5 rounded-full blur-[120px] -z-10"></div>

            <div className="max-w-6xl mx-auto">
                <div className="flex flex-col lg:flex-row items-center gap-16 md:gap-24">
                    {/* Visual Side */}
                    <div className="relative w-full max-w-sm shrink-0">
                        <div className="aspect-[4/5] rounded-[3rem] bg-gradient-to-br from-white/5 to-transparent border border-white/10 relative overflow-hidden group">
                            <div className="absolute inset-0 bg-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
                            {/* Founder Photo */}
                            <img
                                src="/assets for scroll animation/WhatsApp Image 2025-11-19 at 6.34.35 PM (1).jpeg"
                                alt="Ashwindh Ramesh"
                                className="absolute inset-0 w-full h-full object-cover grayscale brightness-90 contrast-110 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-1000"
                            />

                            {/* Kinetic Frame Decoration */}
                            <div className="absolute -inset-[1px] bg-gradient-to-t from-blue-500/20 via-transparent to-transparent opacity-50"></div>
                            <div className="absolute bottom-6 left-6 right-6 p-6 rounded-3xl bg-black/60 backdrop-blur-md border border-white/5">
                                <h4 className="font-display text-xl text-white mb-1">Ashwindh Ramesh</h4>
                                <p className="text-[10px] font-black tracking-[0.2em] text-blue-400 uppercase">Founder & Lead Architect</p>
                            </div>
                        </div>
                        {/* Decorative background elements */}
                        <div className="absolute -top-10 -right-10 w-32 h-32 border-t-2 border-r-2 border-blue-500/20 rounded-tr-[3rem]"></div>
                        <div className="absolute -bottom-10 -left-10 w-32 h-32 border-b-2 border-l-2 border-blue-500/20 rounded-bl-[3rem]"></div>
                    </div>

                    {/* Content Side */}
                    <div className="flex-1 space-y-10">
                        <div className="space-y-4">
                            <h2 className="font-['Moon_Walk'] text-sm tracking-[0.5em] text-blue-400/80 uppercase font-black">Leadership Profile</h2>
                            <h3 className="font-display text-4xl md:text-6xl font-medium tracking-tight text-white leading-tight">
                                Building the <span className="text-blue-500">Continuity</span> of Support.
                            </h3>
                        </div>

                        <div className="space-y-6 text-xl font-light leading-relaxed text-eterna-muted">
                            <p>
                                Ashwindh Ramesh established EternaSense AI as a decentralized engine for assistive development. Driven by the mission to bridge the gap between complex AI technology and real-world needs, he envisions a world where technology adapts to the individual, not the other way around.
                            </p>
                            <p>
                                Grounded in the belief that student innovators can lead the charge in accessibility, Ashwindh orchestrates the technical trajectory and mission-driven growth of the ecosystem. His focus remains on shifting the AI narrative from clinical observation to active, situational support that measurably enhances daily functioning.
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-4 pt-4">
                            {[
                                { label: "Visionary", icon: "solar:star-linear" },
                                { label: "Tech Architect", icon: "solar:code-linear" },
                                { label: "Community Lead", icon: "solar:users-group-rounded-linear" }
                            ].map((tag, i) => (
                                <div key={i} className="px-6 py-3 rounded-2xl bg-white/[0.03] border border-white/5 flex items-center gap-3 group hover:border-blue-500/30 transition-all">
                                    <iconify-icon icon={tag.icon} width="18" className="text-blue-400/60 group-hover:text-blue-400 transition-colors"></iconify-icon>
                                    <span className="text-xs font-bold tracking-widest uppercase text-white/40 group-hover:text-white/80 transition-colors">{tag.label}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Founder;
