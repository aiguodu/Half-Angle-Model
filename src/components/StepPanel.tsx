import React from 'react';
import { motion } from 'motion/react';
import { StepData } from '../data/steps';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

interface StepPanelProps {
  steps: StepData[];
  currentStep: number;
}

export const StepPanel: React.FC<StepPanelProps> = ({ steps, currentStep }) => {
  return (
    <div className="w-full h-full bg-slate-50 p-6 overflow-y-auto border-l border-slate-200">
      <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
        解题步骤详解
      </h2>
      <div className="space-y-6 relative">
        {/* Vertical Line */}
        <div className="absolute left-6 top-4 bottom-4 w-0.5 bg-slate-200 z-0" />
        
        {steps.map((step, idx) => {
          const isActive = idx === currentStep;
          const isPast = idx < currentStep;
          
          return (
            <motion.div 
              key={step.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: isActive || isPast ? 1 : 0.4, x: 0 }}
              className={twMerge(
                "relative z-10 flex gap-4 transition-all duration-300",
                isActive ? "scale-100" : "scale-95 opacity-50"
              )}
            >
              <div className={twMerge(
                "w-12 h-12 rounded-full flex items-center justify-center shrink-0 border-4 border-slate-50 transition-colors duration-300",
                isActive ? "bg-blue-500 text-white" : isPast ? "bg-emerald-500 text-white" : "bg-slate-200 text-slate-400"
              )}>
                {step.icon}
              </div>
              <div className="flex-1 pt-2">
                <h3 className={twMerge(
                  "text-lg font-bold mb-1",
                  isActive ? "text-blue-600" : isPast ? "text-slate-700" : "text-slate-400"
                )}>
                  {step.title}
                </h3>
                <p className="text-sm font-medium text-slate-500 mb-2">{step.desc}</p>
                
                {isActive && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    className="bg-white p-4 rounded-lg shadow-sm border border-slate-100 mt-2"
                  >
                    <p className="text-slate-700 whitespace-pre-line leading-relaxed font-serif">
                      {step.detail}
                    </p>
                  </motion.div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
