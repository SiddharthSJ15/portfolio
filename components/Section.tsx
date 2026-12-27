import type { ReactNode } from "react";

type Props = {
  id: string;
  title: string;
  raised?: boolean;
  children: ReactNode;
};

// A full-width band. `raised` bands use the lighter background, so bands alternate down the page.
export default function Section({ id, title, raised, children }: Props) {
  return (
    <section
      id={id}
      className={`px-5 py-28 md:px-8 lg:py-36 ${raised ? "bg-surface" : ""}`}
    >
      <div className="mx-auto max-w-6xl">
        <h2 className="rise-on-scroll text-headline font-semibold">{title}</h2>
        <div className="mt-10 lg:mt-14">{children}</div>
      </div>
    </section>
  );
}
