// Fixed curriculum data: the four tracks and the Level 0-6 ladder.
// The same data is in the Wise AI Mac app.

export type LadderLevel = { id: number; name: string; summary: string };

export const ladder: LadderLevel[] = [
  { id: 0, name: "Never used AI", summary: "Start here. What AI is and is not." },
  { id: 1, name: "First conversation", summary: "Type your first prompts and read the answers." },
  { id: 2, name: "Everyday helper", summary: "Use AI for real everyday tasks." },
  { id: 3, name: "Check and verify", summary: "AI can be wrong. Test every answer." },
  { id: 4, name: "Real projects", summary: "Use AI on a real piece of work from start to finish." },
  { id: 5, name: "Teach someone else", summary: "Explain and show the skill to another person." },
  { id: 6, name: "Build with AI", summary: "Build your own helpers, systems and workflows." },
];

export type Track = {
  id: "A" | "B" | "C" | "D";
  name: string;
  icon: string;
  color: string;
  who: string;
  wants: string;
  readingLevel: string;
  device: string;
  size: string;
  units: string[]; // index = level 0..6
  rules: string[];
};

export const tracks: Track[] = [
  {
    id: "A", name: "Personal", icon: "👤", color: "#2f6fde",
    who: "Adults of any age, including seniors and parents, new or nervous about AI.",
    wants: "Use AI for daily life, avoid scams, keep up with their kids and their job.",
    readingLevel: "Grade 8", device: "Phone first", size: "About 30 lessons",
    units: [
      "What AI is and is not. Talking to AI like a person. Your first question.",
      "Write emails and texts. Plan meals and a grocery list. Explain a bill, a letter or a doctor's note in plain words. Trip and event planning.",
      "Money and home: make a budget. Compare prices and phone plans. Understand a contract before signing.",
      "Check and stay safe: AI makes things up, how to check. Deepfakes, voice-clone scams, fake texts. Privacy. Kids and AI.",
      "Work and learning: resume and cover letter. Practice a job interview with AI. Learn any skill with AI as a tutor.",
      "Create: photos, cards, short videos. Family history and stories.",
      "Go further: voice assistants and agents. Picking the right tool. Where AI is going.",
    ],
    rules: [],
  },
  {
    id: "B", name: "GED level", icon: "🎓", color: "#e07b12",
    who: "Adult education and GED students, people in jail or prison, and people coming home (reentry).",
    wants: "Job skills, a second chance, not being left behind.",
    readingLevel: "Grade 5-8, audio for every lesson", device: "Facility tablet (offline), paper workbook, phone after release",
    size: "About 24 lessons, offline-ready",
    units: [
      "What is AI? AI in plain words. Where you already see it. Words to know.",
      "Talking to AI: how to ask a good question. Practice chats (pre-written, offline).",
      "AI for a job: resume with no work history or a gap. Cover letter. Practice interview. Job applications.",
      "AI for coming home: services, housing and benefits. Letters to a probation officer, landlord, court or employer. A 90-day budget. ID and a bank account.",
      "Truth and trust: AI can be wrong. Spot fake news and scams. Keep private information private. Do not use AI to cheat.",
      "AI to study: use AI as a study buddy for the GED, the right way.",
      "Jobs with AI: jobs that use AI tools. Free certificates to earn after release.",
    ],
    rules: ["Works with no internet: printouts and pre-written practice chats.", "Anything for jail use needs facility approval."],
  },
  {
    id: "C", name: "Small Business", icon: "🏪", color: "#1f9d55",
    who: "Owners and staff of small businesses, starting with Thomas's 50 industries.",
    wants: "Save time, win customers, answer the phone, get paid faster.",
    readingLevel: "Grade 8-10", device: "Laptop and phone", size: "About 30 lessons plus industry packs",
    units: [
      "Why AI now: what AI can and cannot do for a small business. Costs. Myths.",
      "Quick wins: emails, social posts, review replies, job ads, a FAQ page.",
      "Customers: AI receptionist and missed-call text back. Booking and reminders. Website chat. Follow-up and reviews.",
      "Money and admin: invoices and payment reminders. Bookkeeping help. Quotes and estimates. Reading contracts.",
      "Marketing: short videos, Google Business Profile, email newsletters, ads.",
      "Safe and legal: customer privacy, HIPAA for health offices, what not to automate, a staff AI policy.",
      "Build your system: map your workflow, pick tools, set up one automation, measure the time saved.",
    ],
    rules: [],
  },
  {
    id: "D", name: "Christian", icon: "📖", color: "#7c4dcc",
    who: "Adult evangelical Christians: members, small group leaders, Sunday school teachers, pastors and staff, parents, jail and prison ministry volunteers.",
    wants: "Use AI to serve God and others; study the Bible without being misled; protect their families.",
    readingLevel: "Grade 8 (GED-level edition for jail ministry)", device: "Phone and laptop; printable group guide",
    size: "About 28 lessons, KJV only",
    units: [
      "A biblical view of AI. Man is made in God's image; a machine is not. Fear or faith? (Genesis 1:27; 2 Timothy 1:7)",
      "Discernment first: AI can be confident and wrong. Never treat an AI \"Bible verse\" as Scripture until you check it in the KJV. (Acts 17:11; 1 John 4:1; Proverbs 30:5-6)",
      "AI for Bible study the right way: cross references, word studies, history and outlines, each checked in the KJV. (2 Timothy 2:15; Psalm 119:105)",
      "Truth and honesty: deepfakes, fake quotes, AI-written content passed off as your own. (Exodus 20:16; Ephesians 4:25)",
      "Serve the church: newsletters, announcements, schedules, follow-up, handouts, translation for outreach. (Colossians 3:23)",
      "Share the gospel: AI prepares; people witness. (Mark 16:15; 1 Peter 3:15; Matthew 28:19-20)",
      "Guard your home and lead others: kids, screens and AI companions. A church AI policy. (Philippians 4:8; James 1:5)",
    ],
    rules: [
      "KJV only. Paste every verse from the KJV; never use verses typed by AI.",
      "AI is a tool, not an authority. Scripture is the final word (the Berean habit).",
      "AI never replaces prayer, the Holy Spirit, personal Bible reading, the pastor or the local church.",
    ],
  },
];

export const trackById = (id: string) => tracks.find((t) => t.id === id.toUpperCase());

// Suggested prices. To test, not decided.
export const plans = [
  { id: "free", name: "Free", price: "$0", note: "Levels 0-1 in every track", features: ["Lessons for Levels 0 and 1", "Quizzes and progress", "Track B (GED level) free to the learner"] },
  { id: "plus", name: "Plus", price: "$7.99 a month or $59 a year", note: "Personal and Christian tracks", features: ["All levels in Tracks A and D", "Practice box with a real AI", "Certificates at each level"] },
  { id: "business", name: "Small Business", price: "$29 a month, $10 per extra seat", note: "Track C with an industry pack", features: ["All of Track C", "Industry pack", "Invite staff and see progress"] },
  { id: "church", name: "Church", price: "$49-$149 a month by size", note: "Track D for a whole church", features: ["All members", "Small group leader guides", "Church AI policy template"] },
];
