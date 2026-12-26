import { Img } from "@/components/Img";
import { ChevronsLeftRight } from "lucide-react";
import { type CSSProperties, useEffect, useRef, useState } from "react";

const RESTING = 46;

// An illustration of a paper sales book, not a client's actual records.
const entries = [
  ["Steel door x2", "116,000", "paid"],
  ["Double door", "250,000", "100 paid, bal 150?"],
  ["Steel door", "58,000", "will pay Friday"],
  ["Single door x1", "152,000", "125,000", "struck"],
  ["Wallpaper, 6 rolls", "", "ask price"],
  ["Double door", "250,000", "paid (who sold?)"],
  ["Steel door x3", "164,000", "174,000", "struck"],
  ["Single door", "125,000", "owes 28,000"],
  ["Total today", "???", ""],
];

/** Drag the handwritten sales book aside to uncover the real Zorbit Ledger dashboard. */
export default function PaperToScreen() {
  const [value, setValue] = useState(100);
  const touched = useRef(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setValue(RESTING);
      return;
    }
    let frame = 0;
    const start = performance.now() + 500;
    const step = (now: number) => {
      if (touched.current) return;
      const t = Math.min(Math.max((now - start) / 1500, 0), 1);
      setValue(100 - (100 - RESTING) * (1 - Math.pow(1 - t, 4)));
      if (t < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <figure className="paper-figure">
      <div className="paper-to-screen" style={{ "--split": `${value}%` } as CSSProperties}>
        <Img src="/images/zorbit-ledger/02-dashboard.webp" alt="Zorbit Ledger dashboard showing today's sales, money owed, low stock, stock value and estimated profit" eager />
        <div className="paper" aria-hidden="true">
          <div className="paper-sheet">
            <p className="paper-title">Sales, Saturday</p>
            {entries.map(([item, amount, note, struck], index) => (
              <div className="paper-row" key={index}>
                <span>{item}</span>
                <span className={struck ? "is-struck" : undefined}>{amount}</span>
                <span>{note}</span>
              </div>
            ))}
          </div>
        </div>
        <input
          type="range"
          min={0}
          max={100}
          value={Math.round(value)}
          aria-label="Compare the paper sales book with the Zorbit Ledger dashboard"
          aria-valuetext={`${Math.round(value)}% paper, ${100 - Math.round(value)}% Zorbit Ledger`}
          onChange={(event) => {
            touched.current = true;
            setValue(Number(event.target.value));
          }}
        />
        <span className="paper-handle" aria-hidden="true"><ChevronsLeftRight size={20} /></span>
      </div>
      <figcaption>Drag to compare a paper sales book with Ledger Offline, as made for SUMC Security Doors.</figcaption>
    </figure>
  );
}
