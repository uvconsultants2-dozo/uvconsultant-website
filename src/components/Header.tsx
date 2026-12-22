"use client";

import { ChevronDown, Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { industries } from "@/data/content";
import { services } from "@/data/services";
import { nav } from "@/data/site";
import { Arrow } from "./Icons";

const menus = {
  services: [
    ...services.map((s) => ({ label: s.name, href: `/services/${s.slug}` })),
    { label: "Engagement models", href: "/engagement-models" },
    { label: "All services", href: "/services" },
  ],
  industries: [
    ...industries.map((i) => ({ label: i.name, href: `/industries#${i.id}` })),
    { label: "All industries", href: "/industries" },
  ],
};

export function Header() {
  const path = usePathname();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const [sheet, setSheet] = useState(false);
  const [sub, setSub] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);
  const [lastPath, setLastPath] = useState(path);

  // Close every menu after navigation.
  if (path !== lastPath) {
    setLastPath(path);
    setOpen(null);
    setSheet(false);
  }

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (open) {
        navRef.current?.querySelector<HTMLButtonElement>('[aria-expanded="true"]')?.focus();
        setOpen(null);
      }
      if (sheet) {
        setSheet(false);
        burgerRef.current?.focus();
      }
    };
    const onDown = (e: PointerEvent) => {
      if (!navRef.current?.contains(e.target as Node)) setOpen(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open, sheet]);

  // While the mobile menu is open, lock the page behind it and keep it out of the tab order.
  useEffect(() => {
    const rest = document.querySelectorAll<HTMLElement>("main, .footer");
    document.body.style.overflow = sheet ? "hidden" : "";
    rest.forEach((el) => (el.inert = sheet));
    const wide = window.matchMedia("(min-width: 1081px)");
    const onWide = () => wide.matches && setSheet(false);
    wide.addEventListener("change", onWide);
    return () => {
      document.body.style.overflow = "";
      rest.forEach((el) => (el.inert = false));
      wide.removeEventListener("change", onWide);
    };
  }, [sheet]);

  const isActive = (href: string) => path === href || path.startsWith(`${href}/`);
  const close = () => { setOpen(null); setSheet(false); };

  return (
    <>
      <header className={`header${solid || path !== "/" ? " solid" : ""}${sheet ? " menu-open" : ""}`}>
        <div className="header-in">
          <Link href="/" className="logo" aria-label="UV Consultants, home" onClick={close}>
            <Image src="/brand/uv-logo.svg" alt="" width={252} height={42} unoptimized preload />
          </Link>

          <nav className="nav" aria-label="Main" ref={navRef}>
            <ul>
              {nav.map((item) => {
                const menu = "menu" in item ? item.menu : null;
                if (!menu) {
                  return (
                    <li key={item.href}>
                      <Link href={item.href} className={`nav-top${isActive(item.href) ? " active" : ""}`} aria-current={isActive(item.href) ? "page" : undefined}>
                        {item.label}
                      </Link>
                    </li>
                  );
                }
                const expanded = open === menu;
                return (
                  <li
                    key={item.href}
                    onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(menu)}
                    onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(null)}
                    onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(null); }}
                  >
                    <button
                      type="button"
                      className={`nav-top${isActive(item.href) ? " active" : ""}`}
                      aria-expanded={expanded}
                      aria-controls={`menu-${menu}`}
                      // A mouse has already opened the menu on hover, so a click must not close it again.
                      onClick={(e) => setOpen(expanded && e.detail === 0 ? null : menu)}
                    >
                      {item.label} <ChevronDown aria-hidden strokeWidth={1.75} />
                    </button>
                    <div className={`drop${expanded ? " open" : ""}`} id={`menu-${menu}`}>
                      <ul>
                        {menus[menu].map((m) => (
                          <li key={m.href}>
                            <Link href={m.href} onClick={close} aria-current={path === m.href ? "page" : undefined}>{m.label}</Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </li>
                );
              })}
            </ul>
          </nav>

          <Link href="/contact" className="btn talk" onClick={close}>Let’s Talk <Arrow /></Link>
          <button ref={burgerRef} type="button" className="burger" aria-expanded={sheet} aria-controls="mobile-menu" aria-label={sheet ? "Close menu" : "Open menu"} onClick={() => setSheet(!sheet)}>
            {sheet ? <X aria-hidden strokeWidth={1.6} /> : <Menu aria-hidden strokeWidth={1.6} />}
          </button>
        </div>
      </header>

      <nav className={`sheet${sheet ? " open" : ""}`} id="mobile-menu" aria-label="Mobile">
        {nav.map((item) => {
          const menu = "menu" in item ? item.menu : null;
          if (!menu) {
            return (
              <Link key={item.href} href={item.href} className="sheet-row" onClick={close} aria-current={isActive(item.href) ? "page" : undefined}>
                {item.label}
              </Link>
            );
          }
          return (
            <div key={item.href}>
              <button type="button" className="sheet-row" aria-expanded={sub === menu} aria-controls={`sub-${menu}`} onClick={() => setSub(sub === menu ? null : menu)}>
                {item.label} <ChevronDown aria-hidden strokeWidth={1.6} />
              </button>
              <ul className="sheet-sub" id={`sub-${menu}`} hidden={sub !== menu}>
                {menus[menu].map((m) => <li key={m.href}><Link href={m.href} onClick={close}>{m.label}</Link></li>)}
              </ul>
            </div>
          );
        })}
        <Link href="/contact" className="btn btn-primary" onClick={close}>Let’s Talk <Arrow /></Link>
      </nav>
    </>
  );
}
