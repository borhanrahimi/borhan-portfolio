/**
 * Renders text with **double-asterisk** spans as <strong>, so content in
 * src/content/ can mark the words a skimming reader should catch. Everything
 * else is plain text (no other markup is parsed).
 */
export default function Emphasis({
  text,
  strongClassName = "font-medium text-ink",
}: {
  text: string;
  strongClassName?: string;
}) {
  return (
    <>
      {text.split("**").map((part, i) =>
        // Odd parts sit between a pair of ** markers.
        i % 2 === 1 ? (
          <strong key={i} className={strongClassName}>
            {part}
          </strong>
        ) : (
          part
        ),
      )}
    </>
  );
}
