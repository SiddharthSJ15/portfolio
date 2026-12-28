type SkillGroup = { label: string; items: string[] };

export const skills: SkillGroup[] = [
  {
    label: "Languages",
    items: ["Dart", "Python", "JavaScript", "SQL", "Java", "C", "C++"],
  },
  {
    label: "Frameworks",
    items: [
      "Flutter",
      "Bloc/Cubit",
      "Provider",
      "React",
      "Next.js",
      "Django",
      "Django REST Framework",
    ],
  },
  {
    label: "AI",
    items: ["Multi-agent workflows", "MCP", "Agent evaluation"],
  },
  {
    label: "Backend and data",
    items: [
      "Supabase",
      "PostgreSQL",
      "Drift (SQLite)",
      "MySQL",
      "MongoDB",
      "REST APIs",
    ],
  },
  {
    label: "Tools and testing",
    items: ["Git", "GitHub", "Postman", "Flutter Test", "pgTAP"],
  },
];
