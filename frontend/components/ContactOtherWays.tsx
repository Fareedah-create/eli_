import { HeartIcon } from "./icons";
import { siteConfig } from "@/config/siteConfig";

export default function ContactOtherWays() {
  return (
    <div className="cp-other-ways">
      <h2 id="contact-other-ways-heading">Other ways in</h2>
      <div className="cp-other-grid">
        <div className="cp-other-card">
          <span className="cp-other-card__icon" aria-hidden="true">
            <HeartIcon fill="var(--pink)" stroke="var(--cp-plum)" strokeWidth={3} />
          </span>
          <h3>Sponsors and partners</h3>
          <p>Want to back girls in engineering? Write to the sponsorship team.</p>
          <span className="cp-other-card__tag">{siteConfig.contact.sponsorshipEmail}</span>
        </div>

        <div className="cp-other-card cp-other-card--sticky">
          <h3>Volunteering</h3>
          <p>
            ELi 4.0 volunteer applications have closed. Stay in the WhatsApp
            community to hear when the next call opens.
          </p>
        </div>

        <div className="cp-other-card cp-other-card--dashed">
          <span className="cp-other-card__icon" aria-hidden="true">
            <svg
              viewBox="0 0 48 48"
              fill="none"
              stroke="var(--cp-plum)"
              strokeWidth={3}
              strokeLinejoin="round"
            >
              <path
                d="M24 4c1.6 12 5 16 18 20-13 4-16.4 8-18 20-1.6-12-5-16-18-20 13-4 16.4-8 18-20z"
                fill="var(--cp-butter)"
              />
            </svg>
          </span>
          <h3>Not sure where to start?</h3>
          <p>Choose General above and tell us what you are curious about.</p>
        </div>
      </div>
    </div>
  );
}
