import Emphasis from "@/components/Emphasis";
import Section from "@/components/Section";
import { degrees, jobs } from "@/content/experience";
import { sections, ui } from "@/content/site";

export default function Experience() {
  return (
    <Section
      id={sections.experience.id}
      title={sections.experience.title}
      raised
    >
      <ol>
        {jobs.map((job) => (
          <li
            key={job.period}
            className="rise-on-scroll grid gap-6 border-t border-line py-10 lg:grid-cols-12 lg:gap-8 lg:py-12"
          >
            <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
              <h3 className="text-2xl font-semibold">{job.role}</h3>
              <p className="mt-1">{job.company}</p>
              <p className="mt-1 text-muted">{job.period}</p>
            </div>
            <div className="lg:col-span-7">
              <ul className="list-disc space-y-3 pl-5 text-pretty marker:text-muted">
                {job.points.map((point) => (
                  <li key={point}>
                    <Emphasis text={point} />
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm">{job.tools.join(", ")}</p>
            </div>
          </li>
        ))}
      </ol>
      <h3 className="rise-on-scroll mt-10 text-2xl font-semibold">{ui.education}</h3>
      <ul className="mt-6">
        {degrees.map((degree) => (
          <li
            key={degree.name}
            className="rise-on-scroll grid gap-x-8 gap-y-1 border-t border-line py-5 lg:grid-cols-12"
          >
            <p className="text-muted lg:order-last lg:col-span-2 lg:text-right">
              {degree.period}
            </p>
            <p className="lg:col-span-5">{degree.name}</p>
            <p className="text-muted lg:col-span-5">{degree.school}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
