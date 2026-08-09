import React, { useState } from "react";
import { motion } from "motion/react";
import { Sparkles, Skull, Flame, Heart, Wind, ShieldAlert, Award } from "lucide-react";

interface ContrastSliderProps {
  onAddictionScoreChange?: (score: number) => void;
}

export default function ContrastSlider({ onAddictionScoreChange }: ContrastSliderProps) {
  // Value from 0 (All Dark/Addicted) to 100 (All Clear/Fresh Life)
  const [sliderVal, setSliderVal] = useState<number>(60);

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    setSliderVal(val);
    if (onAddictionScoreChange) {
      onAddictionScoreChange(val);
    }
  };

  // Immediate benefits list based on progress
  const milestones = [
    { threshold: 10, label: "20 Minutes", desc: "Heart rate and blood pressure decrease to normal ratios.", icon: Heart, activeColor: "text-red-400" },
    { threshold: 30, label: "12 Hours", desc: "Carbon Monoxide levels in blood drop to pristine clean standards.", icon: Wind, activeColor: "text-blue-400" },
    { threshold: 50, label: "48 Hours", desc: "Nerve endings begin to regenerate; taste & smell heighten drastically.", icon: Sparkles, activeColor: "text-amber-400" },
    { threshold: 75, label: "72 Hours", desc: "Bronchial tubes relax, increasing pure breathing volume by 25%.", icon: Award, activeColor: "text-emerald-400" },
    { threshold: 95, label: "2 Weeks+", desc: "Circulation surges; lung capacity expands up to 30% permanently.", icon: Wind, activeColor: "text-teal-400" },
  ];

  return (
    <div id="contrast-slider-container" className="bg-slate-950 rounded-3xl p-6 md:p-8 border border-slate-800 shadow-2xl overflow-hidden relative">
      {/* Decorative ambient backglows */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-rose-950/20 blur-[100px] pointer-events-none rounded-full" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-emerald-950/20 blur-[100px] pointer-events-none rounded-full" />

      {/* Title */}
      <div id="slider-title-section" className="mb-6 text-center md:text-left">
        <span className="text-xs font-mono tracking-widest text-[#00f2fe] uppercase bg-slate-900/80 px-3 py-1.5 rounded-full border border-slate-800">
          Interactive Transformative Art
        </span>
        <h3 className="text-2xl font-serif mt-3 text-slate-100 font-medium tracking-tight">
          Visualizing Your Internal Metamorphosis
        </h3>
        <p className="text-sm text-slate-400 mt-1 max-w-2xl">
          Drag the transformation slider below to witness how choosing life over cigarette smoke restores your breathing architecture, cleanses cells, and unlocks energy.
        </p>
      </div>

      {/* Main Dual Poster Split Area */}
      <div 
        id="dual-split-canvas" 
        className="relative h-[340px] md:h-[400px] rounded-2xl overflow-hidden bg-slate-900 border border-slate-800 select-none shadow-inner"
      >
        {/* Left Aspect: Suffocation, Dark Gray Ash, Chains (Tobacco Side) */}
        <div className="absolute inset-0 bg-gradient-to-r from-red-950/40 via-neutral-950 to-emerald-950/40 pointer-events-none" />
        
        {/* Underlayer Right Canvas: Splendid Emerald Pure Life */}
        <div 
          className="absolute inset-y-0 right-0 overflow-hidden bg-gradient-to-br from-emerald-950/80 via-teal-900/60 to-slate-950 transition-all duration-300"
          style={{ left: `${100 - sliderVal}%` }}
        >
          {/* Fresh nature particles */}
          <div className="absolute inset-0 opacity-40 mix-blend-screen pointer-events-none">
            <div className="absolute top-1/4 right-1/4 w-3 h-3 bg-emerald-400 rounded-full blur-xs animate-ping duration-[3s]" />
            <div className="absolute top-2/3 right-1/3 w-2 h-2 bg-teal-300 rounded-full blur-xs animate-pulse duration-[2s]" />
            <div className="absolute bottom-1/4 right-1/6 w-3.5 h-3.5 bg-cyan-300 rounded-full blur-xs animate-bounce" />
          </div>

          <div className="absolute right-10 top-1/2 -translate-y-1/2 text-right hidden lg:block pr-6 pointer-events-none">
            <span className="text-emerald-400 text-xs font-mono tracking-widest uppercase">Clean Air Area</span>
            <div className="text-2xl font-serif text-emerald-100 font-medium mt-1">Lungs of Light</div>
            <p className="text-xs text-slate-300 max-w-xs mt-1">Restoring natural defenses, blooming vitality, cellular oxygen replenishment.</p>
          </div>
        </div>

        {/* Gray Left Dust Overlap */}
        <div 
          className="absolute inset-y-0 left-0 overflow-hidden bg-gradient-to-bl from-zinc-950/90 via-rose-950/20 to-neutral-900 border-r border-[#ff3f5f]/30 transition-all duration-300"
          style={{ right: `${sliderVal}%` }}
        >
          {/* Floating ash particle animations */}
          <div className="absolute left-10 top-1/2 -translate-y-1/2 text-left hidden lg:block pl-6 pointer-events-none">
            <span className="text-red-400 text-xs font-mono tracking-widest uppercase flex items-center gap-1">
              <Flame className="w-3 h-3 text-red-500" /> Toxic Air Area
            </span>
            <div className="text-2xl font-serif text-red-200 font-medium mt-1">Smoke & Ash</div>
            <p className="text-xs text-slate-400 max-w-xs mt-1">Carcinogenic deposition, suffocated oxygen absorption, vascular constriction.</p>
          </div>
        </div>

        {/* Centered Lungs SVG - Morphs from Dark Ash to Glowing Radiant Teal based on sliderVal */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none p-4">
          <div className="relative w-48 h-48 md:w-56 md:h-56 mix-blend-screen transition-transform duration-500 ease-out">
            
            {/* Background Soft Glows containing breathing effect */}
            <motion.div 
              animate={{ 
                scale: [1, 1.05 + (sliderVal / 400), 1], 
                opacity: [0.3, 0.5 + (sliderVal / 200), 0.3] 
              }}
              transition={{ repeat: Infinity, duration: 4 - (sliderVal / 40), ease: "easeInOut" }}
              className="absolute inset-0 rounded-full blur-3xl pointer-events-none"
              style={{
                background: sliderVal > 50 
                  ? "radial-gradient(circle, rgba(16,185,129,0.3) 0%, rgba(0,0,0,0) 70%)"
                  : "radial-gradient(circle, rgba(239,68,68,0.2) 0%, rgba(0,0,0,0) 70%)"
              }}
            />

            {/* Glowing Lungs SVG outline and internal bronchioles */}
            <svg 
              viewBox="0 0 100 100" 
              className="w-full h-full drop-shadow-[0_0_15px_rgba(52,211,153,0.1)] transition-colors duration-500"
            >
              {/* Backing Lung Silhouette */}
              <path 
                d="M 25 35 C 10 32, 5 60, 15 80 C 22 92, 42 90, 46 80 L 46 45 Z" 
                fill={sliderVal > 50 ? "rgba(16,185,129,0.1)" : "rgba(220,38,38,0.15)"} 
                className="transition-colors duration-500"
              />
              <path 
                d="M 75 35 C 90 32, 95 60, 85 80 C 78 92, 58 90, 54 80 L 54 45 Z" 
                fill={sliderVal > 50 ? "rgba(16,185,129,0.1)" : "rgba(220,38,38,0.15)"} 
                className="transition-colors duration-500"
              />

              {/* Trachea & Main Bronchi (The Breathing Tree trunk) */}
              <path 
                d="M 50 20 L 50 45 L 35 55 M 50 45 L 65 55" 
                stroke={sliderVal > 50 ? "#34d399" : "#ff3f5f"} 
                strokeWidth="2.5" 
                strokeLinecap="round"
                fill="none"
                className="transition-colors duration-500"
              />
              
              {/* Bronchioles network - Right lung segments */}
              <path 
                d="M 35 55 L 25 60 M 35 55 L 30 70 M 25 60 L 18 64 M 30 70 L 25 78 M 30 70 L 38 75 M 35 55 L 42 62" 
                stroke={sliderVal > 50 ? "#05f2c7" : "#f43f5e"} 
                strokeWidth="1.5"
                strokeLinecap="round"
                fill="none"
                opacity={0.4 + (sliderVal / 160)}
                className="transition-all duration-500"
              />

              {/* Bronchioles network - Left lung segments */}
              <path 
                d="M 65 55 L 75 60 M 65 55 L 70 70 M 75 60 L 82 64 M 70 70 L 75 78 M 70 70 L 62 75 M 65 55 L 58 62" 
                stroke={sliderVal > 50 ? "#05f2c7" : "#f43f5e"} 
                strokeWidth="1.5"
                strokeLinecap="round"
                fill="none"
                opacity={0.4 + (sliderVal / 160)}
                className="transition-all duration-500"
              />

              {/* Left Lung fine air sacs (glowing nodes) */}
              <circle cx="25" cy="60" r="1.5" fill={sliderVal > 40 ? "#10b981" : "#991b1b"} />
              <circle cx="18" cy="64" r="1.5" fill={sliderVal > 60 ? "#34d399" : "#7c2d12"} />
              <circle cx="30" cy="70" r="1.5" fill={sliderVal > 30 ? "#10b981" : "#ef4444"} />
              <circle cx="25" cy="78" r="2.0" fill={sliderVal > 80 ? "#34d399" : "#b91c1c"} className="animate-pulse" />
              <circle cx="38" cy="75" r="1.5" fill={sliderVal > 70 ? "#05f2c7" : "#7c2d12"} />

              {/* Right Lung fine air sacs */}
              <circle cx="75" cy="60" r="1.5" fill={sliderVal > 40 ? "#10b981" : "#991b1b"} />
              <circle cx="82" cy="64" r="1.5" fill={sliderVal > 60 ? "#34d399" : "#7c2d12"} />
              <circle cx="70" cy="70" r="1.5" fill={sliderVal > 30 ? "#10b981" : "#ef4444"} />
              <circle cx="75" cy="78" r="2.0" fill={sliderVal > 80 ? "#34d399" : "#b91c1c"} className="animate-pulse" />
              <circle cx="62" cy="75" r="1.5" fill={sliderVal > 70 ? "#05f2c7" : "#7c2d12"} />

              {/* Dynamic toxic particles overlaying lungs (dissipates with sliderVal) */}
              {sliderVal < 90 && (
                <g opacity={Math.max(0, (100 - sliderVal) / 100)}>
                  <circle cx="20" cy="45" r="1.2" fill="#78716c" className="animate-bounce" />
                  <circle cx="35" cy="48" r="1.5" fill="#44403c" />
                  <circle cx="45" cy="68" r="1.0" fill="#292524" />
                  <circle cx="68" cy="45" r="1.2" fill="#78716c" className="animate-pulse" />
                  <circle cx="58" cy="50" r="1.5" fill="#44403c" />
                  <circle cx="80" cy="50" r="1.0" fill="#292524" />
                </g>
              )}
            </svg>

            {/* Float values on top */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center select-none bg-slate-950/90 px-3 py-1.5 rounded-xl border border-slate-800 backdrop-blur-md">
              <span className="text-[10px] uppercase tracking-widest font-mono block text-slate-400">Restoration Score</span>
              <span className={`text-xl font-bold font-mono transition-colors duration-300 ${sliderVal > 60 ? 'text-emerald-400' : 'text-red-400'}`}>
                {sliderVal}%
              </span>
            </div>
          </div>
        </div>

        {/* Core HUD status message overlay */}
        <div id="status-badge" className="absolute top-4 left-4 right-4 flex justify-between items-center pointer-events-none">
          <div className="flex items-center gap-2 bg-slate-950/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-slate-800 shadow-lg">
            <div className={`w-2.5 h-2.5 rounded-full ${sliderVal > 50 ? 'bg-emerald-500 animate-pulse' : 'bg-red-500 animate-ping'}`} />
            <span className="text-[10px] font-mono tracking-wider font-semibold uppercase text-slate-200">
              {sliderVal > 75 
                ? "Optimal Oxygen Intake" 
                : sliderVal > 40 
                ? "Detoxification Active" 
                : "Tar Constrained Airways"}
            </span>
          </div>

          <div className="bg-slate-950/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-slate-800 shadow-lg text-right">
            <span className="text-[10px] font-mono tracking-wider text-slate-300">
              {sliderVal}% Free of Tobacco
            </span>
          </div>
        </div>

        {/* Micro slider overlay indicator */}
        <div className="absolute bottom-4 left-0 right-0 text-center pointer-events-none">
          <span className="text-[10px] font-mono bg-slate-950/90 px-3 py-1 text-slate-400 border border-slate-800 rounded-full inline-block backdrop-blur-md">
            Drag Slider Below to Fast Forward Quitting Benefit
          </span>
        </div>
      </div>

      {/* Control Input Area */}
      <div id="control-input-slider" className="mt-8">
        <div className="flex justify-between items-center mb-2">
          <div className="flex items-center gap-2">
            <Skull className="w-4 h-4 text-red-500 animate-pulse" />
            <span className="text-xs text-slate-400 font-mono">Day 0: Active Tobacco Use</span>
          </div>
          <div className="flex items-center gap-2 text-right">
            <Sparkles className="w-4 h-4 text-emerald-400" />
            <span className="text-xs text-sky-400 font-mono">Year 1+: Reclaimed Life</span>
          </div>
        </div>

        <input 
          id="visualizer-progress-slider"
          type="range"
          min="1"
          max="100"
          value={sliderVal}
          onChange={handleSliderChange}
          className="w-full h-3.5 bg-slate-900 rounded-lg appearance-none cursor-pointer focus:outline-none border border-slate-800 accent-emerald-400 transition-all focus:ring-2 focus:ring-emerald-500/50"
          style={{
            background: `linear-gradient(to right, #3b82f6 0%, #34d399 ${sliderVal}%, #1e293b ${sliderVal}%, #1e293b 100%)`
          }}
        />

        {/* Step Milestones Highlights on Drag */}
        <div id="milestones-track" className="grid grid-cols-5 gap-2 mt-4 text-center select-none">
          {milestones.map((st, i) => {
            const ActiveIcon = st.icon;
            const isCompleted = sliderVal >= st.threshold;
            return (
              <div 
                key={i} 
                className={`flex flex-col items-center p-2 rounded-xl border transition-all duration-300 ${
                  isCompleted 
                    ? "bg-slate-900/80 border-slate-700/80 opacity-100 scale-100" 
                    : "bg-slate-950/20 border-slate-900/60 opacity-40 scale-95"
                }`}
              >
                <div className={`p-1.5 rounded-lg ${isCompleted ? 'bg-slate-800' : 'bg-slate-950'}`}>
                  <ActiveIcon className={`w-4 h-4 ${isCompleted ? st.activeColor : 'text-slate-600'}`} />
                </div>
                <span className="text-[10px] font-bold mt-1 text-slate-200 block truncate w-full">{st.label}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Active Detailed Narrative of Selected Stage */}
      <div id="selected-benefits-narrative" className="mt-6 bg-slate-900/60 rounded-2xl p-4 border border-slate-800/80">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-slate-850 rounded-xl border border-slate-700">
            {sliderVal < 20 ? (
              <ShieldAlert className="w-6 h-6 text-red-400 animate-pulse" />
            ) : sliderVal < 50 ? (
              <Wind className="w-6 h-6 text-blue-400" />
            ) : (
              <Sparkles className="w-6 h-6 text-emerald-400 animate-bounce" />
            )}
          </div>
          
          <div className="flex-1">
            <h4 className="text-sm font-semibold tracking-tight text-slate-100 font-sans">
              {sliderVal < 20 
                ? "Severe Phase: Active Smoker" 
                : sliderVal < 50 
                ? "First 48 Hours: Carbon Wash" 
                : sliderVal < 80 
                ? "Week 2 - Month 3: Deep Respiratory Heal" 
                : "The Summit: High-Acuity Clean Air Athlete"}
            </h4>
            <p className="text-xs text-slate-400 mt-1 leading-relaxed">
              {sliderVal < 20 
                ? "Every cigarette inhaled floods 7,000 toxic components into your pulmonary alveoli, lining them with sticky black tar and raising coronary spasm risks." 
                : sliderVal < 50 
                ? "By taking this courageous step, your body clears over 90% of accumulated system-wide Carbon Monoxide. Oxygen saturation in tissues quickly stabilizes back to normal levels." 
                : sliderVal < 80 
                ? "A massive 30% restoration in physical lung expansion capacity occurs. Severe coughs dissolve, airways begin self-cleaning, and respiratory stamina skyrockets." 
                : "Spectacular milestone! Lung risk from chronic bronchitis dissolves, breath depth resets entirely to that of a non-smoker, and cancer hazard coefficients plummet permanently."}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
