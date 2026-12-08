import ContactStickerRow from "./ContactStickerRow";

export default function ContactIntro() {
  return (
    <div className="cp-hero__intro">
      <h1 id="contact-hero-heading">
        Come say <span className="cp-highlight">hi.</span>
      </h1>
      <p>
        Questions, ideas, a sponsorship or just a hello. Pick who you want to
        reach and write to them from here.
      </p>
      <ContactStickerRow />
    </div>
  );
}
