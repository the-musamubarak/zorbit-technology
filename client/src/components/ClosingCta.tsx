import { WHATSAPP } from "@/data/site";

type Props = { title: string; text: string };

export default function ClosingCta({ title, text }: Props) {
  return (
    <section className="section on-dark closing">
      <div className="shell split">
        <h2>{title}</h2>
        <div>
          <p>{text}</p>
          <div className="actions">
            <a href="/#contact" className="button button-primary">Start a project</a>
            <a href={WHATSAPP} target="_blank" rel="noreferrer" className="button button-outline">Message us on WhatsApp</a>
          </div>
        </div>
      </div>
    </section>
  );
}
