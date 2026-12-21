import { CalendarClock, ListChecks, MessagesSquare } from "lucide-react";
import s from "./Agency.module.css";

const steps = [
  [
    ListChecks,
    "Pick one type of buyer",
    "Start with a list of companies that have a reason to hire you. Import your CSV or Excel sheet and verify addresses before sending.",
  ],
  [
    CalendarClock,
    "Reach them during their workday",
    "Add a detail about each company to your pitch. Schedule your email and a follow-up in the buyer’s time zone, even while your team is offline.",
  ],
  [
    MessagesSquare,
    "Turn a reply into a call",
    "Review responses in your inbox. Share a relevant project, ask about their priorities and offer two times to talk. Check campaign results before your next batch.",
  ],
] as const;

export function HomeWorkflow() {
  return (
    <section className={s.section} id="workflow">
      <div className={s.label}>How it works</div>
      <h2>Don’t wait for the next referral.</h2>
      <p>
        When client work gets busy, prospecting slips. Set up a repeatable way
        to start conversations with overseas buyers.
      </p>
      <div className={s.steps}>
        {steps.map(([Icon, title, copy]) => (
          <article key={title}>
            <Icon />
            <h3>{title}</h3>
            <p>{copy}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
