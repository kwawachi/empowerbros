// lib/ai/knowledge.ts
// Empower AI's vetted knowledge library. Every passage is written in our own
// words from openly licensed or public sources, and records where it came from.
// Add passages here (never paste copyrighted text). Keep each one short.
//
// Licences: WHO materials cited here are CC BY-NC-SA 3.0 IGO. Adaptations are
// for non-commercial use, must credit WHO, and must not imply WHO endorsement.

export type Passage = {
  id: string;
  topic: string;
  keywords: string[];
  text: string;
  source: string;
};

const DWM = "Adapted from WHO, Doing What Matters in Times of Stress (2020), CC BY-NC-SA 3.0 IGO";
const HAT = "Adapted from WHO and UNICEF, Helping Adolescents Thrive Toolkit (2021), CC BY-NC-SA 3.0 IGO";
const MHGAP = "Informed by WHO, mhGAP Intervention Guide 2.0 (2016), CC BY-NC-SA 3.0 IGO";
const EB = "EmpowerBros programme information";
const LOCAL = "EmpowerBros support directory, checked December 2026";

export const PASSAGES: Passage[] = [
  {
    id: "grounding",
    topic: "Grounding when emotions are strong",
    keywords: ["stress", "stressed", "anxious", "anxiety", "panic", "overwhelmed", "angry", "emotions", "calm", "breathing", "breathe", "worry", "nervous"],
    text:
      "When feelings are very strong, grounding helps. 1) Notice and name what you feel and think, for example 'I am noticing fear'. 2) Slow down and connect with your body: press your feet into the floor, stretch, breathe out slowly. 3) Refocus on the world around you: name five things you can see and three things you can hear. Repeat a few times. It does not remove the problem, but it helps you feel steadier so you can choose what to do next.",
    source: DWM,
  },
  {
    id: "unhooking",
    topic: "Unhooking from difficult thoughts",
    keywords: ["thoughts", "thinking", "overthinking", "thinking too much", "fail", "failure", "useless", "can't stop", "mind", "racing"],
    text:
      "Difficult thoughts can 'hook' us and pull us away from what matters. To unhook: notice the thought, name it ('here is the I-will-fail story'), then gently refocus on what you are doing right now. Thoughts are not facts. Thinking too much is very common when life is hard, and noticing it is the first skill.",
    source: DWM,
  },
  {
    id: "values",
    topic: "Acting on your values",
    keywords: ["purpose", "meaning", "motivation", "lost", "direction", "goals", "future", "stuck"],
    text:
      "Values are the kind of person you want to be, such as caring, brave or hard-working. When stress is high, pick one small action today that matches a value, like helping a sibling or studying for 20 minutes. Small steps that match your values build a sense of meaning, even when problems remain.",
    source: DWM,
  },
  {
    id: "kindness",
    topic: "Being kind to yourself",
    keywords: ["hate myself", "ashamed", "shame", "guilt", "guilty", "self criticism", "not good enough", "worthless", "blame"],
    text:
      "Talk to yourself the way you would talk to a good friend who is struggling. Put a hand on your chest, acknowledge that this is painful, and say something kind like 'this is hard, and I am doing my best'. Self-kindness is not weakness. It helps people recover from setbacks.",
    source: DWM,
  },
  {
    id: "making-room",
    topic: "Making room for painful feelings",
    keywords: ["sad", "sadness", "pain", "hurt", "crying", "cry", "lonely", "feelings"],
    text:
      "Fighting a painful feeling often makes it bigger. Try making room for it: notice where you feel it in your body, breathe into that place, and let it be there for a moment without judging it. Feelings rise and fall like waves.",
    source: DWM,
  },
  {
    id: "sleep",
    topic: "Sleep",
    keywords: ["sleep", "can't sleep", "insomnia", "night", "tired", "awake", "rest"],
    text:
      "For better sleep: go to bed and wake up at similar times, stop using your phone 30 minutes before bed, avoid strong tea, coffee or energy drinks in the evening, and if you cannot sleep after a while, get up and do something calm until you feel sleepy. If poor sleep lasts more than two weeks and affects daily life, see a health worker.",
    source: MHGAP,
  },
  {
    id: "exams",
    topic: "Exam and school stress",
    keywords: ["exam", "exams", "msce", "jce", "results", "school", "study", "studying", "class", "fees", "university", "college", "assignment", "teacher"],
    text:
      "Exam stress is very common. Break study into short blocks with breaks, start with the subject you find hardest, sleep well before exams, and talk to a teacher or classmates about what you do not understand. One exam does not decide your whole future. If you fail, there are other paths, including rewriting. If school worries make you think of dropping out or hurting yourself, talk to a guidance teacher or call 116 or Lifeline.",
    source: HAT,
  },
  {
    id: "money",
    topic: "Unemployment and money stress",
    keywords: ["job", "jobs", "unemployed", "unemployment", "money", "poverty", "broke", "work", "ganyu", "business", "income"],
    text:
      "Not finding work after school or college is one of the biggest pressures young Malawians describe, and it is not a personal failure. It can help to break the problem into small steps: list skills you have, ask about youth programmes or cooperatives, and keep a daily routine. Talking to peers who face the same pressure reduces the feeling of being alone. Avoid using alcohol or drugs to cope, because they make low mood worse.",
    source: HAT,
  },
  {
    id: "family",
    topic: "Family pressure and conflict",
    keywords: ["parents", "family", "father", "mother", "mum", "dad", "home", "pressure", "expectations", "uncle", "aunt", "guardian"],
    text:
      "Family expectations can feel heavy. Choose a calm moment, use 'I feel' statements, and if talking directly is hard, ask a trusted adult such as an aunt, uncle, teacher or church leader to help. If anyone at home is hurting you, that is not your fault: call 116 if you are under 18, or the GBV Crisis Line 5600.",
    source: HAT,
  },
  {
    id: "relationships",
    topic: "Relationships and breakups",
    keywords: ["girlfriend", "boyfriend", "breakup", "broke up", "relationship", "partner", "love", "cheated", "dumped"],
    text:
      "Breakups hurt, and it is normal to feel sad, angry or confused for a while. Lean on friends, keep your routine, and limit checking their social media. A healthy relationship has respect and choice. Control, threats, violence or pressure into sex are never okay: the GBV Crisis Line 5600 and the Youth Helpline 393 can help.",
    source: HAT,
  },
  {
    id: "grief",
    topic: "Grief and loss",
    keywords: ["died", "death", "funeral", "grief", "grieving", "lost my", "passed away", "maliro", "miss them"],
    text:
      "Grief has no correct timetable. Sadness, anger, guilt and numbness are all normal. Mourning customs, prayer, talking about the person and keeping a routine can help. If grief stays very heavy for many months, or you feel you want to join the person who died, talk to a counsellor or Lifeline Malawi.",
    source: MHGAP,
  },
  {
    id: "substances",
    topic: "Alcohol, chamba and other drugs",
    keywords: ["alcohol", "drinking", "drunk", "beer", "kachasu", "chamba", "weed", "cannabis", "drugs", "smoke", "smoking", "high", "addicted", "addiction"],
    text:
      "Many young people use alcohol or chamba to cope with stress, but they make anxiety, low mood and sleep worse over time and can trigger serious mental illness. If you want to cut down, set a small goal, avoid places and people linked to using, and tell someone you trust. The Drug and Substance Abuse Hotline 6600 is free, and St John of God in Lilongwe runs an Addiction Recovery Centre.",
    source: MHGAP,
  },
  {
    id: "stigma",
    topic: "Stigma and seeking help",
    keywords: ["misala", "mad", "crazy", "curse", "witchcraft", "stigma", "ashamed to ask", "what will people say", "church", "pray", "prayer", "traditional healer"],
    text:
      "Mental health problems are health problems, like malaria or asthma. They are not madness, a curse or a weakness, and they can get better. Faith and family support can be a big strength, and getting help from a health worker can go alongside prayer. Seeing a counsellor or clinic is a brave step, not a shameful one.",
    source: EB,
  },
  {
    id: "men",
    topic: "Men's mental health",
    keywords: ["man", "men", "boys", "bro", "guys", "masculine", "men don't cry", "be strong", "real man"],
    text:
      "Many young men in Malawi are taught to hide pain and 'be strong'. Talking about feelings is not weakness. Most suicide deaths in Malawi are men, which is why speaking up matters. EmpowerBros peer circles and the He Matters Foundation offer spaces where men can talk without judgement.",
    source: EB,
  },
  {
    id: "bullying",
    topic: "Bullying, including online",
    keywords: ["bully", "bullied", "bullying", "teased", "online", "whatsapp", "facebook", "tiktok", "nudes", "threat", "blackmail"],
    text:
      "Bullying is never your fault. Keep evidence such as screenshots, block the person, and tell a trusted adult or teacher. If someone is threatening to share private photos or demanding money, do not pay, save the evidence and report it to the police or call 116 if you are under 18.",
    source: HAT,
  },
  {
    id: "loneliness",
    topic: "Loneliness",
    keywords: ["alone", "lonely", "no friends", "isolated", "nobody", "left out"],
    text:
      "Loneliness is painful and common. Small steps help: message one person today, join a group linked to something you enjoy such as sport, church or music, or join an EmpowerBros peer circle. Connection grows slowly through repeated small contact.",
    source: HAT,
  },
  {
    id: "helping-friend",
    topic: "Helping a friend who is struggling",
    keywords: ["my friend", "friend is", "worried about", "help someone", "brother", "sister", "classmate"],
    text:
      "To help a friend: listen more than you talk, do not judge, and ask how you can help. If they mention suicide or self-harm, ask them directly and stay with them, help them call Lifeline Malawi (0999 399 765) or 116, and tell a trusted adult. You do not have to keep a secret that puts their life at risk.",
    source: HAT,
  },
  {
    id: "when-professional",
    topic: "When to see a professional",
    keywords: ["depressed", "depression", "doctor", "counsellor", "counselor", "therapy", "therapist", "hospital", "clinic", "medication", "voices", "hearing voices", "psychiatrist"],
    text:
      "See a health worker if low mood, worry or poor sleep last two weeks or more and get in the way of school, work or relationships; if you hear voices or feel watched or followed; or if you use alcohol or drugs to get through each day. District hospitals have mental health clinics, and Zomba Mental Hospital, St John of God (Lilongwe and Mzuzu), Kamuzu Central Hospital and Queen Elizabeth Central Hospital offer specialist care. Never stop prescribed medicine without talking to your health worker.",
    source: MHGAP,
  },
  {
    id: "empowerbros",
    topic: "About EmpowerBros",
    keywords: ["empowerbros", "peer circle", "peer support", "join", "volunteer", "event", "events", "who are you", "what is this", "founder", "team"],
    text:
      "EmpowerBros is a youth-led, peer-led mental health initiative in Lilongwe, founded by Christopher Chisi. It runs weekly peer support circles of 8 to 10 young people in schools, sports and arts activities, and stigma-reduction workshops, and refers people to professional care. It was a USAID Youth Well-Being Prize top 50 finalist from 4,300 applications. Contact the team on 0997 079 810 or 0990 374 881, or empowerbrosmw@gmail.com.",
    source: EB,
  },
  {
    id: "services",
    topic: "Where to get help in Malawi",
    keywords: ["help", "helpline", "hotline", "number", "call", "who can i talk to", "support", "lilongwe", "blantyre", "mzuzu", "zomba", "free"],
    text:
      "Free lines: Lifeline Malawi 0999 399 765 or 0885 400 502 (SMS 0881 270 210); Child and Youth Helpline 116; Youth Helpline 393; Drug and Substance Abuse Hotline 6600; GBV Crisis Line 5600; police 997. Hospitals: Zomba Mental Hospital 0111 624 344; St John of God Lilongwe 0992 460 253, Mzuzu 0111 611 690; Queen Elizabeth Central Hospital psychiatry 0880 234 250. Students: campus clinics and student affairs offices offer free counselling. The full list is on the EmpowerBros Get Help page.",
    source: LOCAL,
  },
];
