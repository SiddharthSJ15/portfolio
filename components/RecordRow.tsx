import type { ReactNode } from "react";

type Props = { label: string; children: ReactNode };

export default function RecordRow({ label, children }: Props) {
  return (
    <div className="rise-on-scroll grid gap-x-8 gap-y-1 border-t border-line py-5 lg:grid-cols-4">
      <dt className="text-muted">{label}</dt>
      <dd className="lg:col-span-3">{children}</dd>
    </div>
  );
}
