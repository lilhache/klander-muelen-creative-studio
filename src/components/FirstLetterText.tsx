/** Imported theme headline: the first letter is wrapped so the captured CSS can style it. */
export function FirstLetterText({ text }: { text: string }) {
  return (
    <>
      <span className="first-letter">{text.slice(0, 1)}</span>
      {text.slice(1)}
    </>
  );
}
