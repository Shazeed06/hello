import s from "./home.module.css";

/** A gold rupee coin that spins in once, and again on hover. No 3D library. */
export default function Coin({ small = false }: { small?: boolean }) {
  return (
    <div className={`${s.coinBox} ${small ? s.small : ""}`} aria-hidden="true">
      <div className={s.coin}>
        {[-12, -8, -4, 0].map((z) => (
          <svg key={z} viewBox="0 0 200 200" style={{ transform: `translateZ(${z}px)` }}>
            <circle cx="100" cy="100" r="96" fill="#d69a22" />
          </svg>
        ))}
        <svg viewBox="0 0 200 200" style={{ transform: "translateZ(3px)" }}>
          <circle cx="100" cy="100" r="96" fill="#d69a22" />
          <circle cx="100" cy="100" r="86" fill="#f2bd45" />
          <circle cx="100" cy="100" r="72" fill="none" stroke="#c98d16" strokeWidth="3" strokeDasharray="2 7" />
          <text x="100" y="136" textAnchor="middle" fontSize="104" fontWeight="800" fill="#8a5c00">₹</text>
        </svg>
      </div>
    </div>
  );
}
