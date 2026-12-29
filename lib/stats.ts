// lib/stats.ts
// Figures shown on the homepage. Only figures with a source we have opened and checked.
// Removed in Dec 2026 for lack of a source: "80+ young people reached", "Top 50 from 4,300", "<1% access services".

export type Stat = { figure: string; label: string; source: string; url: string };

export const STATS: Stat[] = [
  {
    figure: "4",
    label: "psychiatrists for 19 million people in Malawi",
    source: "The Lancet Global Health, 2024",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10995959/",
  },
  {
    figure: "1 in 10",
    label: "people who need mental health help get it",
    source: "The Nation, 2026",
    url: "https://mwnation.com/we-are-all-mad-here/",
  },
  {
    figure: "70%+",
    label: "of patients admitted to Zomba Mental Hospital are young people",
    source: "Nyasa Times, 2026",
    url: "https://www.nyasatimes.com/school-desks-to-psychiatric-wards-dr-raphael-piringu-reveals-70-of-zomba-mental-hospital-patients-are-students/",
  },
  {
    figure: "1 of 12",
    label: "Learning Planet Youth Design Challenge ambassadors, 2025\u201326",
    source: "Learning Planet Institute",
    url: "https://www.learningplanetinstitute.org/en/programs/learning-planet-youth-design-challenge",
  },
];
