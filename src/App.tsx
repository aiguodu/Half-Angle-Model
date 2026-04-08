/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { GeometrySVG } from './components/GeometrySVG';
import { StepPanel } from './components/StepPanel';
import { steps } from './data/steps';
import { ttsService, TTSState } from './services/ttsService';
import { Play, Pause, SkipBack, SkipForward, RotateCcw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [currentStep, setCurrentStep] = useState(0);
  const [ttsState, setTtsState] = useState<TTSState>({ status: 'idle', progress: 0, currentText: '' });

  useEffect(() => {
    const unsubscribe = ttsService.subscribe(setTtsState);
    return () => unsubscribe();
  }, []);

  const handlePlayTTS = () => {
    if (ttsState.status === 'playing') {
      ttsService.stop();
    } else {
      ttsService.play(steps[currentStep].tts);
    }
  };

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      ttsService.stop();
      setCurrentStep(c => c + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      ttsService.stop();
      setCurrentStep(c => c - 1);
    }
  };

  const reset = () => {
    ttsService.stop();
    setCurrentStep(0);
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4 font-sans">
      <div className="w-full max-w-6xl bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col">
        {/* Header */}
        <header className="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-white">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded-full uppercase tracking-wider">
              几何动点
            </span>
            <h1 className="text-xl font-bold text-slate-800">菱形半角模型综合应用</h1>
          </div>
        </header>

        {/* Main Content Area */}
        <div className="flex flex-col md:flex-row h-[570px]">
          {/* Left: Geometry SVG */}
          <div className="w-full md:w-[55%] h-full relative bg-white">
            <GeometrySVG step={currentStep} />
            
            {/* Subtitle Overlay */}
            <AnimatePresence>
              {(ttsState.status === 'playing' || ttsState.status === 'loading') && (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[90%] bg-slate-900/70 backdrop-blur-md rounded-2xl p-4 shadow-2xl z-20"
                >
                  <div className="flex items-start gap-3">
                    <div className="mt-1">
                      {ttsState.status === 'loading' ? (
                        <div className="w-2 h-2 bg-blue-400 rounded-full animate-ping" />
                      ) : (
                        <div className="flex gap-1">
                          <div className="w-1 h-3 bg-blue-400 rounded-full animate-pulse" />
                          <div className="w-1 h-4 bg-blue-400 rounded-full animate-pulse delay-75" />
                          <div className="w-1 h-2 bg-blue-400 rounded-full animate-pulse delay-150" />
                        </div>
                      )}
                    </div>
                    <p className="text-white text-lg font-medium leading-relaxed max-h-[80px] overflow-y-auto">
                      {steps[currentStep].tts}
                    </p>
                  </div>
                  {/* Progress Bar */}
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-slate-700 rounded-b-2xl overflow-hidden">
                    <div 
                      className="h-full bg-blue-500 transition-all duration-100 ease-linear"
                      style={{ width: `${ttsState.progress}%` }}
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right: Step Panel */}
          <div className="w-full md:w-[45%] h-full">
            <StepPanel steps={steps} currentStep={currentStep} />
          </div>
        </div>

        {/* Footer Controls */}
        <footer className="px-6 py-4 border-t border-slate-200 bg-white flex items-center justify-between">
          <button 
            onClick={reset}
            className="flex items-center gap-2 px-4 py-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors font-medium"
          >
            <RotateCcw className="w-4 h-4" />
            重新开始
          </button>

          <div className="flex items-center gap-4">
            <button 
              onClick={prevStep}
              disabled={currentStep === 0}
              className="p-2 text-slate-600 hover:bg-slate-100 disabled:opacity-50 disabled:hover:bg-transparent rounded-full transition-colors"
            >
              <SkipBack className="w-5 h-5" />
            </button>
            
            <button 
              onClick={handlePlayTTS}
              className="flex items-center justify-center w-12 h-12 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-lg shadow-blue-200 transition-all active:scale-95"
            >
              {ttsState.status === 'playing' ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current ml-1" />}
            </button>

            <button 
              onClick={nextStep}
              disabled={currentStep === steps.length - 1}
              className="p-2 text-slate-600 hover:bg-slate-100 disabled:opacity-50 disabled:hover:bg-transparent rounded-full transition-colors"
            >
              <SkipForward className="w-5 h-5" />
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
}
