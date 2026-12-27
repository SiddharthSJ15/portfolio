import ContactForm from "@/components/ContactForm";
import Section from "@/components/Section";
import TextLink from "@/components/TextLink";
import { contact } from "@/content/contact";
import { profile } from "@/content/profile";
import { sections } from "@/content/site";

export default function Contact() {
  return (
    <Section id={sections.contact.id} title={sections.contact.title}>
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="rise-on-scroll lg:col-span-5">
          <p className="text-2xl font-semibold text-balance">
            {contact.note}
          </p>
          <ul className="mt-6 flex flex-col gap-2">
            <li>
              <TextLink href={`mailto:${profile.email}`}>
                {profile.email}
              </TextLink>
            </li>
            {profile.links
              .filter((link) => link.sections.includes("contact"))
              .map((link) => (
                <li key={link.href}>
                  <TextLink href={link.href} external>
                    {link.label}
                  </TextLink>
                </li>
              ))}
          </ul>
        </div>
        <div className="rise-on-scroll lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </Section>
  );
}
