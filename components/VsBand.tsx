/** Big two (or three) colour band under a comparison title. Decorative: the h1 already says it. */
export default function VsBand({ sides }: { sides: string[] }) {
  return (
    <div className="vsband" aria-hidden="true">
      {sides.map((side, i) => (
        <div key={side}>
          {i > 0 && <b>VS</b>}
          <span>{side}</span>
        </div>
      ))}
    </div>
  );
}
