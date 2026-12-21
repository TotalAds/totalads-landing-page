import { ShieldCheck, Gauge, CirclePause, ArrowRight } from "lucide-react";
import Link from "next/link";
import s from "./Agency.module.css";

const checks = [
  [
    ShieldCheck,
    "Check your domain setup",
    "Review SPF, DKIM, DMARC and MX checks for connected mailboxes. Recheck after a DNS fix.",
  ],
  [
    Gauge,
    "Keep each inbox within its limits",
    "Set a daily cap and a delay between emails. Check whether your mailboxes can handle the planned volume.",
  ],
  [
    CirclePause,
    "Pause risky sends",
    "LeadSnipper monitors bounces and complaints. When a threshold trips, sending pauses so you can investigate before resuming.",
  ],
] as const;

export function HomeSetup() {
  return (
    <div className={s.night}>
      <section className={s.section} id="monitoring">
        <div>
          <div className={s.label}>Outbound infrastructure monitoring</div>
          <h2>Why did replies slow down?</h2>
          <p>
            Before rewriting your pitch, check your sending setup. See which
            inbox needs attention across your LeadSnipper campaigns.
          </p>
          <Link href="/email-deliverability">
            Explore sending safeguards <ArrowRight size={17} />
          </Link>
        </div>
        <div>
          {checks.map(([Icon, title, copy]) => (
            <article key={title}>
              <Icon />
              <div>
                <h3>{title}</h3>
                <p>{copy}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
