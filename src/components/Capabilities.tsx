import React from 'react';

const Capabilities: React.FC = () => {
    return (
        <div id="capabilities" className="relative z-10">
            <div className="h-[20vh]"></div>

            {/* 1. Neurodevelopmental */}
            <section
                className="min-h-screen flex items-center justify-start md:justify-end px-6 md:px-24 py-24 capability-section"
                data-state="neuro">
                <div
                    className="glass-card p-8 md:p-12 rounded-3xl max-w-lg w-full transform transition-all duration-700 hover:border-white/20">
                    <div className="flex items-center gap-3 mb-6 text-blue-300">
                        <iconify-icon icon="solar:brain-linear" width="24"></iconify-icon>
                        <span className="text-xs font-semibold tracking-wider uppercase">Neurodevelopmental conditions</span>
                    </div>
                    <h2 className="font-display text-3xl md:text-4xl font-medium tracking-tight mb-4">Attention & Social Core</h2>
                    <p className="text-eterna-muted leading-relaxed mb-8">
                        Addressing differences in social communication, repetitive behaviors, and attention regulation.
                    </p>
                    <div className="flex flex-wrap gap-2">
                        {["Autism Spectrum Disorder", "ADHD", "Attention Regulation", "Social Communication Differences", "Developmental Coordination"].map((tag) => (
                            <span key={tag} className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-white/60">{tag}</span>
                        ))}
                    </div>
                </div>
            </section>

            {/* 2. Learning & Language */}
            <section className="min-h-screen flex items-center justify-start px-6 md:px-24 py-24 capability-section"
                data-state="learning">
                <div className="glass-card p-8 md:p-12 rounded-3xl max-w-lg w-full">
                    <div className="flex items-center gap-3 mb-6 text-purple-300">
                        <iconify-icon icon="solar:text-square-linear" width="24"></iconify-icon>
                        <span className="text-xs font-semibold tracking-wider uppercase">Learning & Language-Based</span>
                    </div>
                    <h2 className="font-display text-3xl md:text-4xl font-medium tracking-tight mb-4">Processing & Logic</h2>
                    <p className="text-eterna-muted leading-relaxed mb-8">
                        Supporting barriers in decoding, comprehending, or articulating symbolic information.
                    </p>
                    <div className="flex flex-wrap gap-2">
                        {["Dyslexia", "Dysgraphia", "Dyscalculia", "Receptive Language", "Expressive Language", "Auditory Processing"].map((tag) => (
                            <span key={tag} className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-white/60">{tag}</span>
                        ))}
                    </div>
                </div>
            </section>

            {/* 3. Sensory Impairments */}
            <section
                className="min-h-screen flex items-center justify-start md:justify-end px-6 md:px-24 py-24 capability-section"
                data-state="sensory">
                <div className="glass-card p-8 md:p-12 rounded-3xl max-w-lg w-full">
                    <div className="flex items-center gap-3 mb-6 text-amber-300">
                        <iconify-icon icon="solar:eye-linear" width="24"></iconify-icon>
                        <span className="text-xs font-semibold tracking-wider uppercase">Sensory Impairments</span>
                    </div>
                    <h2 className="font-display text-3xl md:text-4xl font-medium tracking-tight mb-4">Input & Reception</h2>
                    <p className="text-eterna-muted leading-relaxed mb-8">
                        Adaptive systems for atypical reception of visual, auditory, or tactile stimuli.
                    </p>
                    <div className="flex flex-wrap gap-2">
                        {["Vision Impairment", "Hearing Impairment", "Sensory Overload", "Photophobia", "Tactile Sensitivity"].map((tag) => (
                            <span key={tag} className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-white/60">{tag}</span>
                        ))}
                    </div>
                </div>
            </section>

            {/* 4. Cognitive & Memory */}
            <section className="min-h-screen flex items-center justify-start px-6 md:px-24 py-24 capability-section"
                data-state="cognitive">
                <div className="glass-card p-8 md:p-12 rounded-3xl max-w-lg w-full">
                    <div className="flex items-center gap-3 mb-6 text-indigo-300">
                        <iconify-icon icon="solar:layers-minimalistic-linear" width="24"></iconify-icon>
                        <span className="text-xs font-semibold tracking-wider uppercase">Cognitive & Memory Challenges</span>
                    </div>
                    <h2 className="font-display text-3xl md:text-4xl font-medium tracking-tight mb-4">Recall & Persistence</h2>
                    <p className="text-eterna-muted leading-relaxed mb-8">
                        Mitigating deficits in recall, information processing, and mental retention.
                    </p>
                    <div className="flex flex-wrap gap-2">
                        {["Mild Cognitive Impairment", "Short-Term Memory", "Amnestic Support", "Recall Scaffolding"].map((tag) => (
                            <span key={tag} className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-white/60">{tag}</span>
                        ))}
                    </div>
                </div>
            </section>

            {/* 5. Mental Health Support */}
            <section
                className="min-h-screen flex items-center justify-start md:justify-end px-6 md:px-24 py-24 capability-section"
                data-state="mental">
                <div className="glass-card p-8 md:p-12 rounded-3xl max-w-lg w-full">
                    <div className="flex items-center gap-3 mb-6 text-emerald-300">
                        <iconify-icon icon="solar:heart-pulse-linear" width="24"></iconify-icon>
                        <span className="text-xs font-semibold tracking-wider uppercase">Mental Health-Related Support</span>
                    </div>
                    <h2 className="font-display text-3xl md:text-4xl font-medium tracking-tight mb-4">Non-Clinical Regulation</h2>
                    <p className="text-eterna-muted leading-relaxed mb-8">
                        Support-level interventions for situatonal challenges impacting daily routines.
                    </p>
                    <div className="flex flex-wrap gap-2">
                        {["Anxiety Support", "PTSD Environment Support", "Hypervigilance Mitigation", "Regulation Aids"].map((tag) => (
                            <span key={tag} className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-white/60">{tag}</span>
                        ))}
                    </div>
                </div>
            </section>

            {/* 6. Neurological Injury */}
            <section className="min-h-screen flex items-center justify-start px-6 md:px-24 py-24 capability-section"
                data-state="neuro-injury">
                <div className="glass-card p-8 md:p-12 rounded-3xl max-w-lg w-full">
                    <div className="flex items-center gap-3 mb-6 text-cyan-300">
                        <iconify-icon icon="solar:health-linear" width="24"></iconify-icon>
                        <span className="text-xs font-semibold tracking-wider uppercase">Neurological Injury Recovery</span>
                    </div>
                    <h2 className="font-display text-3xl md:text-4xl font-medium tracking-tight mb-4">Post-Injury Scaffolding</h2>
                    <p className="text-eterna-muted leading-relaxed mb-8">
                        Supportive adaptations for cognitive fog and movement challenges during rehabilitation.
                    </p>
                    <div className="flex flex-wrap gap-2">
                        {["Traumatic Brain Injury", "Stroke Recovery", "Post-Concussion Syndrome", "Cognitive Fog"].map((tag) => (
                            <span key={tag} className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-white/60">{tag}</span>
                        ))}
                    </div>
                </div>
            </section>

            {/* 7. Motor & Physical */}
            <section
                className="min-h-screen flex items-center justify-start md:justify-end px-6 md:px-24 py-24 capability-section"
                data-state="motor">
                <div className="glass-card p-8 md:p-12 rounded-3xl max-w-lg w-full">
                    <div className="flex items-center gap-3 mb-6 text-rose-300">
                        <iconify-icon icon="solar:hand-stars-linear" width="24"></iconify-icon>
                        <span className="text-xs font-semibold tracking-wider uppercase">Motor & Physical Limitations</span>
                    </div>
                    <h2 className="font-display text-3xl md:text-4xl font-medium tracking-tight mb-4">Interaction Access</h2>
                    <p className="text-eterna-muted leading-relaxed mb-8">
                        Reducing barriers in physical interaction through simplified pathways and alternative inputs.
                    </p>
                    <div className="flex flex-wrap gap-2">
                        {["Dyspraxia", "Fine Motor Impairment", "Tremors", "Hand Mobility", "Interaction Fatigue"].map((tag) => (
                            <span key={tag} className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-white/60">{tag}</span>
                        ))}
                    </div>
                </div>
            </section>

            {/* 8. Chronic & Energy-Limiting */}
            <section className="min-h-screen flex items-center justify-start px-6 md:px-24 py-24 capability-section"
                data-state="chronic">
                <div className="glass-card p-8 md:p-12 rounded-3xl max-w-lg w-full">
                    <div className="flex items-center gap-3 mb-6 text-orange-300">
                        <iconify-icon icon="solar:battery-charge-minimalistic-linear" width="24"></iconify-icon>
                        <span className="text-xs font-semibold tracking-wider uppercase">Chronic & Energy-Limiting</span>
                    </div>
                    <h2 className="font-display text-3xl md:text-4xl font-medium tracking-tight mb-4">Fatigue Management</h2>
                    <p className="text-eterna-muted leading-relaxed mb-8">
                        Assisting with profound exhaustion and cognitive hurdles impacting daily focus and routine.
                    </p>
                    <div className="flex flex-wrap gap-2">
                        {["Chronic Fatigue Syndrome", "Brain Fog", "Energy Regulation", "Persistent Exhaustion"].map((tag) => (
                            <span key={tag} className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-white/60">{tag}</span>
                        ))}
                    </div>
                </div>
            </section>

            {/* 9. Communication & Interaction */}
            <section
                className="min-h-screen flex items-center justify-start md:justify-end px-6 md:px-24 py-24 capability-section"
                data-state="communication">
                <div className="glass-card p-8 md:p-12 rounded-3xl max-w-lg w-full">
                    <div className="flex items-center gap-3 mb-6 text-indigo-200">
                        <iconify-icon icon="solar:chat-round-dots-linear" width="24"></iconify-icon>
                        <span className="text-xs font-semibold tracking-wider uppercase">Communication Barriers</span>
                    </div>
                    <h2 className="font-display text-3xl md:text-4xl font-medium tracking-tight mb-4">Intent Translation</h2>
                    <p className="text-eterna-muted leading-relaxed mb-8">
                        Addressing difficulties in expressing or interpreting social and functional cues.
                    </p>
                    <div className="flex flex-wrap gap-2">
                        {["Social Communication", "Selective Mutism", "Aphasia", "Nonverbal Expression"].map((tag) => (
                            <span key={tag} className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-white/60">{tag}</span>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Capabilities;
