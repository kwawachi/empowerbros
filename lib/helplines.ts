// lib/helplines.ts
// One vetted list of support services, shared by the Get Help page, the site
// footer and Empower AI. Empower AI may only quote numbers that appear here.
//
// Sources were checked in December 2026 (see docs/empower-ai.md).
// Test-call every number before each release and update LAST_CHECKED.

export const LAST_CHECKED = "December 2026";

export type Service = {
  name: string;
  phones: string[]; // display format, Malawi local
  sms?: string;
  whatsapp?: string;
  email?: string;
  web?: string;
  where: string;
  forWhat: string;
  hours?: string;
  cost: "Free" | "Not published" | "Fee-based" | "Free for students";
  note?: string;
};

export type Category = { id: string; title: string; intro: string; services: Service[] };

export const CRISIS_LINES = {
  lifeline: { name: "Lifeline Malawi", phones: ["0999 399 765", "0885 400 502"], sms: "0881 270 210" },
  child: { name: "Tithandizane Child and Youth Helpline", phones: ["116"] },
  youth: { name: "YONECO Youth Helpline", phones: ["393"] },
  drugs: { name: "Drug and Substance Abuse Hotline", phones: ["6600"] },
  gbv: { name: "GBV Crisis Line", phones: ["5600"] },
  police: { name: "Police emergency", phones: ["997"] },
};

