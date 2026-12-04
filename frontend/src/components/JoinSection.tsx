import Section from "./Section.tsx";
import Button from "./Button.tsx";
import { WhatsAppIcon } from "./icons.tsx";

const SOCIALS = [
  {
    name: "Instagram",
    handle: "@eliunilag",
    href: "https://www.instagram.com/eliunilag",
    icon: "/assets/img/icon-instagram.svg",
  },
  {
    name: "TikTok",
    handle: "@eliunilag",
    href: "https://www.tiktok.com/@eliunilag",
    icon: "/assets/img/icon-tiktok.svg",
  },
  {
    name: "X",
    handle: "@eliunilag",
    href: "https://x.com/eliunilag",
    icon: "/assets/img/icon-x.svg",
  },
  {
    name: "LinkedIn",
    handle: "Engineering Ladies Initiative",
    href: "https://www.linkedin.com/company/engineering-ladies-initiative/",
    icon: "/assets/img/icon-linkedin.svg",
  },
];

export default function JoinSection() {
  return (
    <Section id="join" ariaLabelledBy="join-title" className="join">
      <div className="join__panel">
        <img className="join__deco join__deco--a" src="/assets/img/sparkle-fat.svg" alt="" />
        <img className="join__deco join__deco--b" src="/assets/img/gear-yellow.svg" alt="" />
        <h2 className="display" id="join-title">
          Come sit with us
        </h2>
        <p>
          Connect with women in engineering, join the conversations, and be the first to know
          about new cohorts and events.
        </p>
        <Button
          variant="paper"
          size="lg"
          href="https://chat.whatsapp.com/CxqAfQeJAL56uUae1wJ4FA"
          target="_blank"
          rel="noopener"
          icon={<WhatsAppIcon />}
        >
          Join the WhatsApp community
        </Button>

        <ul className="socials" aria-label="ELi on social media">
          {SOCIALS.map((social) => (
            <li key={social.name}>
              <a href={social.href} target="_blank" rel="noopener">
                <img src={social.icon} alt="" width={54} height={54} />
                <span>
                  <b>{social.name}</b>
                  {social.handle}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <p className="join__partner">
        Want to partner with or sponsor ELi?{" "}
        <a href="https://www.linkedin.com/company/engineering-ladies-initiative/" target="_blank" rel="noopener">
          Message us on LinkedIn
        </a>
        .
      </p>
    </Section>
  );
}
