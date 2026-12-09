import Link from "next/link";

const FOOTER_LINKS = [
  { href: "/about", label: "About ELi" },
  { href: "/programs", label: "Programmes" },
  { href: "/events", label: "Events" },
  { href: "/opportunities", label: "Opportunities" },
  { href: "/resources", label: "Resources" },
  { href: "/team", label: "Our community" },
  { href: "/updates", label: "Latest updates" },
  { href: "/gallery", label: "Gallery" },
  { href: "/sponsors", label: "Sponsors" },
  { href: "/contact-faq", label: "Contact" },
];

const SOCIAL_LINKS = [
  { name: "Instagram", href: "https://www.instagram.com/eliunilag" },
  { name: "TikTok", href: "https://www.tiktok.com/@eliunilag" },
  { name: "X", href: "https://x.com/eliunilag" },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/engineering-ladies-initiative/",
  },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__brand">
        <Link href="/#top" aria-label="Engineering Ladies Initiative, home">
          <img
            src="/assets/img/logo-horizontal.svg"
            alt="Engineering Ladies Initiative"
            width={220}
            height={74}
          />
        </Link>
        <p className="footer__motto">For the girls, by the girls, with the girls.</p>
        <Link className="footer__join" href="/#join">
          Join the community <span aria-hidden="true">↗</span>
        </Link>
      </div>

      <nav className="footer__nav" aria-label="Footer">
        {FOOTER_LINKS.map((link) => (
          <Link href={link.href} key={link.href}>
            {link.label}
          </Link>
        ))}
      </nav>

      <div className="footer__bottom">
        <nav className="footer__socials" aria-label="ELi social media">
          {SOCIAL_LINKS.map((social) => (
            <a href={social.href} key={social.name} target="_blank" rel="noopener noreferrer">
              {social.name}
            </a>
          ))}
        </nav>
        <p className="footer__small">© 2026 Engineering Ladies Initiative</p>
      </div>
    </footer>
  );
}
