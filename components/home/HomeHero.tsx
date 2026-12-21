import Link from "next/link";
import { ArrowRight, CalendarDays, Check, Menu, X } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import logo from "@/asset/leadsnipper.svg";
import { OverflowSiteNav } from "@/components/ui/OverflowSiteNav";
import { TRIAL_URL, WALKTHROUGH_URL } from "@/lib/homeLinks";
import { CampaignPreview } from "./CampaignPreview";
import s from "./Agency.module.css";

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className={s.header}>
      <div className={s.bar}>
        <Link className={s.brand} href="/" aria-label="LeadSnipper home">
          <Image src={logo} width={34} height={34} alt="" priority />
          <span>
            Lead<span>Snipper</span>
          </span>
        </Link>
        <nav id="navigation" aria-label="Main" data-open={open}>
          <div className={s.desktopNav}>
            <OverflowSiteNav variant="home" />
          </div>
          {open ? (
            <OverflowSiteNav
              variant="home"
              mobileOpen
              onNavigate={() => setOpen(false)}
            />
          ) : null}
          <a
            className={s.login}
            href="https://app.leadsnipper.com/login?product=leadsnipper"
          >
            Log in
          </a>
        </nav>
        <a className={s.primary} href={TRIAL_URL}>
          Start free trial <ArrowRight size={16} />
        </a>
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-controls="navigation"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}

function Flight({ left = false }) {
  return (
    <svg
      className={left ? s.left : s.right}
      viewBox="0 0 320 250"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M-15 205C78 253 187 94 112 116C49 135 144 237 245 69"
        stroke="#619ff4"
        strokeWidth="2"
        strokeDasharray="7 7"
        strokeLinecap="round"
      />
      <g transform="translate(202 12) rotate(7 50 45)">
        <path d="M0 38L108 0 37 57Z" fill="#549aff" />
        <path d="M37 57L108 0 49 87Z" fill="#123eb6" />
        <path d="M49 87L52 62 108 0Z" fill="#86c7ff" />
        <path d="M47 57L108 0 87 82Z" fill="#216bff" />
      </g>
    </svg>
  );
}

export function HomeHero() {
  return (
    <>
      <Header />
      <section className={s.sky}>
        <Flight left />
        <Flight />
        <div className={s.intro}>
          <div className={s.badge}>
            <span aria-hidden="true">🇮🇳</span> Built for Indian agencies
          </div>
          <h1>
            Win clients abroad
            <br />
            <span>with cold email.</span>
          </h1>
          <p>
            Reach buyers in the US, UK and UAE from your own inboxes.
            Personalize your pitch, automate follow-ups and catch sending issues
            early.
          </p>
          <div className={s.actions}>
            <a className={s.primary} href={TRIAL_URL}>
              Start 14-day free trial <ArrowRight size={18} />
            </a>
            <a className={s.secondary} href={WALKTHROUGH_URL}>
              <CalendarDays size={18} /> Book a demo
            </a>
          </div>
          <small>
            <Check size={15} /> No credit card required
          </small>
        </div>
        <CampaignPreview />
      </section>
    </>
  );
}
