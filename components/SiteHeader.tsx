"use client";

import Link from "next/link";
import { useRef } from "react";

function Links({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <>
      <Link href="/#highlights" onClick={onNavigate}>Highlights</Link>
      <Link href="/#ecosystem" onClick={onNavigate}>Organisations</Link>
      <Link href="/#linkedin" onClick={onNavigate}>News</Link>
      <Link href="/about" onClick={onNavigate}>About us</Link>
      <a className="sf-to-100" href="https://startup100.net">Startup100</a>
    </>
  );
}

export function SiteHeader() {
  const menu = useRef<HTMLDetailsElement>(null);
  const close = () => menu.current?.removeAttribute("open");

  return (
    <header className="sf-header">
      <div className="wrap sf-header__in">
        <Link className="sf-logo" href="/" onClick={close}>
          <img src="/lockup.svg" alt="Startup Finland" width={110} height={40} />
        </Link>
        <nav className="sf-nav sf-nav--wide" aria-label="Main"><Links /></nav>
        <details className="sf-menu" ref={menu}>
          <summary>Menu</summary>
          <nav className="sf-nav" aria-label="Main"><Links onNavigate={close} /></nav>
        </details>
      </div>
    </header>
  );
}
