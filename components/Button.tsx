import type { ComponentProps } from "react";

export const buttonVariants = {
  accent:
    "rounded-full bg-accent px-5 py-2 text-on-accent transition-colors hover:bg-accent-hover",
  quiet:
    "rounded-full border border-line px-3 py-1 text-ink transition-colors hover:border-muted",
};

type Props = ComponentProps<"button"> & {
  variant: keyof typeof buttonVariants;
};

export default function Button({ variant, className, ...props }: Props) {
  return (
    <button
      className={`${buttonVariants[variant]} ${className ?? ""}`}
      {...props}
    />
  );
}
