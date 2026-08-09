import { useState } from "react";
import { UserProgress, QuitPlan, ThemeName, PosterTheme } from "../types";
import { Sparkles, Printer, RefreshCw, PenTool, CheckCircle, Download, FileText, Heart } from "lucide-react";

interface PosterStudioProps {
  progress: UserProgress;
  className?: string;
}

const THEMES: PosterTheme[] = [
  {
    id: "emerald-dawn",
    name: "Emerald Dawn (Nature & Recovery)",
    bgGradient: "from-slate-950 via-teal-950 to-emerald-950",
    accentColor: "border-emerald-500/40",
    cardBg: "bg-emerald-950/25",
    textColor: "text-emerald-100",
    quoteColor: "text-emerald-300",
    accentText: "text-teal-400",
    glowColor: "rgba(16,185,129,0.15)",
  },
  {
    id: "indigo-calm",
    name: "Indigo Calm (Sunset peace)",
    bgGradient: "from-slate-950 via-slate-900 to-indigo-950",
    accentColor: "border-indigo-500/40",
    cardBg: "bg-indigo-950/25",
    textColor: "text-indigo-100",
    quoteColor: "text-indigo-300",
    accentText: "text-indigo-450",
    glowColor: "rgba(99,102,241,0.15)",
  },
  {
    id: "amber-warm",
    name: "Amber Warm (Sunrise energy)",
    bgGradient: "from-stone-950 via-amber-950/90 to-stone-950",
    accentColor: "border-amber-500/45",
    cardBg: "bg-amber-950/25",
    textColor: "text-amber-100",
    quoteColor: "text-amber-300",
    accentText: "text-amber-400",
    glowColor: "rgba(245,158,11,0.15)",
  },
  {
    id: "minimal-ash",
    name: "Minimalist Ash (Clean Slate)",
    bgGradient: "from-zinc-950 via-zinc-900 to-zinc-950",
    accentColor: "border-zinc-700/60",
    cardBg: "bg-zinc-800/20",
    textColor: "text-zinc-100",
    quoteColor: "text-zinc-300",
    accentText: "text-stone-300",
    glowColor: "rgba(255,255,255,0.05)",
  },
];

