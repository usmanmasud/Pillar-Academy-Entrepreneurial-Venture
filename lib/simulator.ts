/**
 * Pillar Pathway & Readiness Simulator engine.
 * Pure functions — the same logic can back the in-app Pillar OS onboarding flow
 * or move behind an API without changes to the UI.
 */

/* ------------------------------------------------------------------ */
/* Track A — Homeschool Curriculum Customizer                          */
/* ------------------------------------------------------------------ */

export const GRADE_GROUPS = [
  { id: "early", label: "Early Years", ages: "Ages 4–7", minutes: 25, hoursPerWeek: 12, baseline: 58 },
  { id: "primary", label: "Primary", ages: "Ages 8–11", minutes: 40, hoursPerWeek: 18, baseline: 64 },
  { id: "secondary", label: "Secondary", ages: "Ages 12–16", minutes: 55, hoursPerWeek: 24, baseline: 69 },
] as const;

export const LEARNING_FOCUSES = [
  { id: "stem", label: "STEM & Logic" },
  { id: "humanities", label: "Holistic Humanities" },
  { id: "entrepreneurship", label: "Creative Entrepreneurship" },
] as const;

export type GradeId = (typeof GRADE_GROUPS)[number]["id"];
export type FocusId = (typeof LEARNING_FOCUSES)[number]["id"];

type ByGrade = Record<GradeId, string>;
type DayPlan = { title: string; format: "Lesson" | "Project" | "Lab" | "Discussion" | "Assessment"; topic: ByGrade };

const FOCUS_WEEKS: Record<FocusId, { days: DayPlan[]; competencies: string[]; project: ByGrade }> = {
  stem: {
    competencies: ["Number Sense", "Logical Reasoning", "Scientific Inquiry", "Computational Thinking"],
    project: {
      early: "Build a 'shape city' and count its parts",
      primary: "Design a rain gauge and chart a week of weather",
      secondary: "Code a simple budget calculator and test edge cases",
    },
    days: [
      { title: "Number & Pattern", format: "Lesson", topic: { early: "Counting to 50 with objects", primary: "Fractions on a number line", secondary: "Linear equations & graphing" } },
      { title: "Science Inquiry", format: "Lab", topic: { early: "Sink or float? Predict & test", primary: "States of matter kitchen lab", secondary: "Controlled experiments & variables" } },
      { title: "Logic & Coding", format: "Project", topic: { early: "Unplugged sequencing games", primary: "Block coding: loops & events", secondary: "Python: functions & conditionals" } },
      { title: "Applied Maths", format: "Discussion", topic: { early: "Measuring with hands & feet", primary: "Area & perimeter of your home", secondary: "Ratios in real-world pricing" } },
      { title: "Mastery Check", format: "Assessment", topic: { early: "Show-and-tell portfolio review", primary: "Adaptive quiz + project demo", secondary: "Problem set + lab write-up" } },
    ],
  },
  humanities: {
    competencies: ["Reading Fluency", "Written Expression", "History & Civics", "Character & Ethics"],
    project: {
      early: "Illustrated family story book",
      primary: "Oral history interview with a grandparent",
      secondary: "Research essay on a local leader's legacy",
    },
    days: [
      { title: "Literacy Foundations", format: "Lesson", topic: { early: "Phonics blends & read-aloud", primary: "Main idea & summarising", secondary: "Argument structure & evidence" } },
      { title: "Story & Heritage", format: "Discussion", topic: { early: "Folktales and their lessons", primary: "African kingdoms & trade routes", secondary: "Independence movements compared" } },
      { title: "Writer's Workshop", format: "Project", topic: { early: "Draw-and-label journaling", primary: "Descriptive paragraph writing", secondary: "Persuasive op-ed drafting" } },
      { title: "Character & Civics", format: "Discussion", topic: { early: "Kindness and sharing circle", primary: "Rules, rights & responsibilities", secondary: "Ethics case study debate" } },
      { title: "Mastery Check", format: "Assessment", topic: { early: "Reading record + narration", primary: "Comprehension check + journal", secondary: "Timed essay + Socratic seminar" } },
    ],
  },
  entrepreneurship: {
    competencies: ["Creative Problem Solving", "Financial Literacy", "Communication", "Collaboration"],
    project: {
      early: "Run a pretend market stall with play money",
      primary: "Design & sell a handmade product to family",
      secondary: "Launch a micro-venture with a real customer",
    },
    days: [
      { title: "Spot a Problem", format: "Discussion", topic: { early: "What could make our home better?", primary: "Interview 3 people about a problem", secondary: "Customer discovery interviews" } },
      { title: "Money Matters", format: "Lesson", topic: { early: "Coins, notes & saving jars", primary: "Cost, price & profit basics", secondary: "Unit economics & simple P&L" } },
      { title: "Design Studio", format: "Project", topic: { early: "Craft a prototype toy", primary: "Sketch & build a product prototype", secondary: "Brand, pitch deck & landing page" } },
      { title: "Pitch Practice", format: "Discussion", topic: { early: "Tell us about your creation", primary: "60-second product pitch", secondary: "Investor-style pitch with Q&A" } },
      { title: "Mastery Check", format: "Assessment", topic: { early: "Portfolio photo + reflection", primary: "Venture journal review", secondary: "Pitch rubric + financials review" } },
    ],
  },
};

