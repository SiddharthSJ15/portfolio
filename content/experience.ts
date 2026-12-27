type Job = {
  role: string;
  company: string;
  period: string;
  points: string[];
  tools: string[];
};

type Degree = { name: string; school: string; period: string };

// Newest first. *Phrases between asterisks* stand out from the rest of the text.
export const jobs: Job[] = [
  {
    role: "Software Engineer",
    company: "Ascimov Technologies (Intbox AI)",
    period: "April 2026 – now",
    points: [
      "Built *offline-first AI chat* that saves on the device and syncs across devices through Supabase.",
      "Work on *AI agents and their harness*, including multi-agent workflows, scheduled tasks, permission controls and an MCP client for outside tools.",
      "Built *Collections*, custom tables with filters, inline editing, file uploads and exports, which AI can fill from conversations.",
      "Wrote *Flutter and pgTAP tests*, and an evaluation pipeline with conversation-to-SQL benchmarks.",
    ],
    tools: ["Flutter", "Supabase", "Drift (SQLite)", "MCP", "pgTAP"],
  },
  {
    role: "Flutter Intern",
    company: "Ascimov Technologies (Intbox AI)",
    period: "November 2025 – March 2026",
    points: [
      "Built *responsive chat layouts* for phone and desktop, with multi-select and bulk actions.",
      "Built an *AI writing helper* that proofreads, rephrases and changes the tone of messages.",
      "Built the flow that turns *chat messages into inventory records*, and wrote Supabase database functions.",
    ],
    tools: ["Flutter", "Bloc/Cubit", "Supabase"],
  },
  {
    role: "Flutter Intern",
    company: "Portfolix.Tech",
    period: "January 2025 – July 2025",
    points: [
      "Built and maintained the *admin and student screens* of a learning platform in Flutter for web.",
      "Managed state with *Provider* and connected the screens to *REST APIs*.",
    ],
    tools: ["Flutter", "Provider", "REST APIs"],
  },
];

export const degrees: Degree[] = [
  {
    name: "Master of Computer Applications (MCA)",
    school:
      "St. Joseph’s College, Palai (APJ Abdul Kalam Technological University)",
    period: "2022 – 2024",
  },
  {
    name: "Bachelor of Computer Applications (BCA)",
    school: "BVM Holy Cross College (Mahatma Gandhi University)",
    period: "2018 – 2021",
  },
];
