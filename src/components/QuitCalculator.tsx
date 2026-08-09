import { useState, useEffect } from "react";
import { UserProgress } from "../types";
import { DollarSign, Percent, HeartPulse, Trash2, Calendar, Coffee, Coins, ShieldAlert } from "lucide-react";

interface QuitCalculatorProps {
  progress: UserProgress;
  onChangeProgress: (newProgress: UserProgress) => void;
}

export default function QuitCalculator({ progress, onChangeProgress }: QuitCalculatorProps) {
  // Local active inputs for instant updates
  const [cigs, setCigs] = useState<number>(progress.cigarettesPerDay);
  const [cost, setCost] = useState<number>(progress.packCost);
  const [years, setYears] = useState<number>(progress.yearsSmoking);
  const [selectedGoal, setSelectedGoal] = useState<string>(progress.selectedGoal);
  const [sinceQuit, setSinceQuit] = useState<number>(30); // Dynamic simulator for "Days Quit" for instant slider gratification

  useEffect(() => {
    onChangeProgress({
      ...progress,
      cigarettesPerDay: Number(cigs) || 0,
      packCost: Number(cost) || 0,
      yearsSmoking: Number(years) || 0,
      selectedGoal: selectedGoal,
    });
  }, [cigs, cost, years, selectedGoal]);

  // Derived mathematical stats
  const pricePerCig = cost / 20;
  const standardDailyCost = cigs * pricePerCig;

  // Saved statistics over simulated quit timeframe
  const totalCigsAvoided = Math.round(cigs * sinceQuit);
  const totalMoneySaved = (totalCigsAvoided * pricePerCig).toFixed(2);
  
  // 1 Cigarette = 11 Minutes of Life Saved
  const totalMinutesSaved = totalCigsAvoided * 11;
  const savedDays = Math.floor(totalMinutesSaved / (24 * 60));
  const savedHours = Math.floor((totalMinutesSaved % (24 * 60)) / 60);
  const savedRemainingMinutes = Math.round(totalMinutesSaved % 60);

  // Toxic residues avoided
  const ammoniaSavedMg = (totalCigsAvoided * 2.5).toFixed(1); // average mg per cig
  const tarSavedGrams = ((totalCigsAvoided * 12) / 1000).toFixed(1); // average 12mg tar converted to grams

  const milestonesList = [
    { label: "1 Week", money: (standardDailyCost * 7).toFixed(0), detail: "Equivalent to a professional clinical spirometer review or 3 books" },
    { label: "1 Month", money: (standardDailyCost * 30).toFixed(0), detail: "Equivalent to a high-end air purifier or spa recovery massage" },
    { label: "6 Months", money: (standardDailyCost * 180).toFixed(0), detail: "Equivalent to a premium weekend getaway with pure oxygen altitudes" },
    { label: "1 Year", money: (standardDailyCost * 365).toFixed(0), detail: "Equivalent to a clean domestic vacation or a modern fitness cycle" },
  ];

  return (
    <div id="financial-calculator-panel" className="bg-slate-950 p-6 md:p-8 rounded-3xl border border-slate-800 shadow-xl relative overflow-hidden">
      
      {/* Visual Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <span className="text-xs font-mono tracking-widest text-emerald-400 uppercase bg-emerald-950/40 px-3 py-1.5 rounded-full border border-emerald-900/50">
            Realtime Quit Simulator & Calculator
          </span>
          <h3 className="text-2xl font-serif mt-3 text-slate-100 font-medium tracking-tight">
            Financial & Cellular Compound Savings
          </h3>
        </div>
        <Coins className="w-8 h-8 text-emerald-400 hidden sm:block" />
      </div>

      {/* Inputs Columns */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-5 bg-slate-900/50 border border-slate-800 rounded-2xl mb-6">
        <div className="flex flex-col">
          <label className="text-xs font-mono text-slate-400 mb-1.5 flex items-center gap-1.5">
            <ShieldAlert className="w-3.5 h-3.5 text-slate-500" /> Daily Quantity
          </label>
          <div className="relative">
            <input 
              id="cigs-input"
              type="number"
              min="0"
              max="100"
              value={cigs === 0 ? "" : cigs}
              onChange={(e) => setCigs(Math.max(0, Number(e.target.value)))}
              placeholder="e.g. 15"
              className="w-full bg-slate-950 text-slate-100 placeholder-slate-600 rounded-xl px-4 py-2.5 border border-slate-800 text-sm focus:outline-none focus:border-emerald-500 font-mono"
            />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-600 font-mono">cigs</span>
          </div>
        </div>

        <div className="flex flex-col">
          <label className="text-xs font-mono text-slate-400 mb-1.5 flex items-center gap-1.5">
            <DollarSign className="w-3.5 h-3.5 text-slate-500" /> Cost Per Pack
          </label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-slate-600 font-mono">$</span>
            <input 
              id="cost-input"
              type="number"
              min="0"
              max="200"
              step="0.5"
              value={cost === 0 ? "" : cost}
              onChange={(e) => setCost(Math.max(0, Number(e.target.value)))}
              placeholder="e.g. 12"
              className="w-full bg-slate-950 text-slate-100 placeholder-slate-600 rounded-xl pl-7 pr-3 py-2.5 border border-slate-800 text-sm focus:outline-none focus:border-emerald-500 font-mono"
            />
          </div>
        </div>

        <div className="flex flex-col">
          <label className="text-xs font-mono text-slate-400 mb-1.5 flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-slate-500" /> Years as Smoker
          </label>
          <div className="relative">
            <input 
              id="years-input"
              type="number"
              min="0"
              max="80"
              value={years === 0 ? "" : years}
              onChange={(e) => setYears(Math.max(0, Number(e.target.value)))}
              placeholder="e.g. 8"
              className="w-full bg-slate-950 text-slate-100 placeholder-slate-600 rounded-xl px-4 py-2.5 border border-slate-800 text-sm focus:outline-none focus:border-emerald-500 font-mono"
            />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-600 font-mono">yrs</span>
          </div>
        </div>

        <div className="flex flex-col">
          <label className="text-xs font-mono text-slate-400 mb-1.5 flex items-center gap-1.5">
            <HeartPulse className="w-3.5 h-3.5 text-slate-500" /> Primary Motivation
          </label>
          <select 
            id="motivation-goal"
            value={selectedGoal}
            onChange={(e) => setSelectedGoal(e.target.value)}
            className="w-full bg-slate-950 text-slate-200 rounded-xl px-4 py-2.5 border border-slate-800 text-sm focus:outline-none focus:border-emerald-500 font-sans cursor-pointer"
          >
            <option value="Recover natural lung capacity">Recover natural lung capacity</option>
            <option value="Protect loved ones from smoke">Protect family from hazards</option>
            <option value="Save financial wealth">Save compound financial wealth</option>
            <option value="Reclaim mental freedom">Reclaim mental independence</option>
          </select>
        </div>
      </div>

      {/* Simulator Range for Timeframe */}
      <div className="bg-slate-900/30 p-4 border border-slate-800/80 rounded-2xl mb-6">
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs font-mono text-slate-400 flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5 text-teal-400" /> Simulated Days Tobacco-Free:
          </span>
          <span className="text-sm font-mono text-teal-400 font-bold">{sinceQuit} {sinceQuit === 1 ? 'Day' : 'Days'}</span>
        </div>
        <input 
          id="savings-days-slider"
          type="range"
          min="1"
          max="365"
          value={sinceQuit}
          onChange={(e) => setSinceQuit(Number(e.target.value))}
          className="w-full h-2 bg-slate-900 rounded-lg appearance-none cursor-pointer focus:outline-none accent-teal-400"
        />
        <div className="flex justify-between text-[10px] font-mono text-slate-500 mt-1">
          <span>1 Day</span>
          <span>90 Days</span>
          <span>180 Days</span>
          <span>1 Year (365 Days)</span>
        </div>
      </div>

      {/* Numeric Highlights Cards Grid */}
      <div id="calculator-stats-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        
        {/* Card 1: Money Saved */}
        <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800/80 flex flex-col justify-between hover:border-emerald-500/30 transition-all">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-mono tracking-wider uppercase text-slate-400">Wealth Restored</span>
            <div className="p-1.5 bg-emerald-950/55 rounded-lg border border-emerald-900/50">
              <DollarSign className="w-4 h-4 text-emerald-400" />
            </div>
          </div>
          <div>
            <div className="text-3xl font-mono text-emerald-400 font-bold leading-none">
              ${totalMoneySaved}
            </div>
            <p className="text-[10px] text-slate-500 mt-1.5">Saved based on simulated quit timeframe.</p>
          </div>
        </div>

        {/* Card 2: Life Years Regained */}
        <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800/80 flex flex-col justify-between hover:border-sky-500/30 transition-all">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-mono tracking-wider uppercase text-slate-400">Life Restored</span>
            <div className="p-1.5 bg-sky-950/55 rounded-lg border border-sky-900/50">
              <HeartPulse className="w-4 h-4 text-sky-400" />
            </div>
          </div>
          <div>
            <div className="text-xl font-mono text-sky-300 font-bold leading-tight">
              {savedDays > 0 ? `${savedDays}d ` : ""}{savedHours}h {savedRemainingMinutes}m
            </div>
            <p className="text-[10px] text-slate-500 mt-1.5">Regained based on 11 mins added back per cigarette.</p>
          </div>
        </div>

        {/* Card 3: Cigs Avoided */}
        <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800/80 flex flex-col justify-between hover:border-amber-500/30 transition-all">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-mono tracking-wider uppercase text-slate-400">Poisons Avoided</span>
            <div className="p-1.5 bg-amber-950/55 rounded-lg border border-amber-900/50">
              <Coffee className="w-4 h-4 text-amber-400" />
            </div>
          </div>
          <div>
            <div className="text-3xl font-mono text-amber-400 font-bold leading-none">
              {totalCigsAvoided}
            </div>
            <p className="text-[10px] text-slate-500 mt-1.5">Cigarettes left in the past.</p>
          </div>
        </div>

        {/* Card 4: Sticky Tar Prevented */}
        <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800/80 flex flex-col justify-between hover:border-red-500/30 transition-all">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-mono tracking-wider uppercase text-slate-400">Sticky Tar Avoided</span>
            <div className="p-1.5 bg-red-950/55 rounded-lg border border-red-900/50">
              <Trash2 className="w-4 h-4 text-red-400" />
            </div>
          </div>
          <div>
            <div className="text-3xl font-mono text-red-400 font-bold leading-none">
              {tarSavedGrams}g
            </div>
            <p className="text-[10px] text-slate-500 mt-1.5">Sticky black residue kept out of throat tissues.</p>
          </div>
        </div>

      </div>

      {/* Projection List Card */}
      <div id="savings-projections-panel" className="bg-slate-900/40 p-4 border border-slate-800/60 rounded-2xl">
        <h4 className="text-xs font-mono uppercase tracking-widest text-[#00f2fe] mb-3">
          Future Compound Rewards Strategy
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {milestonesList.map((m, i) => (
            <div key={i} className="p-3 bg-slate-950/80 rounded-xl border border-slate-800">
              <span className="text-xs text-slate-400 block font-sans">{m.label} Saving</span>
              <span className="text-xl font-bold text-emerald-400 font-mono mt-0.5 block">${m.money}</span>
              <p className="text-[10px] text-slate-500 mt-1 leading-normal italic">{m.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
