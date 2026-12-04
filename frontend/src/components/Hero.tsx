import Button from "./Button.tsx";
import StickerSheet from "./StickerSheet.tsx";
import { WhatsAppIcon } from "./icons.tsx";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <svg
        className="hero__ribbons"
        viewBox="0 0 1440 760"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <path d="M-80 620 C 260 520, 380 300, 700 330 S 1160 640, 1520 420" />
        <path d="M980 -40 C 1060 120, 1300 160, 1520 110" />
      </svg>

      <div className="hero__inner">
        <div className="hero__copy">
          <h1 className="display hero__title">
            <span>For the girls,</span>
            <span>by the girls,</span>
            <span>with the girls</span>
          </h1>
          <p className="hero__lede">
            ELi is a community of ambitious women in engineering at UNILAG. We&rsquo;re here to
            connect, grow, create and make things happen, and we&rsquo;d love for you to be part
            of it.
          </p>
          <div className="hero__actions">
            <Button
              variant="pink"
              size="lg"
              href="https://chat.whatsapp.com/CxqAfQeJAL56uUae1wJ4FA"
              target="_blank"
              rel="noopener"
              icon={<WhatsAppIcon />}
            >
              Join the WhatsApp community
            </Button>
            <Button
              variant="paper"
              size="lg"
              href="https://www.instagram.com/eliunilag"
              target="_blank"
              rel="noopener"
            >
              Follow @eliunilag
            </Button>
          </div>
        </div>

        <StickerSheet />
      </div>
    </section>
  );
}
