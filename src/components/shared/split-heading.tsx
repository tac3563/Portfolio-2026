type SplitHeadingProps = {
  id: string;
  text: string;
  className?: string;
};

export const splitHeadingLetter = ".shared-split-heading__letter";

// Each letter is its own span for the reveal and pointer-weight effects; screen readers get the plain text
export function SplitHeading({ id, text, className }: SplitHeadingProps) {
  const words = text.split(" ");

  return (
    <h2
      id={id}
      className={`shared-split-heading optical-trim flex flex-wrap heading-2xl uppercase ${className ?? ""}`}
    >
      <span className="sr-only">{text}</span>
      {words.map((word) => (
        <span key={word} aria-hidden="true" className="flex overflow-y-clip">
          {Array.from(word).map((letter, index) => (
            <span key={`${word}-${index}`} className="shared-split-heading__letter">
              {letter}
            </span>
          ))}
        </span>
      ))}
    </h2>
  );
}
