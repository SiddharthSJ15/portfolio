// Muted text in which *phrases between asterisks* are set in the main text color.
export default function Emphasis({ text }: { text: string }) {
  return (
    <p className="text-muted">
      {text.split("*").map((part, index) =>
        index % 2 ? (
          <span key={part} className="text-ink">
            {part}
          </span>
        ) : (
          part
        ),
      )}
    </p>
  );
}