export const DIRECTORY: Category[] = [
  {
    id: "talk-now",
    title: "Talk to someone now",
    intro: "Free and confidential. The short codes work on every Malawian network.",
    services: [
      {
        name: "Lifeline Malawi",
        phones: ["0999 399 765", "0885 400 502"],
        sms: "0881 270 210",
        where: "Nationwide",
        forWhat: "Suicidal thoughts, depression, anxiety, abuse, grief. Any topic, anyone.",
        cost: "Free",
        note: "The only Malawian line focused on suicide prevention.",
      },
      {
        name: "Tithandizane Child and Youth Helpline (YONECO)",
        phones: ["116"],
        where: "Nationwide",
        forWhat: "Children and young people in distress, and reporting abuse.",
        hours: "24 hours",
        cost: "Free",
        note: "English and Chichewa.",
      },
      {
        name: "YONECO Youth Helpline",
        phones: ["393"],
        where: "Nationwide",
        forWhat: "Young people: relationships, sexual health, stress and referrals.",
        hours: "Monday to Saturday, 24 hours",
        cost: "Free",
      },
      {
        name: "Drug and Substance Abuse Hotline (YONECO)",
        phones: ["6600"],
        where: "Nationwide",
        forWhat: "Alcohol, chamba and other drugs, and worried family members.",
        cost: "Free",
      },
      {
        name: "GBV Crisis Line (YONECO)",
        phones: ["5600"],
        where: "Nationwide",
        forWhat: "Violence at home, sexual violence, child marriage.",
        hours: "24 hours",
        cost: "Not published",
      },
      {
        name: "Police emergency",
        phones: ["997", "990"],
        where: "Nationwide",
        forWhat: "Immediate danger to life.",
        hours: "24 hours",
        cost: "Free",
        note: "If a number does not answer, go to the nearest hospital.",
      },
    ],
  },
  {
    id: "hospitals",
    title: "Hospital and clinical care",
    intro: "For treatment, assessment and medication. Public wards are generally free for Malawian citizens; confirm when you call.",
    services: [
      {
        name: "Zomba Mental Hospital",
        phones: ["0545 358 810", "0111 624 714", "0111 624 344"],
        where: "Chambo Road, Zomba",
        forWhat: "National referral psychiatric hospital: inpatient and outpatient care, substance use.",
        hours: "24 hours, 7 days",
        cost: "Not published",
      },
      {
        name: "St John of God Hospitaller Services, Lilongwe",
        phones: ["0992 460 253", "0992 460 254"],
        email: "sjog@sjog.mw",
        where: "Area 43, off Ufulu Road, next to Emmanuel Teachers Training College",
        forWhat: "Mental health clinic, inpatient unit, Addiction Recovery Centre, psychosocial counselling.",
        cost: "Not published",
        note: "Referrals from KCH and Zomba get subsidised care.",
      },
      {
        name: "St John of God Hospitaller Services, Mzuzu",
        phones: ["0111 611 690", "0999 896 224"],
        where: "Chibanja, Mzuzu",
        forWhat: "Referral mental health hospital for the Northern Region.",
        cost: "Not published",
      },
      {
        name: "Queen Elizabeth Central Hospital, Mental Health and Psychiatry",
        phones: ["0880 234 250"],
        where: "Ginnery Corner, Blantyre",
        forWhat: "Outpatient psychiatry and referrals.",
        cost: "Not published",
      },
      {
        name: "Kamuzu Central Hospital, Psychiatry",
        phones: ["01 754 900"],
        where: "Mzimba Road, Lilongwe",
        forWhat: "Outpatient psychiatry and referrals. Ask for the mental health clinic.",
        cost: "Not published",
      },
      {
        name: "Your district hospital",
        phones: [],
        where: "All districts",
        forWhat: "Mental health clinic run by a mental health nurse or clinical officer.",
        cost: "Not published",
        note: "Clinic days vary. Ask at reception for the mental health clinic.",
      },
    ],
  },
  {
    id: "community",
    title: "Support groups and youth organisations",
    intro: "Peer support, awareness and referral. These are not emergency services.",
    services: [
      {
        name: "Mental Health Users and Carers Association (MeHUCA)",
        phones: [],
        where: "Blantyre, with peer groups in several districts",
        forWhat: "Peer support for people living with mental health conditions and their families.",
        cost: "Free",
      },
      {
        name: "He Matters Foundation",
        phones: ["0997 071 657"],
        where: "Central Region",
        forWhat: "Mental health support for men.",
        cost: "Not published",
      },
      {
        name: "Let's Talk Mental Health Malawi (LEHEMA)",
        phones: ["0883 529 443"],
        whatsapp: "0883 529 443",
        where: "Lilongwe",
        forWhat: "Youth mental health education and psychological first aid.",
        cost: "Not published",
      },
      {
        name: "As We Grow: Let's Talk About It",
        phones: ["0997 162 869"],
        email: "aswegrowletstalkaboutit@gmail.com",
        where: "Blantyre",
        forWhat: "Youth-led mental health conversations.",
        cost: "Not published",
      },
      {
        name: "Suicide Prevention Group Mponela",
        phones: ["0888 114 626", "0999 299 770"],
        email: "suicidepreventiongroupmw@gmail.com",
        where: "Mponela, Dowa",
        forWhat: "Community suicide prevention.",
        cost: "Not published",
      },
      {
        name: "Friends of Hope",
        phones: ["0994 557 580"],
        where: "Area 51, Street No. 5, Lilongwe",
        forWhat: "Psychosocial support.",
        cost: "Not published",
      },
    ],
  },
  {
    id: "students",
    title: "Students",
    intro: "Campus counselling is free. Start with your campus clinic or student affairs office.",
    services: [
      {
        name: "MUBAS Mental Health Services",
        phones: ["0111 880 828"],
        where: "Blantyre campus: clinic, Chaplain's office or Student Affairs",
        forWhat: "Individual counselling and referral to specialists.",
        cost: "Free for students",
      },
      {
        name: "University of Malawi (UNIMA) Clinic",
        phones: [],
        where: "Zomba campus, about 400 m from the main entrance",
        forWhat: "Primary care and counselling.",
        cost: "Free for students",
      },
      {
        name: "Other universities and colleges",
        phones: [],
        where: "LUANAR, Mzuzu University, KUHeS and others",
        forWhat: "Ask the Dean of Students office or campus clinic for counselling.",
        cost: "Free for students",
      },
      {
        name: "Secondary schools",
        phones: [],
        where: "Your school",
        forWhat: "Talk to your guidance and counselling teacher.",
        cost: "Free",
      },
    ],
  },
  {
    id: "paid",
    title: "Paid counselling",
    intro: "Private counsellors work in Lilongwe, Blantyre and Zomba. Prices are not published, so ask about student or youth rates.",
    services: [
      {
        name: "KUHeS Private Clinic",
        phones: ["0888 002 284"],
        email: "clinicinfo@medcol.mw",
        where: "Mount Pleasant, Mahatma Gandhi Road, Blantyre",
        forWhat: "Psychiatry and psychology.",
        cost: "Fee-based",
      },
      {
        name: "Likuni Mission Hospital",
        phones: ["0996 383 202", "0992 556 138"],
        where: "Likuni, Lilongwe",
        forWhat: "Hospital care with mental health referral.",
        cost: "Fee-based",
      },
      {
        name: "Harmony Mental Health Wellness Solution",
        phones: ["0999 841 093"],
        web: "https://harmonymw.org/",
        where: "Victoria Avenue, Blantyre",
        forWhat: "Clinical psychology.",
        cost: "Fee-based",
      },
      {
        name: "Nditha Rehabilitation Centre",
        phones: ["0991 289 123"],
        where: "Vwaza Road, Namiwawa, Blantyre",
        forWhat: "Residential addiction rehabilitation and mental health clinic.",
        cost: "Fee-based",
      },
    ],
  },
];

/** tel: link for a Malawian number shown in local format. */
export function telHref(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.length <= 4) return `tel:${digits}`; // short codes
  return `tel:+265${digits.replace(/^0/, "")}`;
}

/** Every vetted number as bare digits, used to stop the AI inventing numbers. */
export function allowedNumberDigits(): Set<string> {
  const set = new Set<string>();
  const add = (p?: string) => {
    if (!p) return;
    const d = p.replace(/\D/g, "");
    set.add(d);
    set.add(d.replace(/^0/, "265"));
    set.add(d.replace(/^0/, ""));
  };
  for (const c of DIRECTORY) for (const s of c.services) {
    s.phones.forEach(add);
    add(s.sms);
    add(s.whatsapp);
  }
  // EmpowerBros team lines
  add("0997 079 810");
  add("0990 374 881");
  return set;
}
