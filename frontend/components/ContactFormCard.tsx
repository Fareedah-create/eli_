"use client";

import { useId, useState } from "react";
import Button from "./Button";
import { CogDotIcon, HeartIcon, WhatsAppIcon } from "./icons";
import { siteConfig } from "@/config/siteConfig";

type TopicId = "general" | "sponsorship" | "volunteering" | "other";

type Topic = {
  id: TopicId;
  label: string;
  to: string;
  hint: string;
};

const TOPICS: Topic[] = [
  {
    id: "general",
    label: "General",
    to: siteConfig.contact.generalEmail,
    hint: "For questions, ideas and hellos.",
  },
  {
    id: "sponsorship",
    label: "Sponsorship",
    to: siteConfig.contact.sponsorshipEmail,
    hint: "For sponsors and partners who want to back ELi.",
  },
  {
    id: "volunteering",
    label: "Volunteering",
    to: siteConfig.contact.generalEmail,
    hint: "ELi 4.0 applications have closed, but you can still ask about the next call.",
  },
  {
    id: "other",
    label: "Something else",
    to: siteConfig.contact.generalEmail,
    hint: "Not sure? Start here and say what you are curious about.",
  },
];

export default function ContactFormCard() {
  const [topic, setTopic] = useState<TopicId>("general");
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const headingId = useId();
  const nameId = useId();
  const messageId = useId();

  const current = TOPICS.find((t) => t.id === topic) ?? TOPICS[0];
  const subject = encodeURIComponent(`ELi, ${current.label.toLowerCase()}`);
  const body = encodeURIComponent(message + (name ? `\n\nFrom ${name}` : ""));
  const mailto = `mailto:${current.to}?subject=${subject}&body=${body}`;

  return (
    <div className="cp-card">
      <div className="cp-card__clip" aria-hidden="true">
        <span />
      </div>
      <div className="cp-card__corner" aria-hidden="true">
        <HeartIcon fill="var(--pink)" stroke="var(--cp-plum)" strokeWidth={2.5} />
      </div>
      <h2 id={headingId}>Who are you reaching?</h2>
      <div role="group" aria-labelledby={headingId} className="cp-chip-group">
        {TOPICS.map((t) => (
          <button
            key={t.id}
            type="button"
            className={`cp-chip${t.id === topic ? " is-active" : ""}`}
            aria-pressed={t.id === topic}
            onClick={() => setTopic(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div className="cp-writing-to">
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4" />
        </svg>
        <span>Writing to</span>
        <strong>{current.to}</strong>
      </div>
      <p className="cp-hint">{current.hint}</p>
      <div className="cp-field">
        <label htmlFor={nameId}>Your name</label>
        <input
          id={nameId}
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="First name is fine"
          className="cp-input"
        />
      </div>
      <div className="cp-field">
        <label htmlFor={messageId}>What is on your mind?</label>
        <textarea
          id={messageId}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us a little about it"
          className="cp-textarea"
        />
      </div>
      <Button variant="pink" size="lg" href={mailto}>
        <span className="cp-btn-group cp-btn-group--email">
          Write the email
          <span className="cp-btn-cog">
            <CogDotIcon />
          </span>
        </span>
      </Button>
      <div className="cp-divider" aria-hidden="true">
        or skip the email
      </div>
      <Button
        variant="paper"
        size="lg"
        href={siteConfig.contact.whatsappUrl}
        target="_blank"
        rel="noreferrer"
      >
        <span className="cp-btn-group cp-btn-group--whatsapp">
          <WhatsAppIcon />
          Join the WhatsApp community
        </span>
      </Button>
    </div>
  );
}
