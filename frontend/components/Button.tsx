import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "pink" | "paper";
type Size = "md" | "lg" | "sm";

type CommonProps = {
  variant: Variant;
  size?: Size;
  icon?: ReactNode;
  className?: string;
  children: ReactNode;
};

type ButtonAsLink = CommonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

type ButtonAsButton = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type ButtonProps = ButtonAsLink | ButtonAsButton;

const sizeClass: Record<Size, string> = {
  md: "",
  lg: "btn--lg",
  sm: "btn--sm",
};

export default function Button(props: ButtonProps) {
  const { variant, size = "md", icon, className = "", children, ...rest } = props;
  const classes = ["btn", `btn--${variant}`, sizeClass[size], className].filter(Boolean).join(" ");

  if ("href" in rest && rest.href) {
    const { href, ...anchorRest } = rest as AnchorHTMLAttributes<HTMLAnchorElement> & {
      href: string;
    };
    return (
      <a className={classes} href={href} {...anchorRest}>
        {icon}
        {children}
      </a>
    );
  }

  const buttonRest = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button type="button" className={classes} {...buttonRest}>
      {icon}
      {children}
    </button>
  );
}
