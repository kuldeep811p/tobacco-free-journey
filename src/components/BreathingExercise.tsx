import { useState, useEffect, useRef } from "react";
import { Play, Pause, RefreshCw, Snowflake, Wind, Sparkles } from "lucide-react";

type BreathingPhase = "Inhale" | "Hold" | "Exhale" | "Rest";

export default function BreathingExercise() {
  const [isActive, setIsActive] = useState<boolean>(false);
  const [phase, setPhase] = useState<BreathingPhase>("Rest");
  const [secondsLeft, setSecondsLeft] = useState<number>(0);
  const [countsCompleted, setCountsCompleted] = useState<number>(0);
  
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // 4-7-8 Breathing Technique timings
  const timings = {
    Inhale: 4,
    Hold: 7,
    Exhale: 8,
    Rest: 2,
  };

  useEffect(() => {
    if (isActive) {
      if (secondsLeft === 0) {
        // Swap phases
        if (phase === "Rest" || phase === "Exhale") {
          setPhase("Inhale");
          setSecondsLeft(timings.Inhale);
        } else if (phase === "Inhale") {
          setPhase("Hold");
          setSecondsLeft(timings.Hold);
        } else if (phase === "Hold") {
          setPhase("Exhale");
          setSecondsLeft(timings.Exhale);
          setCountsCompleted((prev) => prev + 1);
        }
      }

      timerRef.current = setTimeout(() => {
        setSecondsLeft((prev) => prev - 1);
      }, 1000);
    } else {
      setPhase("Rest");
      setSecondsLeft(0);
    }

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [isActive, secondsLeft, phase]);

  const toggleTimer = () => {
    if (isActive) {
      setIsActive(false);
    } else {
      setIsActive(true);
      setPhase("Inhale");
      setSecondsLeft(timings.Inhale);
    }
  };

  const resetAll = () => {
    setIsActive(false);
    setPhase("Rest");
    setSecondsLeft(0);
    setCountsCompleted(0);
  };

  // Derived circle scales & colors for breathing feedback
  let circleScale = "scale-90";
  let promptText = "Press Start to begin pure breathing";
  let subText = "Relieve immediate cravings, expand lungs, and clear residual tension.";
  let bgTheme = "bg-[#10b981]/10 border-emerald-500/30 text-emerald-300";

  if (isActive) {
    if (phase === "Inhale") {
      circleScale = "scale-125 duration-[4s] bg-emerald-500/30";
      promptText = "Inhale deep clean air...";
      subText = "Fill your chest cavities with pristine, oxygenating atmosphere.";
      bgTheme = "bg-emerald-500/20 shadow-emerald-500/20 text-emerald-200 border-emerald-500/40";
    } else if (phase === "Hold") {
      circleScale = "scale-125 duration-[1s] bg-amber-500/30 shadow-2xl shadow-amber-500/20";
      promptText = "Hold and absorb healing...";
      subText = "Oxygen molecules saturate your red blood cells, restoring pristine energy.";
      bgTheme = "bg-amber-500/20 text-amber-200 border-amber-500/40";
    } else if (phase === "Exhale") {
      circleScale = "scale-90 duration-[8s] bg-sky-500/20";
      promptText = "Exhale tension & cravings...";
      subText = "Slowly blow away physical residues, toxic habits, and stresses.";
      bgTheme = "bg-sky-500/20 text-sky-200 border-sky-500/40";
    }
  }

  return (
    <div id="air-breathing-spacer" className="bg-slate-950 rounded-3xl p-6 md:p-8 border border-slate-800 shadow-xl overflow-hidden relative">
      
      {/* Visual background atmosphere */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-cyan-500/5 blur-[80px] pointer-events-none rounded-full" />

      {/* Header info */}
      <div className="mb-6 flex items-start justify-between">
        <div>
          <span className="text-xs font-mono tracking-widest text-[#00f2fe] uppercase bg-slate-900/80 px-3 py-1.5 rounded-full border border-slate-800">
            Craving Control Center
          </span>
          <h3 className="text-2xl font-serif mt-3 text-slate-100 font-medium tracking-tight">
            4-7-8 Sensory Breathing Regulator
          </h3>
          <p className="text-sm text-slate-400 mt-1 max-w-xl">
            When you experience tobacco impulses, your mind requires alternate sensory anchors. Follow the pristine oxygenation loop to reset lung nervous pathways.
          </p>
        </div>
        <Wind className="w-8 h-8 text-[#00f2fe] hidden sm:block animate-pulse" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        
        {/* Timing circle animation panel */}
        <div className="md:col-span-5 flex flex-col items-center justify-center p-6 bg-slate-900/40 border border-slate-850 rounded-2xl">
          <div className="relative w-40 h-40 flex items-center justify-center">
            
            {/* Pulsating backplane */}
            <div className={`absolute inset-2 rounded-full border border-dashed transition-all duration-1000 ${isActive ? 'animate-spin border-slate-700' : 'border-slate-800'}`} />

            {/* Core expanding/contracting circle */}
            <div 
              className={`w-28 h-28 rounded-full border flex flex-col items-center justify-center transition-all ease-in-out select-none shadow-2xl ${circleScale} ${bgTheme}`}
            >
              <span className="text-xs font-mono uppercase tracking-widest opacity-60">
                {phase}
              </span>
              <span className="text-3xl font-bold font-mono mt-1">
                {isActive ? secondsLeft : "0"}
              </span>
              <span className="text-[9px] font-mono opacity-60 mt-0.5">
                Seconds
              </span>
            </div>
          </div>

          <div className="mt-4 text-center">
            <span className="text-xs font-mono text-slate-500">
              Completed Breathing Cycles:
            </span>
            <span className="text-sm font-bold font-mono text-emerald-400 ml-1.5">{countsCompleted}</span>
          </div>
        </div>

        {/* Narrative & action block */}
        <div className="md:col-span-7 flex flex-col justify-between h-full min-h-[160px]">
          <div>
            <h4 className="text-lg font-serif font-medium text-slate-200">
              {promptText}
            </h4>
            <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
              {subText}
            </p>

            {/* Micro timelines info */}
            <div className="mt-4 grid grid-cols-3 gap-2 text-center text-[10px] font-mono">
              <div className={`p-2 rounded-lg border ${phase === "Inhale" ? "bg-emerald-950/40 border-emerald-500/50" : "bg-slate-900/60 border-slate-850"}`}>
                <span className="text-slate-400 block font-sans">Inhale Air</span>
                <span className="text-sm font-bold text-emerald-400 mt-0.5 block">4 Secs</span>
              </div>
              <div className={`p-2 rounded-lg border ${phase === "Hold" ? "bg-amber-950/40 border-amber-500/50" : "bg-slate-900/60 border-slate-850"}`}>
                <span className="text-slate-400 block font-sans">Heal Cells</span>
                <span className="text-sm font-bold text-amber-400 mt-0.5 block">7 Secs</span>
              </div>
              <div className={`p-2 rounded-lg border ${phase === "Exhale" ? "bg-sky-950/40 border-sky-500/50" : "bg-slate-900/60 border-slate-850"}`}>
                <span className="text-slate-400 block font-sans">Evict Urges</span>
                <span className="text-sm font-bold text-sky-450 mt-0.5 block">8 Secs</span>
              </div>
            </div>
          </div>

          <div className="flex gap-2 mt-6">
            <button
              onClick={toggleTimer}
              className={`flex-1 py-3 px-4 rounded-xl font-medium text-xs flex items-center justify-center gap-2 cursor-pointer transition-all ${
                isActive 
                  ? "bg-rose-950/30 text-rose-300 border border-rose-900/40 hover:bg-rose-900/40" 
                  : "bg-emerald-400 text-slate-950 font-bold hover:bg-emerald-500"
              }`}
            >
              {isActive ? (
                <>
                  <Pause className="w-4 h-4 text-rose-300" /> Stop Guide
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 text-slate-950 fill-slate-950" /> Start Breathing Guide
                </>
              )}
            </button>

            <button
              onClick={resetAll}
              className="px-4 py-3 rounded-xl border border-slate-800 hover:bg-slate-900 transition-all cursor-pointer text-slate-400"
              title="Reset counters"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}
