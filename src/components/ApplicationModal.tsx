import React, { useState, useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';

interface ApplicationModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const ApplicationModal: React.FC<ApplicationModalProps> = ({ isOpen, onClose }) => {
    const modalRef = useRef<HTMLDivElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const [step, setStep] = useState(1);
    const [selectedFileName, setSelectedFileName] = useState<string | null>(null);
    const [formData, setFormData] = useState({
        fullName: '',
        gradeLevel: '',
        school: '',
        email: '',
        phone: '',
        selectedRole: '',
        roleReason: '',
        skillMatrix: '',
        topSkills: '',
        question1: '',
        question2: '',
        question3: '',
        question4: '',
        uniqueEdge: '',
        resumeText: '',
        fullPortfolio: '',
        availability: '',
        commitConfirm: '',
        commitExplanation: '',
        interviewPrep: '',
        additionalNotes: '',
        personalityQ1: '',
        personalityQ2: '',
        personalityQ3: '',
        personalityQ4: '',
        personalityQ5: ''
    });

    const roles = [
        { id: 'cto', title: 'Chief Technology Officer (CTO)', commitment: '8-10 hours/week', positions: '1 position', desc: 'Manages overall technical strategy and architecture for EternaSense systems, ensures alignment with ecosystem goals, coordinates with other engines on tech needs, and makes high-level decisions on tool design and infrastructure.' },
        { id: 'eng-lead', title: 'Engineering Lead', commitment: '8-10 hours/week', positions: '1 position', desc: 'Oversees day-to-day development standards, ensures code quality, coordinates infrastructure, troubleshoots complex issues, and leads implementations.' },
        { id: 'ml-dev', title: 'Machine Learning and AI Developers', commitment: '6-8 hours/week', positions: '3-4 positions', desc: 'Implement, fine-tune, and deploy AI models; research AI for assistive tech; ensure ethical practices; train team on AI integration.' },
        { id: 'frontend-dev', title: 'Frontend and Interface Developers', commitment: '6-8 hours/week', positions: '3-4 positions', desc: 'Build intuitive, accessible UIs; prototype interfaces; incorporate user feedback. Handle website updates.' },
        { id: 'backend-dev', title: 'Backend and System Developers', commitment: '6-8 hours/week', positions: '3-4 positions', desc: 'Handle app logic, data processing, performance optimization, error handling, and admin dashboards.' },
        { id: 'designer', title: 'Product Designer', commitment: '5-7 hours/week', positions: '2 positions', desc: 'Translates user needs into requirements; creates user flows/diagrams; ensures design consistency; bridges feedback to devs.' },
        { id: 'tester', title: 'Community Testing Lead', commitment: '5-7 hours/week', positions: '2 positions', desc: 'Coordinates testing with AI Community Lab; recruits testers; runs sessions; synthesizes feedback into priorities.' },
        { id: 'writer', title: 'Technical Writer', commitment: '4-6 hours/week', positions: '2 positions', desc: 'Creates user guides, code docs, project retrospectives; maintains knowledge base for future devs.' }
    ];

    useGSAP(() => {
        if (isOpen) {
            gsap.to(modalRef.current, { display: 'flex', opacity: 1, duration: 0.4, ease: 'power2.out' });
            gsap.fromTo(contentRef.current,
                { y: 50, opacity: 0, scale: 0.95 },
                { y: 0, opacity: 1, scale: 1, duration: 0.6, delay: 0.2, ease: 'expo.out' }
            );
            document.body.style.overflow = 'hidden';
        } else {
            gsap.to(contentRef.current, { y: 30, opacity: 0, scale: 0.98, duration: 0.3, ease: 'power2.in' });
            gsap.to(modalRef.current, {
                opacity: 0, duration: 0.4, delay: 0.1, ease: 'power2.in', onComplete: () => {
                    gsap.set(modalRef.current, { display: 'none' });
                    document.body.style.overflow = 'auto';
                }
            });
        }
    }, [isOpen]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setSelectedFileName(file.name);
        }
    };

    const nextStep = () => setStep(s => Math.min(s + 1, 7));
    const prevStep = () => setStep(s => Math.max(s - 1, 1));

    return (
        <div ref={modalRef} className="fixed inset-0 z-[100] hidden items-center justify-center p-4 bg-black/95 backdrop-blur-2xl opacity-0">
            <div ref={contentRef} className="relative w-full max-w-5xl max-h-[94vh] bg-[#050507] border border-white/5 rounded-[3rem] overflow-hidden shadow-[0_0_120px_rgba(37,99,235,0.1)] flex flex-col">

                {/* Header */}
                <div className="p-10 border-b border-white/5 bg-gradient-to-r from-blue-900/10 via-transparent to-purple-900/10 flex justify-between items-center">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse shadow-[0_0_10px_rgba(239,68,68,0.5)]"></div>
                            <span className="text-[10px] uppercase tracking-[0.4em] font-black text-red-500/80">Restricted Entry Selection</span>
                        </div>
                        <h2 className="font-display text-3xl md:text-5xl font-medium text-white tracking-tight">EternaSense AI <span className="opacity-40 font-light italic">Incubator</span></h2>
                        <p className="text-eterna-muted text-sm mt-3 tracking-widest uppercase opacity-70">Application Phase {step} / 7 • System Status: Active</p>
                    </div>
                    <button onClick={onClose} className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-all hover:rotate-90 group">
                        <iconify-icon icon="solar:close-circle-linear" width="32" className="text-white/40 group-hover:text-white transition-colors"></iconify-icon>
                    </button>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-12 custom-scrollbar">

                    {step === 1 && (
                        <div className="space-y-12 animate-in fade-in slide-in-from-bottom-6 duration-700">
                            <div className="bg-white/[0.02] border border-white/5 rounded-[2.5rem] p-10 relative overflow-hidden group">
                                <div className="absolute top-0 right-0 p-6 opacity-[0.03] group-hover:opacity-10 transition-opacity">
                                    <iconify-icon icon="solar:shield-warning-bold" width="120"></iconify-icon>
                                </div>
                                <h4 className="font-display text-white text-xl mb-6 flex items-center gap-3 tracking-widest uppercase">
                                    <iconify-icon icon="solar:danger-bold" className="text-red-500"></iconify-icon>
                                    Technical Standards
                                </h4>
                                <p className="text-eterna-muted leading-relaxed text-lg italic font-light">
                                    "EternaSense AI is a startup made by high schoolers hiring high school students. We are looking for the 1% of student innovators capable of maintaining complex, deployed systems. Short-form answers indicate a lack of depth and will result in immediate system filtration. Your written application is the first stage of our technical assessment—treat it as your primary diagnostic."
                                </p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                <div className="space-y-4">
                                    <label className="text-[10px] uppercase tracking-[0.4em] text-white/30 font-bold pl-1 block">Full Candidate Name</label>
                                    <input type="text" name="fullName" value={formData.fullName} onChange={handleInputChange} placeholder="Ex: SEBASTIAN CHEN"
                                        className="w-full bg-white/[0.03] border border-white/10 rounded-2xl px-6 py-5 text-white focus:outline-none focus:border-blue-500 transition-all font-medium" />
                                </div>
                                <div className="space-y-4">
                                    <label className="text-[10px] uppercase tracking-[0.4em] text-white/30 font-bold pl-1 block">Grade Level</label>
                                    <input type="text" name="gradeLevel" value={formData.gradeLevel} onChange={handleInputChange} placeholder="Ex: 11TH GRADE"
                                        className="w-full bg-white/[0.03] border border-white/10 rounded-2xl px-6 py-5 text-white focus:outline-none focus:border-blue-500 transition-all font-medium" />
                                </div>
                                <div className="space-y-4">
                                    <label className="text-[10px] uppercase tracking-[0.4em] text-white/30 font-bold pl-1 block">Academic Base</label>
                                    <input type="text" name="school" value={formData.school} onChange={handleInputChange} placeholder="HIGH SCHOOL NAME"
                                        className="w-full bg-white/[0.03] border border-white/10 rounded-2xl px-6 py-5 text-white focus:outline-none focus:border-blue-500 transition-all font-medium" />
                                </div>
                                <div className="space-y-4">
                                    <label className="text-[10px] uppercase tracking-[0.4em] text-white/30 font-bold pl-1 block">System Email</label>
                                    <input type="email" name="email" value={formData.email} onChange={handleInputChange} placeholder="OPERATOR@ETERNASENSE.AI"
                                        className="w-full bg-white/[0.03] border border-white/10 rounded-2xl px-6 py-5 text-white focus:outline-none focus:border-blue-500 transition-all font-medium" />
                                </div>
                            </div>
                        </div>
                    )}

                    {step === 2 && (
                        <div className="space-y-10 animate-in fade-in duration-500">
                            <h3 className="font-display text-2xl text-white tracking-[0.3em] uppercase">Deployment Track</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                {roles.map(role => (
                                    <div key={role.id}
                                        onClick={() => setFormData(p => ({ ...p, selectedRole: role.id }))}
                                        className={`p-8 rounded-[2rem] border-2 transition-all cursor-pointer group flex flex-col justify-between ${formData.selectedRole === role.id ? 'bg-blue-600/[0.05] border-blue-500 shadow-[0_10px_30px_rgba(37,99,235,0.15)]' : 'bg-white/[0.02] border-white/5 opacity-50 hover:opacity-100 hover:border-white/20'}`}>
                                        <div>
                                            <div className="flex justify-between items-start mb-4">
                                                <h4 className={`text-xs tracking-widest uppercase transition-colors ${formData.selectedRole === role.id ? 'text-blue-400' : 'text-white'}`}>{role.title}</h4>
                                                <div className="w-6 h-6 rounded-full border border-white/10 flex items-center justify-center transition-all group-hover:border-blue-500/50">
                                                    {formData.selectedRole === role.id && <div className="w-3 h-3 rounded-full bg-blue-500 shadow-[0_0_15px_rgba(37,99,235,1)]"></div>}
                                                </div>
                                            </div>
                                            <p className="text-[11px] text-eterna-muted leading-relaxed line-clamp-3 mb-6 font-light">{role.desc}</p>
                                        </div>
                                        <div className="flex items-center justify-between mt-auto pt-5 border-t border-white/5">
                                            <span className="text-[9px] font-black uppercase tracking-[0.2em] text-white/20">{role.commitment}</span>
                                            <span className="text-[9px] font-black uppercase tracking-[0.2em] text-blue-500/60">{role.positions}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="space-y-5 pt-8">
                                <label className="text-[10px] uppercase tracking-[0.4em] text-white/30 font-bold pl-1 block">Prerequisite Fit & Role Mastery (200-400 Words)</label>
                                <p className="text-xs text-white/20 mb-2 px-1 italic">Provide an exhaustive breakdown of why your technical history and temperament make you the absolute best choice. Detail how your skills precisely align with the responsibilities.</p>
                                <textarea name="roleReason" value={formData.roleReason} onChange={handleInputChange} rows={10} placeholder="EXHAUSTIVE TECHNICAL JUSTIFICATION REQUIRED..."
                                    className="w-full bg-white/[0.03] border border-white/10 rounded-3xl px-8 py-7 text-white focus:outline-none focus:border-blue-500 transition-all resize-none text-sm leading-relaxed font-light"></textarea>
                            </div>
                        </div>
                    )}

                    {step === 3 && (
                        <div className="space-y-10 animate-in fade-in duration-500">
                            <h3 className="font-display text-2xl text-white tracking-[0.3em] uppercase">Skill Inventory</h3>
                            <div className="space-y-10">
                                <div className="space-y-5">
                                    <label className="text-[10px] uppercase tracking-[0.4em] text-white/30 font-bold pl-1 block text-glow">Skillset Matrix</label>
                                    <p className="text-[11px] text-white/20 mb-4 px-1 leading-relaxed">List every specific technical tool, language, or methodology you have mastered. Quantify your experience level for each.</p>
                                    <textarea name="topSkills" value={formData.topSkills} onChange={handleInputChange} rows={5} placeholder="EX: REACT [L3/3Y], PYTORCH [L2/1Y], FIGMA [L4/4Y]..."
                                        className="w-full bg-white/[0.03] border border-white/10 rounded-3xl px-8 py-7 text-white focus:outline-none focus:border-blue-500 transition-all resize-none text-sm leading-relaxed font-mono uppercase tracking-widest placeholder:opacity-20"></textarea>
                                </div>
                                <div className="space-y-5">
                                    <label className="text-[10px] uppercase tracking-[0.4em] text-white/30 font-bold pl-1 block text-glow">Proof of Mastery</label>
                                    <p className="text-[11px] text-white/20 mb-4 px-1 leading-relaxed">Describe a high-stakes scenario where you utilized your technical skills to overcome a system failure or project block. We need to see raw troubleshooting capability.</p>
                                    <textarea name="skillMatrix" value={formData.skillMatrix} onChange={handleInputChange} rows={10}
                                        className="w-full bg-white/[0.03] border border-white/10 rounded-3xl px-8 py-7 text-white focus:outline-none focus:border-blue-500 transition-all resize-none text-sm leading-relaxed font-light"></textarea>
                                </div>
                            </div>
                        </div>
                    )}

                    {step === 4 && (
                        <div className="space-y-12 animate-in fade-in duration-500">
                            <div className="flex items-center gap-6 border-l-8 border-blue-500 pl-8">
                                <h3 className="font-display text-3xl text-white tracking-[0.4em] uppercase leading-none pb-1">Mission & Tech</h3>
                                <div className="px-4 py-2 bg-blue-500/10 rounded-full text-[9px] font-black text-blue-400 uppercase tracking-[0.5em] shadow-[0_0_20px_rgba(37,99,235,0.1)]">CORE ALIGNMENT</div>
                            </div>
                            <div className="space-y-12">
                                <div className="space-y-6">
                                    <label className="text-xs font-bold text-white/60 block tracking-[0.2em] uppercase">1. Why EternaSense AI?</label>
                                    <p className="text-xs text-white/20 px-1 leading-relaxed italic">Why do you want to build assistive AI tools for people with disabilities or those who need extra support?</p>
                                    <textarea name="question1" value={formData.question1} onChange={handleInputChange} rows={6}
                                        className="w-full bg-white/[0.03] border border-white/10 rounded-3xl px-8 py-7 text-white focus:outline-none focus:border-blue-500 transition-all resize-none text-sm leading-relaxed font-light"></textarea>
                                </div>
                                <div className="space-y-6">
                                    <label className="text-xs font-bold text-white/60 block tracking-[0.2em] uppercase">2. Group Work & Continuity</label>
                                    <p className="text-xs text-white/20 px-1 leading-relaxed italic">How do you make sure the code or designs you create are easy for the next person to pick up and understand?</p>
                                    <textarea name="question2" value={formData.question2} onChange={handleInputChange} rows={6}
                                        className="w-full bg-white/[0.03] border border-white/10 rounded-3xl px-8 py-7 text-white focus:outline-none focus:border-blue-500 transition-all resize-none text-sm leading-relaxed font-light"></textarea>
                                </div>
                                <div className="space-y-6">
                                    <label className="text-xs font-bold text-white/60 block tracking-[0.2em] uppercase">3. Your Strongest Skill</label>
                                    <p className="text-xs text-white/20 px-1 leading-relaxed italic">What is the one technical skill or creative talent you are most confident in?</p>
                                    <textarea name="uniqueEdge" value={formData.uniqueEdge} onChange={handleInputChange} rows={6}
                                        className="w-full bg-white/[0.03] border border-white/10 rounded-3xl px-8 py-7 text-white focus:outline-none focus:border-blue-500 transition-all resize-none text-sm leading-relaxed font-light"></textarea>
                                </div>
                                <div className="space-y-6">
                                    <label className="text-xs font-bold text-white/60 block tracking-[0.2em] uppercase">4. Problem Solving</label>
                                    <p className="text-xs text-white/20 px-1 leading-relaxed italic">Tell us about the hardest technical or design problem you've ever faced. How did you figure it out?</p>
                                    <textarea name="question4" value={formData.question4} onChange={handleInputChange} rows={6}
                                        className="w-full bg-white/[0.03] border border-white/10 rounded-3xl px-8 py-7 text-white focus:outline-none focus:border-blue-500 transition-all resize-none text-sm leading-relaxed font-light"></textarea>
                                </div>
                            </div>
                        </div>
                    )}

                    {step === 5 && (
                        <div className="space-y-12 animate-in fade-in duration-500">
                            <h3 className="font-display text-2xl text-white tracking-[0.3em] uppercase">Artifact Upload</h3>
                            <div className="space-y-10">
                                <div className="space-y-6">
                                    <label className="text-[10px] uppercase tracking-[0.4em] text-white/30 font-bold pl-1 block">Extracurricular Inventory</label>
                                    <p className="text-xs text-white/20 mb-3 px-1 leading-relaxed italic">List every active commitment. Include Role, Time, and specific skill mastered. Do not omit anything.</p>
                                    <textarea name="fullPortfolio" value={formData.fullPortfolio} onChange={handleInputChange} rows={12} placeholder="Sytematically list all active involvements..."
                                        className="w-full bg-white/[0.03] border border-white/10 rounded-[2.5rem] px-8 py-8 text-white focus:outline-none focus:border-blue-500 transition-all resize-none text-sm leading-relaxed font-light"></textarea>
                                </div>
                                <div className="space-y-6">
                                    <label className="text-[10px] uppercase tracking-[0.4em] text-white/30 font-bold pl-1 block">Primary Resume (PDF/DOC/DOCX)</label>
                                    <div className="group relative">
                                        <input type="file" ref={fileInputRef} onChange={handleFileChange} accept=".pdf,.doc,.docx" className="hidden" />
                                        <div onClick={() => fileInputRef.current?.click()}
                                            className={`w-full py-12 px-8 border-2 border-dashed rounded-[2.5rem] flex flex-col items-center justify-center gap-4 cursor-pointer transition-all duration-500 ${selectedFileName ? 'border-blue-500 bg-blue-500/5' : 'border-white/10 hover:border-blue-500/50 hover:bg-white/[0.02]'}`}>
                                            <div className={`w-16 h-16 rounded-full flex items-center justify-center transition-all duration-500 ${selectedFileName ? 'bg-blue-500 text-white' : 'bg-white/5 text-white/20'}`}>
                                                <iconify-icon icon={selectedFileName ? "solar:document-check-bold" : "solar:upload-minimalistic-bold"} width="32"></iconify-icon>
                                            </div>
                                            <p className={`text-[10px] tracking-[0.2em] font-black uppercase ${selectedFileName ? 'text-blue-400' : 'text-white/40'}`}>
                                                {selectedFileName ? selectedFileName : "Select Professional Artifact"}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="pt-6">
                                        <label className="text-[10px] uppercase tracking-[0.4em] text-white/30 font-bold pl-1 block mb-4">Text-Version CV (System Scan)</label>
                                        <textarea name="resumeText" value={formData.resumeText} onChange={handleInputChange} rows={10} placeholder="PASTE FULL TEXT RESUME HERE..."
                                            className="w-full bg-white/[0.03] border border-white/10 rounded-[2.5rem] px-8 py-8 text-white focus:outline-none focus:border-blue-500 transition-all resize-none text-sm leading-relaxed font-light"></textarea>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {step === 6 && (
                        <div className="space-y-12 animate-in fade-in duration-500">
                            <div className="flex items-center gap-6 border-l-8 border-purple-500 pl-8">
                                <h3 className="font-display text-3xl text-white tracking-[0.4em] uppercase leading-none pb-1">Personality Matrix</h3>
                                <div className="px-4 py-2 bg-purple-500/10 rounded-full text-[9px] font-black text-purple-400 uppercase tracking-[0.5em] shadow-[0_0_20px_rgba(168,85,247,0.1)]">INSIGHT MODE</div>
                            </div>
                            <div className="space-y-12">
                                <div className="space-y-6">
                                    <label className="text-xs font-bold text-white/60 block tracking-[0.2em] uppercase">I. The Wrong Perception</label>
                                    <p className="text-xs text-white/20 px-1 leading-relaxed italic">What is one thing people almost always get wrong about you when they first meet you?</p>
                                    <textarea name="personalityQ1" value={formData.personalityQ1} onChange={handleInputChange} rows={6}
                                        className="w-full bg-white/[0.03] border border-white/10 rounded-3xl px-8 py-7 text-white focus:outline-none focus:border-purple-500 transition-all resize-none text-sm leading-relaxed font-light"></textarea>
                                </div>
                                <div className="space-y-6">
                                    <label className="text-xs font-bold text-white/60 block tracking-[0.2em] uppercase">II. The Realization</label>
                                    <p className="text-xs text-white/20 px-1 leading-relaxed italic">Tell us about a time you were sure you were right, but then found out you were wrong. How did you react?</p>
                                    <textarea name="personalityQ2" value={formData.personalityQ2} onChange={handleInputChange} rows={6}
                                        className="w-full bg-white/[0.03] border border-white/10 rounded-3xl px-8 py-7 text-white focus:outline-none focus:border-purple-500 transition-all resize-none text-sm leading-relaxed font-light"></textarea>
                                </div>
                                <div className="space-y-6">
                                    <label className="text-xs font-bold text-white/60 block tracking-[0.2em] uppercase">III. Your Perfect Space</label>
                                    <p className="text-xs text-white/20 px-1 leading-relaxed italic">If you could design your ideal work environment, what would it look like and why?</p>
                                    <textarea name="personalityQ4" value={formData.personalityQ4} onChange={handleInputChange} rows={6}
                                        className="w-full bg-white/[0.03] border border-white/10 rounded-3xl px-8 py-7 text-white focus:outline-none focus:border-purple-500 transition-all resize-none text-sm leading-relaxed font-light"></textarea>
                                </div>
                                <div className="space-y-6">
                                    <label className="text-xs font-bold text-white/60 block tracking-[0.2em] uppercase">IV. Future Curiosity</label>
                                    <p className="text-xs text-white/20 px-1 leading-relaxed italic">If you had 10 extra hours a week to learn one new thing, what would it be and why?</p>
                                    <textarea name="personalityQ5" value={formData.personalityQ5} onChange={handleInputChange} rows={6}
                                        className="w-full bg-white/[0.03] border border-white/10 rounded-3xl px-8 py-7 text-white focus:outline-none focus:border-purple-500 transition-all resize-none text-sm leading-relaxed font-light"></textarea>
                                </div>
                                <div className="space-y-6">
                                    <label className="text-xs font-bold text-white/60 block tracking-[0.2em] uppercase">V. The Unexpected Difficulty</label>
                                    <p className="text-xs text-white/20 px-1 leading-relaxed italic">What is something most people find easy, but you find surprisingly hard?</p>
                                    <textarea name="personalityQ3" value={formData.personalityQ3} onChange={handleInputChange} rows={6}
                                        className="w-full bg-white/[0.03] border border-white/10 rounded-3xl px-8 py-7 text-white focus:outline-none focus:border-purple-500 transition-all resize-none text-sm leading-relaxed font-light"></textarea>
                                </div>
                            </div>
                        </div>
                    )}

                    {step === 7 && (
                        <div className="space-y-12 animate-in fade-in duration-500">
                            <h3 className="font-display text-3xl text-white tracking-[0.3em] uppercase text-center">Final Transmission</h3>
                            <div className="space-y-12 max-w-3xl mx-auto">
                                <div className="bg-white/[0.02] border border-white/5 rounded-[2.5rem] p-10 text-center">
                                    <iconify-icon icon="solar:letter-bold" width="64" className="text-blue-500 mb-6 opacity-40"></iconify-icon>
                                    <h4 className="font-display text-2xl text-white mb-4 uppercase tracking-[0.2em]">We will reach out.</h4>
                                    <p className="text-eterna-muted leading-relaxed font-light">
                                        Our recruitment board will review your application. If selected for the next phase, we will contact you directly via your provided system email to coordinate a technical interview.
                                    </p>
                                </div>
                                <div className="space-y-6">
                                    <label className="text-[10px] uppercase tracking-[0.4em] text-white/30 font-black block mb-4 border-b border-white/5 pb-2">One Last Thought</label>
                                    <p className="text-[11px] text-white/20 mb-6 px-1 leading-relaxed italic border-l-2 border-blue-500/30 pl-4">"If you were interviewed today, what is the single most important thing the board should know about you that isn't written on this application?"</p>
                                    <textarea name="interviewPrep" value={formData.interviewPrep} onChange={handleInputChange} rows={5} placeholder="SHARE SOMETHING PERSONAL OR UNIQUE..."
                                        className="w-full bg-white/[0.03] border-2 border-white/10 rounded-[2.5rem] px-10 py-8 text-white focus:outline-none focus:border-blue-500 transition-all resize-none text-sm font-medium italic"></textarea>
                                </div>
                                <div className="pt-10 text-center">
                                    <button className="gradient-button px-20 py-7 text-2xl relative group">
                                        <span className="absolute inset-0 bg-blue-500 blur-3xl opacity-20 transition-opacity rounded-full"></span>
                                        <span className="gradient-text font-black uppercase tracking-[0.5em] relative z-10 text-lg">Final Submission</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}

                </div>

                {/* Footer Controls */}
                <div className="p-10 border-t border-white/5 flex justify-between items-center bg-black/80 relative z-20">
                    <button onClick={prevStep}
                        disabled={step === 1}
                        className={`flex items-center gap-4 text-[10px] font-black uppercase tracking-[0.4em] transition-all ${step === 1 ? 'opacity-0 cursor-default' : 'text-white/30 hover:text-white hover:-translate-x-2'}`}>
                        <iconify-icon icon="solar:alt-arrow-left-linear" width="24"></iconify-icon>
                        Previous
                    </button>
                    <div className="flex gap-4">
                        {[1, 2, 3, 4, 5, 6, 7].map(i => (
                            <div key={i} className={`h-2 rounded-full transition-all duration-700 ${step === i ? 'w-16 bg-blue-500 shadow-[0_0_20px_rgba(37,99,235,0.6)]' : 'w-4 bg-white/10'}`}></div>
                        ))}
                    </div>
                    <button onClick={nextStep}
                        disabled={step === 7}
                        className={`flex items-center gap-4 text-[10px] font-black uppercase tracking-[0.4em] transition-all ${step === 7 ? 'opacity-0 cursor-default' : 'text-blue-400 hover:text-blue-100 hover:translate-x-2'}`}>
                        {step === 6 ? 'Review' : 'Transmit'}
                        <iconify-icon icon="solar:alt-arrow-right-linear" width="24"></iconify-icon>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ApplicationModal;
