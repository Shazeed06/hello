// A formula set out like maths: large figures, real fractions and powers.
// The brackets and slashes that the layout replaces stay in the page as
// screen-reader text, so the formula still reads correctly when copied or read aloud.
import { ReactNode } from "react";

/** The card. Each <Eq> inside is one line. */
export function Formula({ children }: { children: ReactNode }) {
  return <div className="formula not-prose">{children}</div>;
}

export function Eq({ name, children }: { name?: ReactNode; children: ReactNode }) {
  return (
    <p className="formula-line">
      {name && (
        <>
          <span className="formula-name">{name}</span>{" "}
          <span className="formula-is">=</span>{" "}
        </>
      )}
      <span>{children}</span>
    </p>
  );
}

export function Frac({ top, bottom }: { top: ReactNode; bottom: ReactNode }) {
  return (
    <span className="frac">
      <span className="sr-only">[ </span>
      <span>{top}</span>
      <span className="sr-only"> ] / [ </span>
      <span>{bottom}</span>
      <span className="sr-only"> ]</span>
    </span>
  );
}

export function Pow({ children }: { children: ReactNode }) {
  return (
    <sup>
      <span className="sr-only">^(</span>
      {children}
      <span className="sr-only">)</span>
    </sup>
  );
}

/** What each letter stands for. */
export function Where({ items }: { items: [string, string][] }) {
  return (
    <dl className="formula-where">
      {items.map(([symbol, meaning]) => (
        <div key={symbol}>
          <dt>{symbol}</dt>
          <dd>{meaning}</dd>
        </div>
      ))}
    </dl>
  );
}
