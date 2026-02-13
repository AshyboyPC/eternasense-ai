import React from 'react';

const SimpleFooter: React.FC = () => {
    return (
        <footer className="pt-12 px-6 pb-0 border-t border-white/5 text-center md:text-left z-20 bg-[#030304]">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="flex items-center gap-2 opacity-50">
                    <div className="w-4 h-4 rounded-full border border-white/50"></div>
                    <span className="font-display text-sm tracking-widest uppercase text-white">EternaSense AI</span>
                </div>

                <div className="flex gap-6 text-sm text-eterna-muted">
                    <a href="#" className="hover:text-white transition-colors">Privacy</a>
                    <a href="#" className="hover:text-white transition-colors">Ethics</a>
                    <a href="#" className="hover:text-white transition-colors">Twitter</a>
                </div>
            </div>
        </footer>
    );
};

export default SimpleFooter;
