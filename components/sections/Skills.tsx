import RecordRow from "@/components/RecordRow";
import Section from "@/components/Section";
import { sections } from "@/content/site";
import { skills } from "@/content/skills";

export default function Skills() {
  return (
    <Section id={sections.skills.id} title={sections.skills.title} raised>
      <dl>
        {skills.map((group) => (
          <RecordRow key={group.label} label={group.label}>
            {group.items.join(", ")}
          </RecordRow>
        ))}
      </dl>
    </Section>
  );
}
