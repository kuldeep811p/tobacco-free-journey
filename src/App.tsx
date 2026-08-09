import { useState } from "react";
import { UserProgress } from "./types";
import ContrastSlider from "./components/ContrastSlider";
import QuitCalculator from "./components/QuitCalculator";
import PosterStudio from "./components/PosterStudio";
import BreathingExercise from "./components/BreathingExercise";
import CraveTriggers from "./components/CraveTriggers";
import { Sparkles, Heart, Activity, Award, Shield, FileText } from "lucide-react";

export default function App() {
  // Shared user parameters passed dynamically to other widgets
  const [progress, setProgress] = useState<UserProgress>({
    name: "Kuldeep",
    cigarettesPerDay: 15,
    packCost: 14,
    yearsSmoking: 6,
    selectedGoal: "Recover natural lung capacity",
    quitDate: new Date().toISOString(),
  });

  // Active view tab
  const [activeTab, setActiveTab] = useState<"visual" | "studio">("visual");

  return (
    <div id="full-app-viewport" className="min-h-screen bg-slate-950 text-slate-100 font-sans pb-16 antialiased">
      
      {/* Upper Subtle Abstract Grid Backplates */}
      <div className="absolute top-0 left-0 right-0 h-[500px] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-transparent pointer-events-none" />
      <div className="absolute top-20 right-10 w-96 h-96 bg-emerald-500/5 blur-[120px] pointer-events-none rounded-full" />
      <div className="absolute top-40 left-10 w-96 h-96 bg-cyan-500/5 blur-[120px] pointer-events-none rounded-full" />

      {/* Main Structural Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative pt-8">
        
        {/* Core Header Navigation */}
        <header id="main-navigation-line" className="flex flex-col sm:flex-row justify-between items-center pb-6 border-b border-slate-900 gap-4 mb-8">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-emerald-400 to-[#00f2fe] flex items-center justify-center shadow-lg shadow-emerald-500/10">
              <Sparkles className="w-5 h-5 text-slate-950 font-black" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-mono tracking-widest text-[#00f2fe] uppercase block">Pledge of Fresh Air</span>
                <span className="bg-emerald-950/60 border border-emerald-500/30 text-emerald-300 text-[9px] px-2 py-0.5 rounded-full uppercase font-mono font-black scale-90">
                  Active
                </span>
              </div>
              <h1 className="text-xl font-serif text-slate-100 tracking-tight font-semibold mt-0.5">
                Say Goodbye to Tobacco
              </h1>
            </div>
          </div>

          {/* Quick Stats Banner (Floating Badge) */}
          <div className="flex items-center gap-2 bg-slate-900/60 px-4 py-2 rounded-2xl border border-slate-800 backdrop-blur-md">
            <Activity className="w-4 h-4 text-emerald-400 animate-pulse" />
            <span className="text-xs text-slate-300 font-mono">
              Restoration potential: <strong className="text-emerald-400 font-bold">100%</strong> Breath Recovery
            </span>
          </div>
        </header>

        {/* Intuitively beautiful presentation banner */}
        <section id="campaign-manifesto" className="bg-gradient-to-r from-slate-900 via-slate-900 to-slate-950 rounded-3xl p-6 mb-8 border border-slate-800 shadow-xl overflow-hidden relative">
          <div className="absolute -top-10 -right-10 w-44 h-44 bg-emerald-500/10 blur-3xl pointer-events-none rounded-full" />
          
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative">
            <div className="flex-1">
              <span className="text-xs font-mono tracking-widest text-emerald-400 uppercase">Interactive Digital Art Campaign</span>
              <h2 className="text-3xl font-serif font-medium text-slate-100 tracking-tight mt-1.5 leading-snug">
                Saying Goodbye Means Saying Hello to Life Today
              </h2>
              <p className="text-sm text-slate-400 mt-2 max-w-4xl leading-relaxed">
                This interactive exhibition visualizes your transformative journey of choosing cellular freedom over addiction. Contrast the dark, suffocating reality of chemical ash with the vibrant, clean, and soaring lung capacity that awaits. Explore savings, customized AI-formulated posters, and breathe along in real-time.
              </p>
            </div>

            <div className="flex items-center gap-2.5 bg-slate-950/50 p-3 rounded-2xl border border-slate-800 self-start lg:self-center">
              <Shield className="w-5 h-5 text-[#00f2fe]" />
              <div className="text-left font-mono">
                <div className="text-[11px] text-slate-400 uppercase">Chemical Shields</div>
                <div className="text-xs text-slate-200 font-bold">7,000+ Poisons Eliminated</div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 1: Dynamic Poster Interactive Modules Grid with Navigation Tabs */}
        <div id="interactive-bento" className="mb-8">
          
          {/* Bento navigation headers */}
          <div className="flex gap-2 mb-4 bg-slate-900/40 p-1.5 rounded-2xl border border-slate-900 max-w-md">
            <button
              onClick={() => setActiveTab("visual")}
              className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-mono tracking-wide font-medium transition-all cursor-pointer ${
                activeTab === "visual" 
                  ? "bg-slate-950 border border-slate-800 text-slate-100 shadow-md font-bold text-shadow-sm" 
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              1. The Visual Contrast
            </button>
            <button
              onClick={() => setActiveTab("studio")}
              className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-mono tracking-wide font-medium transition-all cursor-pointer ${
                activeTab === "studio" 
                  ? "bg-slate-950 border border-slate-800 text-slate-100 shadow-md font-bold text-shadow-sm" 
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              2. Custom Poster & Pledge
            </button>
          </div>

          {/* Interactive view container block */}
          <div id="active-panel-container">
            {activeTab === "visual" ? (
              <ContrastSlider />
            ) : (
              <PosterStudio progress={progress} />
            )}
          </div>
        </div>

        {/* SECTION 2: Health Savings Calculator Dashboard */}
        <section id="health-calculator-panel-group" className="mb-8">
          <QuitCalculator 
            progress={progress} 
            onChangeProgress={(newProgress) => setProgress(newProgress)} 
          />
        </section>

        {/* SECTION 3: Active Craving & Health Defenses side-by-side splits */}
        <section id="craving-emergency-defenses" className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          
          {/* Left panel breathing */}
          <BreathingExercise />

          {/* Right panel Emergency support */}
          <CraveTriggers />

        </section>

        {/* Core Campaign Information Section */}
        <footer id="campaign-credits" className="border-t border-slate-900 pt-8 text-center bg-slate-950/85">
          <div className="max-w-3xl mx-auto flex flex-col items-center gap-3">
            <div className="flex items-center gap-1.5 text-xs text-slate-400 font-mono">
              <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" /> Choose Life over Tobacco, Everyday.
            </div>
            <p className="text-[11px] text-slate-500 max-w-xl leading-relaxed">
              Tobacco contains arsenic, formaldehydes, and nicotine affecting cardiorespiratory systems. Quitting initiates instant restoration regardless of duration. This digital interactive art is built to promote conscious desistance. Choose wholesome air.
            </p>
            <div className="text-[10px] text-slate-600 font-mono mt-2">
              Goodbye Tobacco Poster Campaign © {new Date().getFullYear()} • Pristine Breathing Workspace
            </div>
          </div>
        </footer>

      </div>
    </div>
  );
}
