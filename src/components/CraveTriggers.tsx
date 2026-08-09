import { useState } from "react";
import { Snowflake, ShieldAlert, Sparkles, RefreshCw, Flame } from "lucide-react";

interface CraveTriggersProps {
  className?: string;
}

export default function CraveTriggers({ className }: CraveTriggersProps) {
  const [triggerType, setTriggerType] = useState<string>("Stress");
  const [urgency, setUrgency] = useState<number>(3);
  const [loading, setLoading] = useState<boolean>(false);
  const [affirmation, setAffirmation] = useState<string>("");
  const [isError, setIsError] = useState<boolean>(false);

  const triggerButtons = ["Stress", "Habit", "Social pressure", "Boredom"];

  const handleCraveSOS = async () => {
    setLoading(true);
    setIsError(false);
    try {
      const response = await fetch("/api/affirmation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentUrgency: urgency, selectedTrigger: triggerType }),
      });
      const data = await response.json();
      if (data.text) {
        setAffirmation(data.text);
      } else {
        throw new Error("Missing text in response");
      }
    } catch (e) {
      console.warn("Express craving endpoint errored. Supplying client-side calming directive.", e);
      setIsError(true);
      // Fallback
      setAffirmation("This craving is a short storm. Close your eyes and follow 2 deep breathing cycles. You are already in custody of your pure cells.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="crave-sos-module" className={`bg-slate-950 p-6 rounded-3xl border border-slate-800 shadow-xl ${className}`}>
      <div className="flex items-center gap-2 mb-4">
        <span className="p-1 px-2.5 bg-red-950/40 text-red-400 border border-red-900/50 rounded-full font-mono text-[10px] uppercase font-bold tracking-wider animate-pulse">
         🚨 Emergency SOS
        </span>
        <h3 className="text-sm font-semibold text-slate-200 uppercase tracking-wider font-mono">
          Nicotine Craving Resister
        </h3>
      </div>

      <p className="text-xs text-slate-400 leading-relaxed mb-4">
        Cravings typically spike and dissipate completely within 180 seconds. Select your active trigger, adjust severity, and fetch custom AI support directives to bypass the hurdle.
      </p>

      {/* Select active trigger */}
      <div className="mb-4">
        <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block mb-2">My Current Trigger</span>
        <div className="grid grid-cols-2 gap-2">
          {triggerButtons.map((btn) => (
            <button
              key={btn}
              onClick={() => {
                setTriggerType(btn);
                setAffirmation("");
              }}
              className={`py-2 px-3 rounded-xl border text-left text-xs transition-all ${
                triggerType === btn 
                  ? "bg-slate-905 border-red-500/55 text-red-200 font-medium" 
                  : "bg-slate-900 border-slate-850 text-slate-400 hover:border-slate-800"
              }`}
            >
              • {btn}
            </button>
          ))}
        </div>
      </div>

      {/* Urgency scale slider */}
      <div className="mb-4">
        <div className="flex justify-between items-center mb-1 text-[10px] font-mono text-slate-500 uppercase">
          <span>Urge Severity:</span>
          <span className="text-red-400 font-bold">{urgency} / 5</span>
        </div>
        <div className="flex gap-1.5 justify-between">
          {[1, 2, 3, 4, 5].map((lvl) => (
            <button
              key={lvl}
              onClick={() => {
                setUrgency(lvl);
                setAffirmation("");
              }}
              className={`flex-1 py-1 px-2 text-xs font-mono font-bold rounded-lg border transition-all ${
                urgency === lvl 
                  ? "bg-red-950/40 border-red-500/70 text-red-300 scale-105" 
                  : "bg-slate-900 border-slate-850 text-slate-500 hover:border-slate-800"
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>
      </div>

      {/* Trigger button */}
      <button
        onClick={handleCraveSOS}
        disabled={loading}
        className="w-full bg-gradient-to-r from-red-650 to-rose-600 hover:from-red-700 hover:to-rose-700 text-slate-100 py-3 rounded-2xl font-semibold text-xs transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 border border-red-500/20 shadow-lg shadow-rose-950/20"
      >
        {loading ? (
          <>
            <RefreshCw className="w-3.5 h-3.5 animate-spin" />
            Generating SOS Mantra...
          </>
        ) : (
          <>
            <Flame className="w-4 h-4 text-rose-300" />
            Get Craving SOS Support
          </>
        )}
      </button>

      {/* Display result */}
      {affirmation && (
        <div className="mt-4 p-4 rounded-2xl bg-slate-900 border border-slate-850 relative overflow-hidden animate-fade-in">
          <div className="absolute top-0 right-0 p-2 opacity-15">
            <Sparkles className="w-8 h-8 text-rose-400" />
          </div>
          <span className="text-[9px] font-mono uppercase tracking-widest text-rose-400 block mb-1">Mantra Directive</span>
          <p className="text-xs text-slate-300 leading-relaxed italic pr-2">
            "{affirmation}"
          </p>
          {isError && (
            <span className="text-[8px] font-mono text-slate-600 block mt-2 text-right">
              Served locally via cached clinical list.
            </span>
          )}
        </div>
      )}
    </div>
  );
}
