import Section from "./Section";
import Button from "./Button";

type PagePlaceholderProps = {
  title: string;
};

export default function PagePlaceholder({ title }: PagePlaceholderProps) {
  return (
    <Section id="placeholder" ariaLabelledBy="placeholder-title">
      <div className="section__head">
        <h1 className="display" id="placeholder-title">
          {title}
        </h1>
        <p className="section__lede">This page is on the way. Check back soon.</p>
      </div>
      <div className="mt-10">
        <Button variant="paper" href="/">
          Back to home
        </Button>
      </div>
    </Section>
  );
}
