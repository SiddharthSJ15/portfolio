type Section = { id: string; title: string };

export const sections = {
  hero: { id: "hero" },
  experience: { id: "experience", title: "Experience" },
  projects: { id: "projects", title: "Projects" },
  skills: { id: "skills", title: "Skills" },
  contact: { id: "contact", title: "Contact" },
};

export const navSections: Section[] = [
  sections.experience,
  sections.projects,
  sections.skills,
  sections.contact,
];

export const ui = {
  openMenu: "Menu",
  closeMenu: "Close",
  themeToggle: "Toggle dark mode",
  resume: "Resume",
  education: "Education",
  builtWith: "Built with Next.js and Tailwind CSS.",
  backToTop: "Back to top",
};
