import { useState } from "react";
import { Code2, Search, Megaphone, Mail, ArrowRight } from "lucide-react";
import { TRIAL_URL } from "@/lib/homeLinks";
import s from "./Agency.module.css";

const pitches = [
  {
    icon: Code2,
    type: "Web development",
    market: "US",
    title: "Pitch a specific website fix.",
    copy: "Look for a booking form that’s hard to use on mobile. Add your observation to the prospect’s row and offer a quick walkthrough before asking for a redesign project.",
    subject: "Mobile bookings at Pine Street",
    email:
      "Hi Maya, I tried your booking page on my phone and the keyboard covered the date picker. I sketched a simpler layout. Would you like me to send it over?",
    follow:
      "If Maya wants the sketch, send it with a link to a similar project and suggest a 15-minute review.",
  },
  {
    icon: Search,
    type: "SEO",
    market: "UK",
    title: "Show a missed search opportunity.",
    copy: "Pick retailers with overlapping category pages. Include the exact search term in your email and offer a small audit they can use.",
    subject: "Two pages for the same search",
    email:
      "Hi Sam, I noticed both your collection page and your buying guide target “oak dining tables”. Would it help if I shared a quick plan for giving each page a different job?",
    follow:
      "Send the audit, then offer to walk through the highest-priority change on a call.",
  },
  {
    icon: Megaphone,
    type: "Marketing",
    market: "UAE",
    title: "Take a LinkedIn conversation further.",
    copy: "Already running LinkedIn or cold email campaigns? Bring the contacts you’ve qualified into LeadSnipper and follow up by email with a relevant offer.",
    subject: "Your Dubai launch campaign",
    email:
      "Hi Noor, you mentioned on LinkedIn that you’re opening a second location in Dubai. I put together two ideas for turning launch posts into email enquiries. Can I send them across?",
    follow:
      "Share the ideas and ask who manages the launch. Keep LinkedIn messages on LinkedIn and coordinate email follow-ups here.",
  },
];

export function HomeAudience() {
  const [index, setIndex] = useState(0);
  const pitch = pitches[index];
  return (
    <div className={s.tint}>
      <section className={s.section} id="agencies">
        <div className={s.label}>Agency use cases</div>
        <h2>What would you send?</h2>
        <div
          role="group"
          aria-label="Choose an agency specialty"
          className={s.types}
        >
          {pitches.map(({ icon: Icon, type }, i) => (
            <button
              key={type}
              aria-pressed={index === i}
              onClick={() => setIndex(i)}
            >
              <Icon size={18} />
              {type}
            </button>
          ))}
        </div>
        <div className={s.example} aria-live="polite">
          <div>
            <h3>{pitch.title}</h3>
            <p>{pitch.copy}</p>
            <a href={TRIAL_URL}>
              Build your sequence <ArrowRight size={18} />
            </a>
          </div>
          <article>
            <div>
              <Mail size={17} /> Example email · {pitch.market}
            </div>
            <h4>{pitch.subject}</h4>
            <p>{pitch.email}</p>
            <p>
              <b>Next step</b> · {pitch.follow}
            </p>
          </article>
        </div>
      </section>
    </div>
  );
}