const DAILY_FOUNDATIONS: ByGrade = {
  early: "Morning circle · phonics · numeracy games · outdoor play",
  primary: "Reading block · maths fluency · journaling · movement",
  secondary: "Independent study · core maths & English · reflection log",
};

export type AcademyPlan = {
  grade: (typeof GRADE_GROUPS)[number];
  focus: (typeof LEARNING_FOCUSES)[number];
  foundations: string;
  project: string;
  week: { day: string; title: string; topic: string; format: DayPlan["format"]; minutes: number }[];
  competencies: { name: string; current: number; target: number }[];
  stats: { label: string; value: string }[];
};

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];

export function buildAcademyPlan(gradeId: GradeId, focusId: FocusId): AcademyPlan {
  const grade = GRADE_GROUPS.find((g) => g.id === gradeId)!;
  const focus = LEARNING_FOCUSES.find((f) => f.id === focusId)!;
  const spec = FOCUS_WEEKS[focusId];

  return {
    grade,
    focus,
    foundations: DAILY_FOUNDATIONS[gradeId],
    project: spec.project[gradeId],
    week: spec.days.map((d, i) => ({
      day: DAYS[i],
      title: d.title,
      topic: d.topic[gradeId],
      format: d.format,
      minutes: d.format === "Project" || d.format === "Lab" ? grade.minutes + 15 : grade.minutes,
    })),
    competencies: spec.competencies.map((name, i) => {
      const current = grade.baseline + ((i * 7 + name.length) % 17) - 6;
      return { name, current, target: Math.min(96, current + 14 + (i % 2) * 4) };
    }),
    stats: [
      { label: "Learning hrs / week", value: String(grade.hoursPerWeek) },
      { label: "Session length", value: `${grade.minutes} min` },
      { label: "Portfolio artifacts / term", value: gradeId === "early" ? "12" : gradeId === "primary" ? "16" : "20" },
      { label: "Parent insight report", value: "Weekly" },
    ],
  };
}

/* ------------------------------------------------------------------ */
/* Track B — Founder Incubation & Hub Pass Estimator                    */
/* ------------------------------------------------------------------ */

export const STARTUP_STAGES = [
  { id: "idea", label: "Idea Stage", blurb: "Validating a problem" },
  { id: "mvp", label: "MVP Built", blurb: "Product in users' hands" },
  { id: "revenue", label: "Early Revenue", blurb: "Paying customers" },
] as const;

export const SUPPORT_TRACKS = [
  { id: "incubation", label: "Incubation Cohort" },
  { id: "coworking", label: "Co-Working Membership" },
  { id: "mentorship", label: "Mentorship Track" },
] as const;

export type StageId = (typeof STARTUP_STAGES)[number]["id"];
export type SupportId = (typeof SUPPORT_TRACKS)[number]["id"];

type Phase = { title: string; milestones: [string, string]; deliverable: string };

