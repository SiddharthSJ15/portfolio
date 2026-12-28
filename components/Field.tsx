const control =
  "peer block w-full rounded-xl border border-line bg-surface px-4 pt-7 pb-2 hover:border-muted focus:outline-2 focus:outline-accent";

type Props = {
  label: string;
  name: string;
  maxLength: number;
  type?: string;
  autoComplete?: string;
  multiline?: boolean;
};

// The label sits inside the empty field and moves to its top when the field is in use.
export default function Field({
  label,
  name,
  maxLength,
  type = "text",
  autoComplete,
  multiline,
}: Props) {
  return (
    <label className="relative block">
      {multiline ? (
        <textarea
          name={name}
          rows={6}
          required
          maxLength={maxLength}
          placeholder=" "
          className={control}
        />
      ) : (
        <input
          type={type}
          name={name}
          autoComplete={autoComplete}
          required
          maxLength={maxLength}
          placeholder=" "
          className={control}
        />
      )}
      <span className="pointer-events-none absolute inset-x-4 top-px bg-surface pt-1.5 text-sm text-muted transition-all peer-placeholder-shown:pt-4 peer-placeholder-shown:text-base peer-focus:pt-1.5 peer-focus:text-sm motion-reduce:transition-none">
        {label}
      </span>
    </label>
  );
}
