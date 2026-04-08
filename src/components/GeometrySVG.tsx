import React from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface GeometrySVGProps {
  step: number;
}

export const GeometrySVG: React.FC<GeometrySVGProps> = ({ step }) => {
  // Coordinates based on calculation
  // Scale factor: 40 pixels per unit
  // Offset: x by 50, y by 50
  const A = { x: 50, y: 50 };
  const E = { x: 170, y: 50 };
  const D = { x: 250, y: 50 };
  const G = { x: 490, y: 50 };
  const B = { x: 170, y: 210 };
  const C = { x: 370, y: 210 };
  const F = { x: 315.45, y: 137.27 };
  const P = { x: 290, y: 50 };

  // Helper to format points for polygon
  const pts = (...points: {x: number, y: number}[]) => points.map(p => `${p.x},${p.y}`).join(' ');

  return (
    <div className="w-full h-full flex items-start pt-8 justify-center relative">
      <svg viewBox="0 0 550 300" className="w-full max-w-lg drop-shadow-sm">
        {/* Base Rhombus ABCD */}
        <polygon points={pts(A, B, C, D)} fill="none" stroke="#334155" strokeWidth="2" strokeLinejoin="round" />
        
        {/* Base Lines */}
        <line x1={A.x} y1={A.y} x2={G.x} y2={G.y} stroke="#334155" strokeWidth="2" />
        <line x1={B.x} y1={B.y} x2={E.x} y2={E.y} stroke="#334155" strokeWidth="2" />
        <line x1={B.x} y1={B.y} x2={G.x} y2={G.y} stroke="#334155" strokeWidth="2" />
        
        {/* Step 1: Highlight Angles */}
        <AnimatePresence>
          {step >= 0 && (
            <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              {/* Angle ABC */}
              <path d={`M 190 210 A 20 20 0 0 1 182 194`} fill="none" stroke="#ef4444" strokeWidth="2" />
              {/* Angle EBF */}
              <path d={`M 170 180 A 30 30 0 0 0 183.4 183.4`} fill="none" stroke="#3b82f6" strokeWidth="2" />
            </motion.g>
          )}
        </AnimatePresence>

        {/* Step 2: Construct Symmetry (P) */}
        <AnimatePresence>
          {step >= 1 && (
            <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <motion.line x1={B.x} y1={B.y} x2={P.x} y2={P.y} stroke="#10b981" strokeWidth="2" strokeDasharray="5,5" 
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1 }} />
              <motion.polygon points={pts(A, B, E)} fill="rgba(59, 130, 246, 0.1)" />
              <motion.polygon points={pts(P, B, E)} fill="rgba(16, 185, 129, 0.1)" />
            </motion.g>
          )}
        </AnimatePresence>

        {/* Step 3: Second Congruence */}
        <AnimatePresence>
          {step >= 2 && (
            <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <motion.line x1={P.x} y1={P.y} x2={F.x} y2={F.y} stroke="#10b981" strokeWidth="2" strokeDasharray="5,5"
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1 }} />
              <motion.polygon points={pts(P, B, F)} fill="rgba(16, 185, 129, 0.1)" />
              <motion.polygon points={pts(C, B, F)} fill="rgba(239, 68, 68, 0.1)" />
            </motion.g>
          )}
        </AnimatePresence>

        {/* Step 4: Isosceles Triangle */}
        <AnimatePresence>
          {step >= 3 && (
            <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <motion.polygon points={pts(P, B, G)} fill="rgba(245, 158, 11, 0.15)" stroke="#f59e0b" strokeWidth="2" strokeLinejoin="round" />
            </motion.g>
          )}
        </AnimatePresence>

        {/* Step 5: Calculate Lengths */}
        <AnimatePresence>
          {step >= 4 && (
            <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <text x={(A.x + P.x)/2} y={A.y - 10} className="font-serif text-sm fill-slate-600 text-center" textAnchor="middle">6</text>
              <text x={(P.x + G.x)/2} y={P.y - 10} className="font-serif text-sm fill-slate-600 text-center" textAnchor="middle">5</text>
              <text x={E.x - 10} y={(E.y + B.y)/2} className="font-serif text-sm fill-slate-600 text-center" textAnchor="middle">4</text>
            </motion.g>
          )}
        </AnimatePresence>

        {/* Step 6: Similar Triangles */}
        <AnimatePresence>
          {step >= 5 && (
            <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <motion.polygon points={pts(D, F, G)} fill="rgba(139, 92, 246, 0.2)" />
              <motion.polygon points={pts(C, F, B)} fill="rgba(139, 92, 246, 0.2)" />
            </motion.g>
          )}
        </AnimatePresence>

        {/* Labels */}
        <text x={A.x - 15} y={A.y - 5} className="font-serif italic text-lg fill-slate-800">A</text>
        <text x={B.x - 15} y={B.y + 15} className="font-serif italic text-lg fill-slate-800">B</text>
        <text x={C.x + 5} y={C.y + 15} className="font-serif italic text-lg fill-slate-800">C</text>
        <text x={D.x - 5} y={D.y - 10} className="font-serif italic text-lg fill-slate-800">D</text>
        <text x={E.x - 5} y={E.y - 10} className="font-serif italic text-lg fill-slate-800">E</text>
        <text x={F.x + 10} y={F.y + 5} className="font-serif italic text-lg fill-slate-800">F</text>
        <text x={G.x + 5} y={G.y - 5} className="font-serif italic text-lg fill-slate-800">G</text>
        
        {step >= 1 && <text x={P.x - 5} y={P.y - 10} className="font-serif italic text-lg fill-emerald-700">P</text>}
      </svg>
    </div>
  );
};
