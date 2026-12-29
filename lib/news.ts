// lib/news.ts
// Malawian news reports on mental health shown in the homepage "In the news" panel.
// Every headline, date and quote was checked against the original article (Dec 2026).
// To add a story: copy the headline exactly, the date as printed, and a short exact quote (max 25 words).
// Leave out method details and victims' names.

export type NewsItem = { headline: string; outlet: string; date: string; url: string; quote: string };

export const NEWS: NewsItem[] = [
  {
    headline: "School Desks to Psychiatric Wards: Dr Raphael Piringu Reveals 70% of Zomba Mental Hospital Patients Are Students",
    outlet: "Nyasa Times",
    date: "2026-01-18",
    url: "https://www.nyasatimes.com/school-desks-to-psychiatric-wards-dr-raphael-piringu-reveals-70-of-zomba-mental-hospital-patients-are-students/",
    quote: "Out of 465 patients currently admitted, more than 70 percent are young people",
  },
  {
    headline: "Suicide Cases Rise Again in Malawi — Small Increase, Bigger Warning Sign",
    outlet: "Nyasa Times",
    date: "2026-05-06",
    url: "https://www.nyasatimes.com/suicide-cases-rise-again-in-malawi-small-increase-bigger-warning-sign/",
    quote: "Yet, only 1 in 10 people who need help actually get it.",
  },
  {
    headline: "Malawi unveils urgent plan to tackle suicide crisis among men",
    outlet: "Nyasa Times",
    date: "2026-07-18",
    url: "https://www.nyasatimes.com/malawi-unveils-urgent-plan-to-tackle-suicide-crisis-among-men/",
    quote: "government will launch a national TOLL-FREE mental health helpline",
  },
  {
    headline: "Young Malawians under pressure",
    outlet: "Malawi24",
    date: "2026-07-16",
    url: "https://malawi24.com/2026/07/16/young-malawians-under-pressure/",
    quote: "demand for mental health services continues to outstrip available resources",
  },
  {
    headline: "Mental Health Act: gains, gaps, way forward",
    outlet: "Times 360 Malawi",
    date: "2026-06-22",
    url: "https://times.mw/mental-health-act-gains-gaps-way-forward/",
    quote: "Community leaders and traditional healers are often the first source of support for people experiencing mental health challenges, particularly in rural areas.",
  },
  {
    headline: "Betting, Financial Strain Fueling Mental Health Crisis Among Mzuni Students",
    outlet: "Zodiak Online",
    date: "2025-11-24",
    url: "https://www.zodiakmalawi.com/national-news/news-in-the-northern-region/betting-financial-strain-fueling-mental-health-crisis-among-mzuni-students",
    quote: "betting, financial challenges and relationship problems as key factors driving the rise of mental health issues among students in institutions across the country.",
  },
  {
    headline: "Youth project targets HIV, sexual health and mental health in Blantyre's hardest-hit areas",
    outlet: "Nyasa Times",
    date: "2026-12-24",
    url: "https://www.nyasatimes.com/youth-project-targets-hiv-sexual-health-and-mental-health-in-blantyres-hardest-hit-areas/",
    quote: "Roughly one in five experiences a disorder, including anxiety, depression, behavioural challenges and suicidal thoughts.",
  },
  {
    headline: "Mental health crisis deepeningin Malawi’s young generation",
    outlet: "The Nation",
    date: "2026-01-25",
    url: "https://mwnation.com/mental-health-crisis-deepeningin-malawis-young-generation/",
    quote: "Across Malawi, clinicians and counsellors say they are seeing a surge in young people arriving at clinics with severe depression, substance‑use problems and suicidal behaviour.",
  },
];
