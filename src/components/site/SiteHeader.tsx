import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { journalNavigation as nav } from "@/data/content";
import { StencilWordmark } from "./StencilWordmark";

export function SiteHeader() {
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const element = header.current;
    if (!element) return;
    let previous = scrollY;
    let timer: ReturnType<typeof setTimeout>;
    let hovering = false;
    const busy = () => open || hovering || element.contains(document.activeElement);
    const hideLater = () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        if (!busy()) setVisible(false);
      }, 1800);
    };
    const onScroll = () => {
      const y = Math.max(0, scrollY);
      const delta = y - previous;
      if (Math.abs(delta) < 2) return;
      previous = y;
      if (delta < 0) {
        setVisible(true);
        hideLater();
      } else if (!busy()) {
        clearTimeout(timer);
        setVisible(false);
      }
    };
    const enter = () => {
      hovering = true;
      clearTimeout(timer);
    };
    const leave = () => {
      hovering = false;
      hideLater();
    };
    const focus = () => {
      setVisible(true);
      clearTimeout(timer);
    };
    element.addEventListener("mouseenter", enter);
    element.addEventListener("mouseleave", leave);
    element.addEventListener("focusin", focus);
    element.addEventListener("focusout", hideLater);
    addEventListener("scroll", onScroll, { passive: true });
    hideLater();
    return () => {
      clearTimeout(timer);
      element.removeEventListener("mouseenter", enter);
      element.removeEventListener("mouseleave", leave);
      element.removeEventListener("focusin", focus);
      element.removeEventListener("focusout", hideLater);
      removeEventListener("scroll", onScroll);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header ref={header} className="editorial-topbar" data-visible={visible || open}>
      <div className="editorial-wrapper topbar-inner">
        <a href="#top" aria-label="返回首页顶部" className="topbar-brand">
          <StencilWordmark />
        </a>
        <nav className="topbar-navigation" aria-label="首页栏目">
          {nav.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <button
          ref={toggle}
          className="topbar-toggle"
          aria-label={open ? "关闭菜单" : "打开菜单"}
          aria-expanded={open}
          aria-controls="topbar-mobile-navigation"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav
          id="topbar-mobile-navigation"
          className="topbar-mobile-navigation"
          aria-label="移动端栏目"
          data-lenis-prevent
        >
          {nav.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
