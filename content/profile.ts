type Link = { label: string; href: string; sections: ("hero" | "contact")[] };

type Profile = {
  name: string;
  title: string;
  description: string;
  location: string;
  email: string;
  links: Link[];
  photoPath: string;
  photoAlt: string;
  resumePath: string;
  resumeLabel: string;
};

type Fact = { label: string; value: string };

export const profile: Profile = {
  name: "J Siddharth",
  title: "Software Engineer",
  description:
    "Software Engineer in Kerala building cross-platform apps with Flutter and Supabase.",
  location: "Kottayam, Kerala, India",
  email: "jsiddharth.dev@gmail.com",
  links: [
    {
      label: "GitHub",
      href: "https://github.com/SiddharthSJ15",
      sections: ["hero"],
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/siddharthsj15",
      sections: ["hero", "contact"],
    },
    {
      label: "Instagram",
      href: "https://www.instagram.com/siddharth_jayakumar",
      sections: ["contact"],
    },
  ],
  photoPath: "/siddharth-portrait.webp",
  photoAlt: "Portrait of J Siddharth",
  resumePath: "/Siddharth-Resume.pdf",
  resumeLabel: "Download resume",
};

export const intro =
  "I work on AI agents and the apps around them at Intbox AI. Over the past two years I’ve worked on a mix of mobile, web and backend, and I’m open to new roles.";

export const facts: Fact[] = [
  { label: "Experience", value: "2 years" },
  { label: "Main stack", value: "Flutter, Dart, Supabase" },
  { label: "AI", value: "Agents, harness, MCP, evaluation" },
  { label: "Location", value: profile.location },
];
