// One small line drawing per ROCKIN value. Decorative only (aria-hidden):
// the value's name and meaning carry the words.
const paths = {
  // Respect: two hills of the same height, side by side.
  Respect: <path d="M4 44 Q 17 18 30 44 Q 43 18 56 44" />,
  // Ownership: a line carried all the way to its end.
  Ownership: (
    <>
      <path d="M4 32 H 44" />
      <circle cx="50" cy="32" r="6" />
    </>
  ),
  // Client centricity: the client at the centre.
  "Client centricity": (
    <>
      <circle cx="30" cy="32" r="20" />
      <circle cx="30" cy="32" r="11" />
      <circle cx="30" cy="32" r="2.5" fill="currentColor" stroke="none" />
    </>
  ),
  // Kaizen: small, even steps up.
  Kaizen: <path d="M4 52 H 14 V 44 H 24 V 36 H 34 V 28 H 44 V 20 H 56" />,
  // Integrity: a plumb line, straight and true.
  Integrity: (
    <>
      <path d="M30 6 V 44" />
      <path d="M30 44 L 24 52 L 30 60 L 36 52 Z" />
    </>
  ),
};

export default function ValueArt({ name, className = "" }) {
  return (
    <svg
      viewBox="0 0 60 64"
      className={className}
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}