const STAGE_PHASES: Record<StageId, Phase[]> = {
  idea: [
    { title: "Problem Discovery", milestones: ["20 customer interviews", "Sharpened problem statement"], deliverable: "Problem brief" },
    { title: "Solution Design", milestones: ["Value proposition canvas", "Low-fidelity prototype"], deliverable: "Clickable prototype" },
    { title: "MVP Sprint", milestones: ["No-code / lean MVP shipped", "10 pilot users onboarded"], deliverable: "Live MVP" },
    { title: "Validation & Pitch", milestones: ["Pilot metrics report", "Pitch deck v1"], deliverable: "Demo Day pitch" },
  ],
  mvp: [
    { title: "Product-Market Fit Diagnostics", milestones: ["Activation & retention baseline", "Ideal customer profile"], deliverable: "PMF scorecard" },
    { title: "Iterate & Instrument", milestones: ["Analytics & feedback loops", "2 pricing experiments"], deliverable: "Pricing model" },
    { title: "First Revenue", milestones: ["Repeatable sales script", "3 paying customers"], deliverable: "Sales playbook" },
    { title: "Investor Readiness", milestones: ["Traction narrative", "Lean data room"], deliverable: "Pre-seed pitch" },
  ],
  revenue: [
    { title: "Unit Economics", milestones: ["CAC / LTV analysis", "18-month financial model"], deliverable: "Financial model" },
    { title: "Growth Engine", milestones: ["3 channel experiments", "Hiring plan for key roles"], deliverable: "Growth dashboard" },
    { title: "Operations & Governance", milestones: ["Corporate compliance check", "Board / advisor structure"], deliverable: "Governance pack" },
    { title: "Fundraise Readiness", milestones: ["Investor pipeline (30+)", "Full data room"], deliverable: "Seed round launch" },
  ],
};

const SUPPORT_RHYTHM: Record<SupportId, string> = {
  incubation: "Weekly cohort workshop + peer review",
  coworking: "Build sprints from your Hub desk",
  mentorship: "Bi-weekly 1:1 with matched mentor",
};

type Pass = {
  name: string;
  tier: string;
  desk: string;
  mentorHours: number;
  roomHours: number;
  workshops: number;
  perks: string[];
};

const PASSES: Record<SupportId, Pass> = {
  incubation: {
    name: "Cohort Pass",
    tier: "Incubation",
    desk: "Flex desk · 3 days / week",
    mentorHours: 6,
    roomHours: 8,
    workshops: 12,
    perks: ["Demo Day pitch slot", "Founder peer circle", "Legal & accounting clinics"],
  },
  coworking: {
    name: "Builder Pass",
    tier: "Co-Working",
    desk: "Dedicated desk · Mon–Sat",
    mentorHours: 2,
    roomHours: 12,
    workshops: 4,
    perks: ["High-speed fibre + backup power", "Mail & business address", "Community events"],
  },
  mentorship: {
    name: "Mentor Track Pass",
    tier: "Mentorship",
    desk: "Flex desk · 2 days / week",
    mentorHours: 12,
    roomHours: 6,
    workshops: 4,
    perks: ["Matched industry mentor", "3 pitch reviews", "Investor-readiness audit"],
  },
};

const READINESS_DIMENSIONS = ["Problem & Market", "Product", "Traction", "Team", "Investor Readiness"] as const;

const STAGE_BASELINE: Record<StageId, number[]> = {
  idea: [35, 12, 5, 30, 8],
  mvp: [58, 50, 22, 42, 25],
  revenue: [72, 68, 55, 55, 40],
};

const SUPPORT_LIFT: Record<SupportId, number[]> = {
  incubation: [25, 22, 20, 15, 28],
  coworking: [12, 28, 18, 18, 10],
  mentorship: [20, 14, 15, 22, 32],
};

export type VenturePlan = {
  stage: (typeof STARTUP_STAGES)[number];
  support: (typeof SUPPORT_TRACKS)[number];
  phases: (Phase & { weeks: string; rhythm: string })[];
  pass: Pass & { hubHoursPerMonth: number };
  readiness: { name: string; current: number; target: number }[];
  score: { current: number; target: number };
};

export function buildVenturePlan(stageId: StageId, supportId: SupportId): VenturePlan {
  const stage = STARTUP_STAGES.find((s) => s.id === stageId)!;
  const support = SUPPORT_TRACKS.find((s) => s.id === supportId)!;
  const pass = PASSES[supportId];
  const deskDays = supportId === "coworking" ? 6 : supportId === "incubation" ? 3 : 2;

  const readiness = READINESS_DIMENSIONS.map((name, i) => {
    const current = STAGE_BASELINE[stageId][i];
    return { name, current, target: Math.min(95, current + SUPPORT_LIFT[supportId][i]) };
  });
  const avg = (key: "current" | "target") => Math.round(readiness.reduce((s, r) => s + r[key], 0) / readiness.length);

  return {
    stage,
    support,
    phases: STAGE_PHASES[stageId].map((p, i) => ({
      ...p,
      weeks: `Wk ${i * 3 + 1}–${i * 3 + 3}`,
      rhythm: SUPPORT_RHYTHM[supportId],
    })),
    pass: { ...pass, hubHoursPerMonth: deskDays * 4 * 8 + pass.roomHours },
    readiness,
    score: { current: avg("current"), target: avg("target") },
  };
}
