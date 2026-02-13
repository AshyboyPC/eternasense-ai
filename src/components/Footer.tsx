import React, { forwardRef } from 'react';

const Footer = forwardRef<HTMLHeadingElement>((_, ref) => {
    return (
        <footer className="relative z-10 bg-eterna-bg overflow-hidden min-h-[450px]">
            <div className="container mx-auto px-4 text-center relative min-h-[400px] flex flex-col justify-center items-center">
                <img src="/Futuristic Circuit Board Human Logo.png" alt="Eternasense AI Logo"
                    className="w-[350px] h-[350px] mb-4 -translate-x-4 -translate-y-12" />
            </div>
            <h2 ref={ref} className="absolute bottom-[-50px] left-1/2 -translate-x-1/2 text-9xl font-bold uppercase text-white/10 tracking-tighter w-full text-center"
                id="sense-footer-text">ETERNASENSE</h2>
        </footer>
    );
});

Footer.displayName = 'Footer';

export default Footer;
