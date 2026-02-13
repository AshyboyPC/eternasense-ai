import React from 'react';

interface CTAProps {
    onApply: () => void;
}

const CTA: React.FC<CTAProps> = ({ onApply }) => {
    return (
        <section id="access" className="py-32 px-6 relative overflow-hidden z-20">
            <div className="absolute inset-0 bg-gradient-to-t from-blue-900/10 to-transparent"></div>
            <div className="max-w-4xl mx-auto text-center relative z-10">
                <h2 className="font-display text-5xl md:text-7xl font-medium tracking-tighter mb-8 text-white">
                    Build the Future of<br />Human-Centered AI.
                </h2>
                <p className="text-xl text-eterna-muted mb-12">
                    We are looking for collaborators, researchers, and early partners.
                </p>
                <div className="flex flex-col md:flex-row justify-center gap-6">
                    <button onClick={onApply} className="gradient-button">
                        <span className="gradient-text">Apply to us</span>
                    </button>
                </div>
            </div>
        </section>
    );
};

export default CTA;
