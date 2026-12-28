import Image from "next/image";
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
        <div className="my-auto grid grid-cols-3 items-center gap-x-4 gap-y-6">
          <div className="col-span-2">
            <h1 className="text-display font-semibold">{profile.name}</h1>
            <p className="text-display font-semibold text-muted">
              {profile.title}
            </p>
          </div>
          <Image
            src={profile.photoPath}
            alt={profile.photoAlt}
            width={680}
            height={850}
            sizes="(min-width: 1024px) 224px, (min-width: 768px) 176px, 96px"
            preload
            className="w-24 justify-self-end rounded-tile md:row-span-2 md:w-44 lg:w-56"
          />
          <div className="col-span-3 md:col-span-2">
            <p className="max-w-2xl text-lg text-pretty text-muted md:text-xl">{intro}</p>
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
