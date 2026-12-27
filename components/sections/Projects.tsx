import Image from "next/image";
import Section from "@/components/Section";
import TextLink from "@/components/TextLink";
import { allProjects, projects } from "@/content/projects";
import { sections } from "@/content/site";

// Wide and narrow tiles swap sides on every row.
const widths = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7"];

export default function Projects() {
  return (
    <Section id={sections.projects.id} title={sections.projects.title}>
      <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-12">
        {projects.map((project, index) => (
          <li
            key={project.name}
            className={`rise-on-scroll flex flex-col overflow-hidden rounded-tile bg-surface ${widths[index % 4]}`}
          >
            <Image
              src={project.image}
              alt=""
              width={800}
              height={500}
              className="h-56 w-full object-cover lg:h-80"
            />
            <div className="flex grow flex-col p-6 lg:p-7">
              <h3 className="text-2xl font-semibold">{project.name}</h3>
              <p className="mt-2 text-pretty text-muted">{project.text}</p>
              <p className="mt-4 mb-5 text-sm">{project.built.join(", ")}</p>
              <ul className="mt-auto flex gap-6">
                {project.links.map((link) => (
                  <li key={link.href}>
                    <TextLink href={link.href} external>
                      <span className="sr-only">{project.name} </span>
                      {link.label}
                    </TextLink>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ul>
      <p className="rise-on-scroll mt-10">
        <TextLink href={allProjects.href} external>
          {allProjects.label}
        </TextLink>
      </p>
    </Section>
  );
}
