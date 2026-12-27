import TextLink from "@/components/TextLink";
import { profile } from "@/content/profile";
import { sections, ui } from "@/content/site";

export default function Footer() {
  return (
    <footer className="px-5 pb-8 text-sm text-muted md:px-8">
      <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-x-8 gap-y-2 border-t border-line pt-6">
        <p>
          {profile.name}. {ui.builtWith}
        </p>
        <TextLink href={`#${sections.hero.id}`}>{ui.backToTop}</TextLink>
      </div>
    </footer>
  );
}