export default function PosterStudio({ progress }: PosterStudioProps) {
  const [selectedThemeId, setSelectedThemeId] = useState<ThemeName>("emerald-dawn");
  const [isSigned, setIsSigned] = useState<boolean>(false);
  const [quitPlan, setQuitPlan] = useState<QuitPlan | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [customMsg, setCustomMsg] = useState<string>("");

  const activeTheme = THEMES.find((t) => t.id === selectedThemeId) || THEMES[0];

  const handleGenerateAI = async () => {
    setIsLoading(true);
    setCustomMsg("");
    try {
      const response = await fetch("/api/quit-plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: progress.name,
          cigarettesPerDay: progress.cigarettesPerDay,
          packCost: progress.packCost,
          yearsSmoking: progress.yearsSmoking,
          selectedGoal: progress.selectedGoal,
        }),
      });
      const resData = await response.json();
      if (resData.success || resData.data) {
        setQuitPlan(resData.data);
        if (resData.isFallback) {
          setCustomMsg("Constructed locally using high-fidelity medical metrics.");
        } else {
          setCustomMsg("AI Poster metrics formulated using specialized Gemini desistance modeling.");
        }
      }
    } catch (e: any) {
      console.error(e);
      setCustomMsg("Could not reach servers. Synthesizing high-fidelity template locally.");
    } finally {
      setIsLoading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const localQuitPlan: QuitPlan = quitPlan || {
    motivationalTagline: `Say Goodbye to Tobacco, Hello to Brighter Horizons.`,
    customAspirationalQuote: `Quitting tobacco isn't about giving up something; it is gaining everything. Restored deep lungs, pristine air, and free moments of pure radiant energy.`,
    specificHealthMilestone: `By choosing life outside smoke, your lung capacity will restore, your system-wide circulation surges back, and you regain 11 full minutes of vitality per cigarette unlit.`,
    environmentalImpact: `You declare an allergen-free home, shielding children and neighbors from over 7,000 toxic gases and carbon smog.`,
    chemicalFacts: [
      `Sticky Tar Reduction: Keeping thick black carcinogens out of airway linings.`,
      `Optimal Carbon Monoxide Clear: Removing vascular blockades to oxygen.`,
      `Toxic Free Tissue: Restoring cellular healing rates and taste receptors.`
    ],
    longTermBenefits: {
      year1: `Coronary heart disease hazard risks are halved compared to a smoker's profile. Lung cilia completely self-clears.`,
      year5: `Stroke incidence risks fall back to non-smoker baselines. Mouth, throat, and vascular cells recover completely.`,
      year10: `Systemic cancer hazard rates cut in half, restoring your projected span parameters.`
    },
    personalPledge: `I hereby pledge to choose life over gray ash, deep breaths over dirty fumes, and long-term vitality for my loved ones. I say goodbye to tobacco.`
  };

  return (
    <div id="poster-studio" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      
      {/* Settings / Configuration Left Column */}
      <div id="studio-controls" className="lg:col-span-5 bg-slate-950 p-6 rounded-3xl border border-slate-800 shadow-xl">
        <span className="text-xs font-mono tracking-widest text-[#00f2fe] uppercase bg-slate-900/80 px-3 py-1.5 rounded-full border border-slate-800">
          Digital Poster Customizer
        </span>
        <h3 className="text-2xl font-serif mt-3 text-slate-100 font-medium tracking-tight">
          Aesthetic Theme & Signature
        </h3>
        <p className="text-sm text-slate-400 mt-1 mb-6 leading-relaxed">
          Unlock personalized motivational directives. Click "Personalize with AI" to let Gemini tailor specific health, toxin-free milestones based on your smoking frequency.
        </p>

        {/* Name input */}
        <div className="mb-4">
          <label className="text-xs font-mono text-slate-400 uppercase tracking-wider block mb-2">My Name (For Poster Pledge)</label>
          <input 
            type="text" 
            placeholder="e.g. Kuldeep"
            value={progress.name}
            onChange={(e) => {
              // trigger standard update
              progress.name = e.target.value;
            }}
            className="w-full bg-slate-900 px-4 py-3 rounded-xl border border-slate-800 text-slate-100 text-sm focus:outline-none focus:border-[#00f2fe]"
          />
        </div>

        {/* Choice of Art Theme */}
        <div className="mb-6">
          <label className="text-xs font-mono text-slate-400 uppercase tracking-wider block mb-2">Art Theme Selection</label>
          <div className="grid grid-cols-1 gap-2">
            {THEMES.map((theme) => (
              <button
                key={theme.id}
                onClick={() => setSelectedThemeId(theme.id)}
                className={`flex items-center justify-between p-3.5 rounded-xl border text-left text-xs transition-all ${
                  selectedThemeId === theme.id 
                    ? "bg-slate-900 border-emerald-500/60 font-medium text-slate-100" 
                    : "bg-slate-900/40 border-slate-850 text-slate-400 hover:border-slate-800"
                }`}
              >
                <span>{theme.name}</span>
                <span className={`w-3.5 h-3.5 rounded-full bg-gradient-to-r ${theme.bgGradient}`} />
              </button>
            ))}
          </div>
        </div>

        {/* AI Action button */}
        <div className="flex flex-col gap-3">
          <button
            id="ai-tune-button"
            onClick={handleGenerateAI}
            disabled={isLoading}
            className="w-full bg-slate-100 text-slate-950 py-3.5 rounded-xl font-medium text-sm flex items-center justify-center gap-2 hover:bg-slate-200 transition-all cursor-pointer disabled:opacity-50"
          >
            {isLoading ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin text-slate-950" />
                Tailoring Your Quit Metrics...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-slate-950" />
                Personalize with AI (Gemini)
              </>
            )}
          </button>

          {/* Prompt status display */}
          {customMsg && (
            <p className="text-[10px] text-center font-mono text-slate-500 border border-slate-900 p-2 rounded-lg bg-slate-950/45 italic leading-normal">
              {customMsg}
            </p>
          )}

          {/* Handwritten signature helper */}
          <div className="bg-slate-900/30 p-4 border border-slate-805 rounded-2xl">
            <h4 className="text-xs font-mono text-slate-300 font-medium flex items-center gap-1.5 mb-2">
              <PenTool className="w-3.5 h-3.5 text-teal-400" /> Contract of Long Life
            </h4>
            <p className="text-xs text-slate-400 leading-normal mb-3">
              Sign the digital poster to show commitment. This displays a customized signature right on the poster bottom.
            </p>
            <button
              onClick={() => setIsSigned(!isSigned)}
              className={`w-full py-2 px-4 rounded-lg font-mono text-xs flex items-center justify-center gap-2 border transition-all ${
                isSigned 
                  ? "bg-emerald-950/20 text-emerald-400 border-emerald-900/60" 
                  : "bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-850"
              }`}
            >
              {isSigned ? (
                <>
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                  Pledge Signed as {progress.name || "Quitter"}
                </>
              ) : (
                "Sign the Goodbye Tobacco Pledge"
              )}
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2 mt-2">
            <button 
              onClick={handlePrint}
              className="py-2.5 rounded-xl border border-slate-800 hover:bg-slate-900 text-xs text-slate-300 font-mono font-medium flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" /> Print Poster
            </button>
            <button
              onClick={() => alert("To save your HD poster art, print to PDF or capture a screenshot of the frame!")}
              className="py-2.5 rounded-xl border border-slate-800 hover:bg-slate-900 text-xs text-slate-300 font-mono font-medium flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" /> Save / Export
            </button>
          </div>
        </div>
      </div>

      {/* Visual A4 Live Poster Right Column */}
      <div id="studio-preview-canvas" className="lg:col-span-7">
        
        {/* Printable Section Wrap */}
        <div 
          id="quit-poster-print-region" 
          className={`aspect-[3/4] w-full bg-gradient-to-b ${activeTheme.bgGradient} rounded-3xl border ${activeTheme.accentColor} p-6 md:p-8 flex flex-col justify-between overflow-hidden shadow-2xl relative transition-all duration-500`}
          style={{
            boxShadow: `0 20px 50px -15px ${activeTheme.glowColor}`
          }}
        >
          {/* Internal stylized borders */}
          <div className="absolute inset-4 border border-slate-500/10 rounded-2xl pointer-events-none" />

          {/* Section 1: Header layout */}
          <div className="relative">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[10px] font-mono tracking-[0.2em] text-[#00f2fe] uppercase block">
                  Campaing of Light
                </span>
                <h1 className="text-3xl font-serif tracking-tight mt-1 font-semibold leading-none text-slate-100 flex items-center gap-1">
                  Goodbye Tobacco <Heart className="w-5 h-5 text-red-500 fill-red-500 inline-block" />
                </h1>
              </div>
              <div className="text-right">
                <span className="text-[9px] font-mono text-slate-400 uppercase block tracking-widest">Digital Treaty</span>
                <span className="text-xs text-emerald-400 font-mono font-semibold">Healthy Lungs Edition</span>
              </div>
            </div>

            <div className="h-px bg-gradient-to-r from-[#00f2fe]/40 via-transparent to-transparent mt-4" />
          </div>

          {/* Section 2: Core Tagline & Beautiful Quotes */}
          <div className="my-6 relative z-10 flex-grow flex flex-col justify-center gap-4">
            <div className={`text-xl md:text-2xl font-serif leading-snug font-medium tracking-tight ${activeTheme.textColor}`}>
              "{localQuitPlan.motivationalTagline}"
            </div>

            <div id="poster-quotes-block" className="mt-2 text-xs md:text-sm text-slate-300 italic pl-4 border-l-2 border-[#00f2fe]/50 leading-relaxed font-sans">
              "{localQuitPlan.customAspirationalQuote}"
            </div>

            {/* Custom AI derived health saving specifications */}
            <div className={`mt-4 p-4 rounded-xl ${activeTheme.cardBg} border border-slate-500/10 backdrop-blur-xs`}>
              <span className="text-[9px] font-mono tracking-widest text-[#00f2fe] uppercase block mb-1">Target Physiological Restore Milestone</span>
              <p className="text-xs text-slate-200 leading-relaxed">
                {localQuitPlan.specificHealthMilestone}
              </p>
            </div>

            {/* Micro chemical stats avoidances */}
            <div className="mt-2 grid grid-cols-1 md:grid-cols-2 gap-2">
              {localQuitPlan.chemicalFacts.slice(0, 2).map((fact, index) => (
                <div key={index} className="flex gap-1.5 items-start text-xs text-slate-300">
                  <span className="text-emerald-400 text-xs mt-0.5">✔</span>
                  <span>{fact}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Section 3: Bottom Contract & Signature Block */}
          <div className="relative">
            <div className="h-px bg-gradient-to-r from-transparent via-[#00f2fe]/30 to-transparent mb-4" />
            
            {/* The Solemn Oath detail */}
            <p className="text-[10px] md:text-xs text-slate-300 text-center italic tracking-wide leading-relaxed px-4">
              "{localQuitPlan.personalPledge}"
            </p>

            <div className="flex justify-between items-end mt-6">
              <div className="text-left">
                <span className="text-[8px] font-mono text-slate-500 uppercase block">Declared on date</span>
                <span className="text-xs text-slate-300 font-mono font-bold">
                  {new Date().toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}
                </span>
              </div>

              {/* Holographic signature card */}
              <div className="text-right flex flex-col items-end">
                {isSigned ? (
                  <div className="relative">
                    {/* Artistic cursive signer style */}
                    <span className="font-serif italic text-xl text-[#00f2fe] font-bold block transform -rotate-3 tracking-wider bg-slate-900/60 px-3 py-1 rounded-md border border-[#00f2fe]/30 select-none animate-pulse">
                      ✍ {progress.name || "A Champion"}
                    </span>
                    <span className="text-[8px] font-mono text-slate-400 uppercase tracking-widest text-center mt-1 block">
                      Contract of light verified
                    </span>
                  </div>
                ) : (
                  <div className="h-10 border border-dashed border-slate-700 rounded-lg flex items-center justify-center px-4 w-36">
                    <span className="text-[10px] font-mono text-slate-500 italic uppercase">Pledge Signature</span>
                  </div>
                )}
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
