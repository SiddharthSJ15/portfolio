import { buttonVariants } from "@/components/Button";
import MobileMenu from "@/components/MobileMenu";
import NavLinks from "@/components/NavLinks";
import ThemeToggle from "@/components/ThemeToggle";
import { profile } from "@/content/profile";
import { sections, ui } from "@/content/site";

export default function Header() {
  return (
    <header className="fixed inset-x-3 top-3 z-10 mx-auto max-w-6xl rounded-2xl border border-line/50 bg-surface/75 backdrop-blur-xl">
      <div className="flex items-center justify-between px-5 py-2">
        <a href={`#${sections.hero.id}`} className="text-lg font-semibold">
          {profile.name}
        </a>
        <div className="flex items-center gap-3 text-sm md:gap-6">
          <NavLinks />
          <ThemeToggle />
          <a
            href={profile.resumePath}
            download
            className={`${buttonVariants.accent} hidden md:block`}
          >
            {ui.resume}
          </a>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
