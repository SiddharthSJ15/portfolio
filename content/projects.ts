type Link = { label: string; href: string };

type Project = {
  name: string;
  text: string;
  built: string[];
  image: string;
  links: Link[];
};

const github = "https://github.com/SiddharthSJ15";

// Strongest first.
export const projects: Project[] = [
  {
    name: "Team Scheduler",
    text: "Finds meeting times that work for everyone. People add the hours they are free, and the app merges and compares those hours to list every slot long enough for the meeting. Includes onboarding, tasks and collaborators.",
    built: ["Flutter", "Bloc/Cubit", "Supabase"],
    image: "/projects/team-scheduler.svg",
    links: [{ label: "GitHub", href: `${github}/team-scheduler` }],
  },
  {
    name: "MovieMate",
    text: "Tracks films and series. Titles are filled in from OMDb with their poster, genre, director and rating. Supports episode progress, watch status, reviews and filters.",
    built: ["React", "Vite", "Django REST Framework", "PostgreSQL"],
    image: "/projects/moviemate.svg",
    links: [
      { label: "Frontend", href: `${github}/moviemate-frontend` },
      { label: "Backend", href: `${github}/moviemate-backend` },
    ],
  },
  {
    name: "OLMS",
    text: "My main MCA project, an online learning platform with separate teacher and student dashboards. Covers courses, video chapters, enrolment, assignments, quizzes, ratings and notifications.",
    built: ["React", "Django REST Framework", "MySQL"],
    image: "/projects/olms.svg",
    links: [{ label: "GitHub", href: `${github}/OLMS` }],
  },
  {
    name: "Ayur Care",
    text: "A front-desk app for an Ayurvedic clinic. Staff sign in, search patients and register new ones with their treatments. It works out the discount, advance and balance, then prints a PDF invoice.",
    built: ["Flutter", "Provider", "Dio", "REST API"],
    image: "/projects/ayur-care.svg",
    links: [{ label: "GitHub", href: `${github}/ayur-care` }],
  },
];

export const allProjects = { label: "More on GitHub", href: github };
