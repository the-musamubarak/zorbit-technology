import { Img } from "@/components/Img";
import { useState } from "react";

/** One screen of the product and what it is for. */
export type Shot = { tab: string; src: string; alt: string; title: string; text: string; phone?: boolean };

export default function Tour({ shots }: { shots: Shot[] }) {
  const [active, setActive] = useState(0);
  const shot = shots[active];
  return (
    <div className="tour">
      <div className="tour-tabs" role="group" aria-label="Zorbit Ledger screens">
        {shots.map((s, index) => (
          <button type="button" key={s.src} aria-pressed={index === active} onClick={() => setActive(index)}>{s.tab}</button>
        ))}
      </div>
      <figure aria-live="polite">
        <Img key={shot.src} src={shot.src} alt={shot.alt} className={shot.phone ? "screen screen-phone" : "screen"} eager />
        <figcaption><b>{shot.title}.</b> {shot.text}</figcaption>
      </figure>
    </div>
  );
}
