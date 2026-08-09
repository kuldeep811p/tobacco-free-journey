export interface LongTermBenefits {
  year1: string;
  year5: string;
  year10: string;
}

export interface QuitPlan {
  motivationalTagline: string;
  customAspirationalQuote: string;
  specificHealthMilestone: string;
  environmentalImpact: string;
  chemicalFacts: string[];
  longTermBenefits: LongTermBenefits;
  personalPledge: string;
}

export interface UserProgress {
  name: string;
  cigarettesPerDay: number;
  packCost: number;
  yearsSmoking: number;
  selectedGoal: string;
  quitDate: string; // ISO string
}

export type ThemeName = "emerald-dawn" | "indigo-calm" | "amber-warm" | "minimal-ash";

export interface PosterTheme {
  id: ThemeName;
  name: string;
  bgGradient: string;
  accentColor: string;
  cardBg: string;
  textColor: string;
  quoteColor: string;
  accentText: string;
  glowColor: string;
}
