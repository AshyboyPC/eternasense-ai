import React, { forwardRef } from 'react';

const Visualization = forwardRef<HTMLDivElement>((_, ref) => {
    return (
        <div id="vis-container" ref={ref}
            className="fixed inset-0 z-0 flex items-center justify-center pointer-events-none opacity-100 transition-opacity duration-1000">
            <div className="relative w-full h-full flex items-center justify-center">
                <img id="img-a" src="/assets for scroll animation/IMG-A.png" alt="Full body human"
                    className="absolute max-w-[800px] max-h-[90vh] object-contain opacity-0" style={{ display: 'none' }} />
                <img id="img-b" src="/assets for scroll animation/IMG-B.png" alt="Neural face"
                    className="absolute max-w-[500px] max-h-[80vh] object-contain opacity-0" style={{ display: 'none' }} />
                <img id="img-c" src="/assets for scroll animation/IMG-C.png" alt="Sensory halo"
                    className="absolute max-w-[500px] max-h-[80vh] object-contain opacity-0"
                    style={{ display: 'none', background: 'transparent' }} />
                <img id="img-d" src="/assets for scroll animation/IMG-D.png" alt="Side profile"
                    className="absolute max-w-[500px] max-h-[80vh] object-contain opacity-0" style={{ display: 'none' }} />
                <img id="img-e" src="/assets for scroll animation/IMG-E.png" alt="Brain layers"
                    className="absolute max-w-[500px] max-h-[80vh] object-contain opacity-0" style={{ display: 'none' }} />
                <img id="img-f" src="/assets for scroll animation/IMG-F.png" alt="Spine"
                    className="absolute max-w-[500px] max-h-[80vh] object-contain opacity-0" style={{ display: 'none' }} />
                <img id="img-g" src="/assets for scroll animation/IMG-G.png" alt="Chest core"
                    className="absolute max-w-[500px] max-h-[80vh] object-contain opacity-0" style={{ display: 'none' }} />
                <img id="img-h" src="/assets for scroll animation/IMG-H.png" alt="Arms and hands"
                    className="absolute max-w-[500px] max-h-[80vh] object-contain opacity-0" style={{ display: 'none' }} />
                <img id="img-i" src="/assets for scroll animation/Upper_Torso_Internal_Energy_Field.png" alt="Energy Field"
                    className="absolute max-w-[600px] max-h-[85vh] object-contain opacity-0" style={{ display: 'none' }} />
                <img id="img-j" src="/assets for scroll animation/Lower_Face_Throat_Signal_Field_No_Circuits.png" alt="Communication Field"
                    className="absolute max-w-[600px] max-h-[85vh] object-contain opacity-0" style={{ display: 'none' }} />
            </div>
        </div>
    );
});

Visualization.displayName = 'Visualization';

export default Visualization;
