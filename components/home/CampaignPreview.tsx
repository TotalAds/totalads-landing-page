import { useState } from "react";
import {
  Activity,
  ChartNoAxesCombined,
  CircleCheck,
  Mail,
  Send,
  ShieldCheck,
} from "lucide-react";
import s from "./Agency.module.css";

const samples = [
  {
    market: "US",
    flag: "🇺🇸",
    name: "Web design · US startups",
    sent: "1,248",
    replies: 64,
    bounce: "0.8%",
    path: "M0 95L19 88 38 89 57 74 76 78 95 65 114 70 133 51 152 58 171 53 190 67 209 52 228 48 247 34 266 42 285 36 304 22 323 30 342 23 361 26 380 10",
  },
  {
    market: "UK",
    flag: "🇬🇧",
    name: "SEO audit · UK retailers",
    sent: "864",
    replies: 39,
    bounce: "0.6%",
    path: "M0 94L32 78 64 88 96 61 128 66 160 54 192 42 224 62 256 46 288 30 320 37 352 32 380 19",
  },
  {
    market: "UAE",
    flag: "🇦🇪",
    name: "Marketing · UAE hotels",
    sent: "526",
    replies: 21,
    bounce: "0.4%",
    path: "M0 90L38 70 76 78 114 59 152 71 190 50 228 38 266 49 304 34 342 38 380 24",
  },
];

export function CampaignPreview() {
  const [current, setCurrent] = useState(0);
  const sample = samples[current];
  return (
    <div className={s.frame}>
      <div className={s.preview}>
        <div className={s.top}>
          <strong>
            <ChartNoAxesCombined size={20} /> Campaign overview
          </strong>
          <span>Sample data</span>
          <div role="group" aria-label="Preview a target market">
            {samples.map(({ market, flag }, i) => (
              <button
                key={market}
                aria-pressed={i === current}
                onClick={() => setCurrent(i)}
              >
                <span aria-hidden="true">{flag}</span> {market}
              </button>
            ))}
          </div>
        </div>
        <div className={s.panels}>
          <div className={s.stats} aria-live="polite">
            <strong>
              {sample.name}
              <small>Last 7 days</small>
            </strong>
            <dl>
              {(
                [
                  [Send, "Emails sent", sample.sent],
                  [Mail, "Replies", sample.replies],
                  [Activity, "Bounce rate", sample.bounce],
                ] as const
              ).map(([Icon, label, value]) => (
                <div key={label}>
                  <dt>
                    <Icon size={15} />
                    {label}
                  </dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            <svg
              viewBox="0 0 380 110"
              width="100%"
              role="img"
              aria-label="Illustrative email sending volume over seven days"
            >
              <defs>
                <linearGradient id="volume" x2="0" y2="1">
                  <stop stopColor="#247aff" stopOpacity=".25" />
                  <stop offset="1" stopColor="#247aff" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M0 20H380M0 55H380M0 90H380"
                stroke="#dfe7f3"
                strokeDasharray="4 4"
              />
              <path d={sample.path + "V110H0Z"} fill="url(#volume)" />
              <path
                d={sample.path}
                fill="none"
                stroke="#206dff"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div className={s.health}>
            <strong>
              <ShieldCheck size={21} /> Sending health <small>Healthy</small>
            </strong>
            {["SPF record", "DKIM signature", "DMARC record"].map((item) => (
              <div key={item}>
                {item}
                <span>
                  <CircleCheck size={15} /> Passed
                </span>
              </div>
            ))}
            <a href="#monitoring">
              Explore monitoring <span>→</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
