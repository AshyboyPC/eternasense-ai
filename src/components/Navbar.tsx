import React from 'react';

const Navbar: React.FC = () => {
    return (
        <nav className="fixed top-6 z-50 flex w-full justify-center px-4 pointer-events-none">
            <div className="pointer-events-auto liquid-glass rounded-full p-2 flex items-center gap-1 animate-fade-in-down">
                <a href="#" className="flex items-center gap-3 px-4 py-2 rounded-full hover:bg-white/5 transition-all group">
                    <div className="relative w-5 h-5 flex items-center justify-center">
                        <span
                            className="absolute inset-0 rounded-full bg-gradient-to-tr from-indigo-500 to-blue-400 blur-sm opacity-70 group-hover:opacity-100 transition-opacity"></span>
                        <iconify-icon icon="solar:infinity-linear" className="text-white relative z-10"
                            width="16"></iconify-icon>
                    </div>
                    <span
                        className="font-display text-xs font-bold tracking-wider text-white uppercase hidden lg:block">ETERNASENSE</span>
                </a>

                <div className="h-4 w-px bg-white/10 mx-2"></div>

                <div className="flex items-center gap-0.5 text-[10px] sm:text-xs font-medium text-zinc-400">
                    <a href="#capabilities"
                        className="font-display px-3 md:px-4 py-2 rounded-full hover:text-white hover:bg-white/5 transition-all">Capabilities</a>
                    <a href="#philosophy"
                        className="font-display px-3 md:px-4 py-2 rounded-full hover:text-white hover:bg-white/5 transition-all">Philosophy</a>
                    <a href="#system"
                        className="font-display px-3 md:px-4 py-2 rounded-full hover:text-white hover:bg-white/5 transition-all">System</a>
                    <a href="#trajectory"
                        className="font-display px-3 md:px-4 py-2 rounded-full hover:text-white hover:bg-white/5 transition-all">Trajectory</a>
                    <a href="#founder"
                        className="font-display px-3 md:px-4 py-2 rounded-full hover:text-white hover:bg-white/5 transition-all">Founder</a>
                </div>

                <div className="pl-2">
                    <a href="#access"
                        className="font-display px-4 md:px-6 py-2.5 rounded-full bg-white text-black text-[10px] md:text-xs font-bold uppercase tracking-wide hover:bg-zinc-200 transition-all shadow-[0_0_20px_rgba(255,255,255,0.3)]">
                        Access
                    </a>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
