import React from 'react';

const Hero: React.FC = () => {
    return (
        <section id="vision" className="relative h-screen flex flex-col items-center justify-center text-center px-4 pt-20">
            <div className="space-y-6 max-w-5xl z-10">
                <div
                    className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] tracking-widest uppercase mb-4">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                    System Active
                </div>
                <h1
                    className="font-hero text-5xl md:text-7xl lg:text-8xl font-medium tracking-tighter leading-[0.95] text-transparent bg-clip-text bg-gradient-to-b from-white via-white/90 to-white/40">
                    Enhancing Life<br />Across All Abilities.
                </h1>
                <p className="text-lg md:text-xl text-eterna-muted font-light max-w-xl mx-auto leading-relaxed">
                    Adaptive AI that understands human experience — sensory, cognitive, physical, and beyond.
                </p>
            </div>

            <div className="absolute bottom-12 flex flex-col items-center gap-2 opacity-50 animate-bounce">
                <span className="text-[10px] tracking-widest uppercase">Begin Journey</span>
                <iconify-icon icon="solar:arrow-down-linear" width="20"></iconify-icon>
            </div>
        </section>
    );
};

export default Hero;
