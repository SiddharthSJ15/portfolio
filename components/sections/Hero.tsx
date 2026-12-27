import { buttonVariants } from "@/components/Button";
import TextLink from "@/components/TextLink";
import { facts, intro, profile } from "@/content/profile";
import { sections } from "@/content/site";

export default function Hero() {
  return (
    <section
      id={sections.hero.id}
      className="flex min-h-svh flex-col px-5 pt-24 pb-8 md:px-8"
    >
      <div className="mx-auto flex w-full max-w-6xl grow flex-col justify-between gap-8">
        <div className="my-auto">
          <h1 className="text-display font-semibold">{profile.name}</h1>
          <p className="text-display font-semibold text-muted">
            {profile.title}
          </p>
          <p className="mt-6 max-w-2xl text-lg text-pretty md:text-xl text-muted">{intro}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3 md:gap-6">
            <a
              href={profile.resumePath}
              download
              className={buttonVariants.accent}
            >
              {profile.resumeLabel}
            </a>
            {profile.links
              .filter((link) => link.sections.includes("hero"))
              .map((link) => (
                <TextLink key={link.href} href={link.href} external>
                  {link.label}
                </TextLink>
              ))}
          </div>
        </div>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-5 border-t border-line pt-6 lg:grid-cols-4">
          {facts.map((fact) => (
            <div key={fact.label}>
              <dt className="text-sm text-muted">{fact.label}</dt>
              <dd className="mt-1 text-pretty">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
