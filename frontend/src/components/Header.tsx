import { useEffect, useRef, useState } from "react";
import Button from "./Button.tsx";
import MobileMenu from "./MobileMenu.tsx";
import { MenuIcon } from "./icons.tsx";

const MENU_PANEL_ID = "mobile-menu-panel";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const closeMenu = () => {
    setMenuOpen(false);
    menuBtnRef.current?.focus();
  };

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenu();
    };
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node;
      if (panelRef.current?.contains(target) || menuBtnRef.current?.contains(target)) return;
      setMenuOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [menuOpen]);

  return (
    <header className="nav">
      <a className="nav__logo" href="#top" aria-label="Engineering Ladies Initiative, home">
        <img
          src="/assets/img/logo-horizontal.svg"
          alt="Engineering Ladies Initiative"
          width={220}
          height={74}
        />
      </a>
      <nav className="nav__links" aria-label="Main">
        <a href="#about">What we do</a>
        <a href="#departments">Departments</a>
        <a href="#teams">Teams</a>
      </nav>
      <div className="nav__actions">
        <Button variant="pink" className="nav__cta" href="#join">
          <span className="only-wide">Join the community</span>
          <span className="only-narrow">Join us</span>
        </Button>
        <button
          type="button"
          ref={menuBtnRef}
          className="menu-btn"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls={MENU_PANEL_ID}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <MenuIcon />
        </button>
      </div>
      <MobileMenu id={MENU_PANEL_ID} open={menuOpen} onNavigate={closeMenu} ref={panelRef} />
    </header>
  );
}
