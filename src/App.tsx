import React, { useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

// Components
import Navbar from './components/Navbar';
import Visualization from './components/Visualization';
import Hero from './components/Hero';
import Capabilities from './components/Capabilities';
import Impact from './components/Impact';
import BentoGrid from './components/BentoGrid';
import IntelligenceLoop from './components/IntelligenceLoop';
import Roadmap from './components/Roadmap';
import Founder from './components/Founder';
import CTA from './components/CTA';
import SimpleFooter from './components/SimpleFooter';
import Footer from './components/Footer';
import ApplicationModal from './components/ApplicationModal';

gsap.registerPlugin(ScrollTrigger);

const App: React.FC = () => {
    const footerTextRef = useRef<HTMLHeadingElement>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    useGSAP(() => {
        // --- IMAGE-BASED SCROLL TRANSFORMATION ---
        const images = {
            a: document.getElementById('img-a') as HTMLImageElement,
            b: document.getElementById('img-b') as HTMLImageElement,
            c: document.getElementById('img-c') as HTMLImageElement,
            d: document.getElementById('img-d') as HTMLImageElement,
            e: document.getElementById('img-e') as HTMLImageElement,
            f: document.getElementById('img-f') as HTMLImageElement,
            g: document.getElementById('img-g') as HTMLImageElement,
            h: document.getElementById('img-h') as HTMLImageElement,
            i: document.getElementById('img-i') as HTMLImageElement,
            j: document.getElementById('img-j') as HTMLImageElement
        };

        // Helper: Smoothly transition to a new image with cross-fade morphing
        const showOnly = (activeImg: HTMLImageElement, duration = 1.2) => {
            gsap.to("#vis-container", { opacity: 1, duration: 0.5, overwrite: true });

            Object.values(images).forEach(img => {
                if (!img) return;
                gsap.killTweensOf(img);
            });

            Object.values(images).forEach(img => {
                if (!img) return;
                if (img !== activeImg) {
                    gsap.to(img, {
                        opacity: 0,
                        filter: "blur(20px)",
                        duration: duration * 0.4,
                        ease: "power2.inOut",
                        overwrite: true,
                        onComplete: () => {
                            if (Number(gsap.getProperty(img, "opacity")) < 0.01) {
                                gsap.set(img, { display: 'none' });
                            }
                        }
                    });
                } else {
                    gsap.set(img, { display: 'block' });
                    // Entrance is handled by specific functions, but backup here:
                    if (Number(gsap.getProperty(img, "opacity")) < 0.01) {
                        gsap.set(img, { opacity: 0 });
                        gsap.to(img, {
                            opacity: 1,
                            filter: "blur(0px)",
                            duration: duration,
                            ease: "power2.out",
                            overwrite: true
                        });
                    }
                }
            });
        };

        const hideImage = (img: HTMLImageElement, duration = 0.5) => {
            if (!img) return;
            gsap.killTweensOf(img);
            gsap.to(img, {
                opacity: 0,
                filter: "blur(20px)",
                duration: duration,
                ease: "power2.inOut",
                overwrite: true,
                onComplete: () => {
                    if (Number(gsap.getProperty(img, "opacity")) < 0.01) {
                        gsap.set(img, { display: 'none' });
                    }
                }
            });
        };

        const startBreathing = () => {
            if (images.a && gsap.getProperty(images.a, "display") !== 'none') {
                gsap.killTweensOf(images.a);
                gsap.to(images.a, {
                    scale: 1.01,
                    repeat: -1,
                    yoyo: true,
                    duration: 3,
                    ease: "sine.inOut",
                    overwrite: true
                });
            }
        };

        // Initialize visibility
        if (images.a) {
            gsap.set(images.a, { display: 'block', opacity: 1 });
            startBreathing();
        }

        // --- SCROLL TRIGGERS (EXACT MATCH) ---

        // HERO
        ScrollTrigger.create({
            trigger: "#vision",
            start: "top top",
            end: "bottom center",
            onEnterBack: () => {
                showOnly(images.a);
                gsap.fromTo(images.a,
                    { scale: 1.5, y: -50, filter: "blur(8px)", opacity: 0 },
                    {
                        scale: 1,
                        y: 0,
                        filter: "blur(0px)",
                        opacity: 1,
                        duration: 1.2,
                        ease: "power2.out",
                        overwrite: true,
                        onComplete: startBreathing
                    }
                );
            }
        });

        // 1. NEURO
        const animNeuro = () => {
            showOnly(images.b);
            gsap.fromTo(images.b,
                { scale: 0.8, filter: "blur(20px)", opacity: 0 },
                {
                    scale: 1.05,
                    x: 0,
                    y: 0,
                    filter: "blur(0px)",
                    opacity: 1,
                    duration: 1.5,
                    ease: "power2.out",
                    overwrite: true,
                    onComplete: () => {
                        gsap.to(images.b, {
                            scale: 1.15,
                            duration: 3,
                            ease: "power1.inOut",
                            overwrite: false
                        });
                    }
                }
            );
        };

        ScrollTrigger.create({
            trigger: "[data-state='neuro']",
            start: "top center",
            end: "bottom center",
            onEnter: animNeuro,
            onEnterBack: animNeuro,
            onLeave: () => hideImage(images.b),
            onLeaveBack: () => {
                hideImage(images.b);
                showOnly(images.a);
                startBreathing();
            }
        });

        // 2. LEARNING
        const animLearning = () => {
            showOnly(images.d);
            gsap.fromTo(images.d,
                { x: -50, filter: "blur(20px)", opacity: 0 },
                {
                    scale: 1.1,
                    x: 30,
                    y: 0,
                    filter: "blur(0px)",
                    opacity: 1,
                    duration: 1.5,
                    ease: "power2.out",
                    overwrite: true
                }
            );
        };

        ScrollTrigger.create({
            trigger: "[data-state='learning']",
            start: "top center",
            end: "bottom center",
            onEnter: animLearning,
            onEnterBack: animLearning,
            onLeave: () => hideImage(images.d),
            onLeaveBack: () => hideImage(images.d)
        });

        // 3. SENSORY
        const animSensory = () => {
            showOnly(images.c);
            gsap.fromTo(images.c,
                { scale: 1.3, filter: "blur(25px)", opacity: 0 },
                {
                    scale: 1.05,
                    x: 0,
                    y: 0,
                    filter: "blur(0px)",
                    opacity: 1,
                    duration: 1.5,
                    ease: "power2.out",
                    overwrite: true,
                    onComplete: () => {
                        gsap.to(images.c, { scale: 1.08, repeat: -1, yoyo: true, duration: 4, ease: "sine.inOut", overwrite: false });
                    }
                }
            );
        };

        ScrollTrigger.create({
            trigger: "[data-state='sensory']",
            start: "top center",
            end: "bottom center",
            onEnter: animSensory,
            onEnterBack: animSensory,
            onLeave: () => hideImage(images.c),
            onLeaveBack: () => hideImage(images.c)
        });

        // 4. COGNITIVE
        const animCognitive = () => {
            showOnly(images.e);
            gsap.fromTo(images.e,
                { scale: 1.2, filter: "blur(20px)", opacity: 0 },
                {
                    scale: 0.95,
                    x: 0,
                    y: 0,
                    filter: "blur(1px)",
                    opacity: 1,
                    duration: 1.5,
                    ease: "power2.out",
                    overwrite: true,
                    onComplete: () => {
                        gsap.to(images.e, { y: -15, repeat: -1, yoyo: true, duration: 5, ease: "sine.inOut", overwrite: false });
                    }
                }
            );
        };

        ScrollTrigger.create({
            trigger: "[data-state='cognitive']",
            start: "top center",
            end: "bottom center",
            onEnter: animCognitive,
            onEnterBack: animCognitive,
            onLeave: () => hideImage(images.e),
            onLeaveBack: () => hideImage(images.e)
        });

        // 5. MENTAL
        const animMental = () => {
            showOnly(images.g);
            gsap.fromTo(images.g,
                { scale: 0.9, y: 100, filter: "blur(20px)", opacity: 0 },
                {
                    scale: 1.0,
                    x: 0,
                    y: 50,
                    filter: "blur(0px)",
                    opacity: 1,
                    duration: 1.5,
                    ease: "power2.out",
                    overwrite: true,
                    onComplete: () => {
                        gsap.to(images.g, { opacity: 0.85, repeat: -1, yoyo: true, duration: 3.5, ease: "sine.inOut", overwrite: false });
                    }
                }
            );
        };

        ScrollTrigger.create({
            trigger: "[data-state='mental']",
            start: "top center",
            end: "bottom center",
            onEnter: animMental,
            onEnterBack: animMental,
            onLeave: () => hideImage(images.g),
            onLeaveBack: () => hideImage(images.g)
        });

        // 6. NEURO INJURY
        const animNeuroInjury = () => {
            showOnly(images.f);
            gsap.fromTo(images.f,
                { scale: 0.8, y: 50, filter: "blur(15px)", opacity: 0 },
                {
                    scale: 1.0,
                    x: 0,
                    y: 0,
                    filter: "blur(0px)",
                    opacity: 1,
                    duration: 1.5,
                    ease: "power2.out",
                    overwrite: true,
                    onComplete: () => {
                        gsap.to(images.f, { y: 30, duration: 4, ease: "linear", overwrite: false });
                    }
                }
            );
        };

        ScrollTrigger.create({
            trigger: "[data-state='neuro-injury']",
            start: "top center",
            end: "bottom center",
            onEnter: animNeuroInjury,
            onEnterBack: animNeuroInjury,
            onLeave: () => hideImage(images.f),
            onLeaveBack: () => hideImage(images.f)
        });

        // 7. MOTOR
        const animMotor = () => {
            showOnly(images.h);
            gsap.fromTo(images.h,
                { y: 100, filter: "blur(20px)", opacity: 0 },
                {
                    scale: 1.0,
                    x: 0,
                    y: -50,
                    filter: "blur(0px)",
                    opacity: 1,
                    duration: 1.5,
                    ease: "power2.out",
                    overwrite: true,
                    onComplete: () => {
                        gsap.to(images.h, { x: 20, repeat: -1, yoyo: true, duration: 6, ease: "sine.inOut", overwrite: false });
                    }
                }
            );
        };

        ScrollTrigger.create({
            trigger: "[data-state='motor']",
            start: "top center",
            end: "bottom center",
            onEnter: animMotor,
            onEnterBack: animMotor,
            onLeave: () => hideImage(images.h),
            onLeaveBack: () => hideImage(images.h)
        });

        // 8. CHRONIC
        const animChronic = () => {
            showOnly(images.i);
            gsap.fromTo(images.i,
                { scale: 0.9, filter: "blur(20px)", opacity: 0 },
                {
                    scale: 1,
                    x: 0,
                    y: 0,
                    filter: "blur(0px)",
                    opacity: 1,
                    duration: 1.5,
                    ease: "power2.out",
                    overwrite: true
                }
            );
        };

        ScrollTrigger.create({
            trigger: "[data-state='chronic']",
            start: "top center",
            end: "bottom center",
            onEnter: animChronic,
            onEnterBack: animChronic,
            onLeave: () => hideImage(images.i),
            onLeaveBack: () => hideImage(images.i)
        });

        // 9. COMMUNICATION
        const animCommunication = () => {
            showOnly(images.j);
            gsap.fromTo(images.j,
                { y: 50, filter: "blur(20px)", opacity: 0 },
                {
                    scale: 1,
                    x: 0,
                    y: 0,
                    filter: "blur(0px)",
                    opacity: 1,
                    duration: 1.5,
                    ease: "power2.out",
                    overwrite: true
                }
            );
        };

        ScrollTrigger.create({
            trigger: "[data-state='communication']",
            start: "top center",
            end: "bottom center",
            onEnter: animCommunication,
            onEnterBack: animCommunication,
            onLeave: () => {
                hideImage(images.j);
                gsap.to("#vis-container", { opacity: 0, duration: 1, overwrite: true });
            },
            onLeaveBack: () => hideImage(images.j)
        });

        // UNIVERSAL CARD ANIMATIONS
        gsap.utils.toArray('.glass-card, .glass-panel').forEach((card: any) => {
            gsap.from(card, {
                scrollTrigger: {
                    trigger: card,
                    start: "top 85%",
                },
                y: 50,
                opacity: 0,
                duration: 1,
                ease: "power3.out"
            });
        });

        // SENSE FOOTER TEXT
        if (footerTextRef.current) {
            gsap.to(footerTextRef.current, {
                backgroundPosition: "0% 0",
                ease: "none",
                scrollTrigger: {
                    trigger: footerTextRef.current,
                    start: "top 80%",
                    end: "bottom 20%",
                    scrub: true,
                }
            });
        }

    }, []);

    return (
        <div className="antialiased selection:bg-white/20 selection:text-white bg-eterna-bg text-eterna-text">
            {/* Ambient Background Noise & Glow */}
            <div className="fixed inset-0 z-0 pointer-events-none">
                <div className="absolute inset-0 bg-noise mix-blend-overlay opacity-30"></div>
                <div className="absolute top-[-20%] left-[-10%] w-[60vw] h-[60vw] rounded-full bg-blue-900/10 blur-[120px] animate-pulse-slow"></div>
                <div className="absolute bottom-[-20%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-purple-900/10 blur-[120px] animate-pulse-slow"
                    style={{ animationDelay: '2s' }}></div>
            </div>

            <Navbar />

            <main className="relative z-10">
                <Visualization />
                <Hero />
                <Capabilities />
                <Impact />
                <BentoGrid />
                <IntelligenceLoop />
                <Roadmap />
                <Founder />
                <CTA onApply={() => setIsModalOpen(true)} />
                <SimpleFooter />
            </main>

            <Footer ref={footerTextRef} />

            <ApplicationModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </div>
    );
};

export default App;
