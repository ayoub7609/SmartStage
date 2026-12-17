// Motif de zellige : tuile à étoile à 8 branches, répétée en fond du hero.
export default function Pattern() {
  return (
    <svg className="pattern" aria-hidden="true" viewBox="0 0 640 520" preserveAspectRatio="xMidYMid slice">
      <defs>
        <pattern id="zellige" width="80" height="80" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="currentColor" strokeWidth="1.5">
            <rect x="20" y="20" width="40" height="40" />
            <rect x="20" y="20" width="40" height="40" transform="rotate(45 40 40)" />
            <circle cx="40" cy="40" r="5" />
          </g>
        </pattern>
      </defs>
      <rect width="640" height="520" fill="url(#zellige)" />
      <g transform="translate(440 200)">
        <g className="star-accent">
          <rect x="-56" y="-56" width="112" height="112" className="star-fill" />
          <rect x="-56" y="-56" width="112" height="112" transform="rotate(45)" className="star-fill" />
        </g>
      </g>
    </svg>
  );
}
