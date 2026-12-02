"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const NAV_ITEMS = [
  { label: "Services", href: "#services" },
  { label: "Brand glow", href: "#light" },
  { label: "Our work", href: "#work" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closeMenu = () => setMobileMenuOpen(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };

    const handleResize = () => {
      if (window.innerWidth > 1024) setMobileMenuOpen(false);
    };

    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }

    window.addEventListener("resize", handleResize);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          background: "var(--header-bg)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          borderBottom: "1px solid var(--line)",
          transition: "background-color 0.3s ease, border-color 0.3s ease",
        }}
      >
        <div
          className="container"
          style={{
            height: "74px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* Logo */}
          <Link
            href="/"
            onClick={(e) => {
              e.preventDefault();
              closeMenu();
              window.scrollTo({ top: 0, behavior: "smooth" });
              if (window.location.hash) {
                try {
                  history.pushState(null, "", "/");
                } catch {}
              }
            }}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              textDecoration: "none",
              cursor: "pointer",
            }}
            aria-label="CS Advertising Home"
          >
            <div
              style={{
                background: "var(--red)",
                color: "#ffffff",
                padding: "3px 10px",
                fontSize: "22px",
                fontWeight: "900",
                fontStyle: "italic",
                borderRadius: "4px",
                boxShadow: "var(--glow-sm)",
                letterSpacing: "-0.02em",
                display: "inline-block",
              }}
            >
              CS
            </div>
            <span
              style={{
                fontSize: "18px",
                fontWeight: "800",
                letterSpacing: "-0.01em",
                color: "var(--text)",
                lineHeight: "1.1",
              }}
            >
              Advertising
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="desktop-nav" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <a key={item.href} href={item.href} className="nav-link">
                {item.label}
              </a>
            ))}
          </nav>

          {/* Action CTAs */}
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <ThemeToggle />

            <a href="tel:+94779282503" className="desktop-phone-btn">
              077 928 2503
            </a>

            <a
              href="https://wa.me/94779282503?text=Hi%20CS%20Advertising,%20I'd%20like%20to%20get%20a%20quotation%20for%20a%20signboard."
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary nav-quote-btn"
              style={{
                padding: "8px 18px",
                fontSize: "13.5px",
                height: "40px",
              }}
            >
              Get Quote
            </a>

            {/* Tablet & Mobile Hamburger Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="mobile-menu-btn"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="side-nav-drawer"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Side-Opening Drawer & Backdrop */}
      <div
        className={`side-drawer-overlay ${mobileMenuOpen ? "is-open" : ""}`}
        onClick={closeMenu}
        aria-hidden={!mobileMenuOpen}
      >
        <aside
          id="side-nav-drawer"
          className={`side-drawer-panel ${mobileMenuOpen ? "is-open" : ""}`}
          onClick={(e) => e.stopPropagation()}
          aria-label="Mobile and tablet navigation"
        >
          {/* Top Drawer Bar: Pill CTA + Framed Close Button */}
          <div className="drawer-header">
            <a
              href="https://wa.me/94779282503?text=Hi%20CS%20Advertising,%20I'd%20like%20to%20get%20a%20quotation%20for%20a%20signboard."
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary drawer-pill-cta"
              onClick={closeMenu}
            >
              Get Quote
            </a>

            <button
              type="button"
              onClick={closeMenu}
              className="drawer-close-btn"
              aria-label="Close navigation menu"
            >
              <X size={20} strokeWidth={2} />
            </button>
          </div>

          {/* Tracked Uppercase Vertical Navigation Links */}
          <nav className="drawer-nav" aria-label="Side menu links">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className="drawer-nav-item"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Bottom Drawer Actions & Theme Switcher */}
          <div className="drawer-footer">
            <div className="drawer-theme-row">
              <span>Theme</span>
              <ThemeToggle />
            </div>

            <a
              href="https://wa.me/94779282503?text=Hi%20CS%20Advertising,%20I%20am%20contacting%20you%20from%20your%20website%20for%20a%20quotation."
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
              style={{
                width: "100%",
                justifyContent: "center",
                padding: "11px 10px",
                fontSize: "13px",
                fontWeight: "800",
                whiteSpace: "nowrap",
              }}
              onClick={closeMenu}
            >
              Message on WhatsApp
            </a>

            <a
              href="tel:+94779282503"
              onClick={closeMenu}
              className="drawer-call-link"
            >
              <span>Direct Call</span>
              <strong>077 928 2503</strong>
            </a>
          </div>
        </aside>
      </div>

      <style jsx>{`
        .desktop-nav {
          display: flex;
          align-items: center;
          gap: 24px;
          font-size: 14.5px;
          font-weight: 600;
        }
        .nav-link {
          color: var(--muted);
          text-decoration: none;
          transition: color 0.2s ease;
          position: relative;
        }
        .nav-link:hover {
          color: #ffffff;
          text-shadow: var(--glow);
        }
        :global([data-theme="light"]) .nav-link:hover {
          color: var(--red-deep);
          text-shadow: 0 0 10px rgba(225, 29, 46, 0.22);
        }
        .desktop-phone-btn {
          display: inline-flex;
          align-items: center;
          font-size: 13.5px;
          font-weight: 700;
          color: var(--text);
          padding: 8px 14px;
          border-radius: 8px;
          border: 1px solid var(--line);
          background: var(--panel);
          text-decoration: none;
          transition: border-color 0.2s ease, box-shadow 0.2s ease;
        }
        .desktop-phone-btn:hover {
          border-color: var(--red);
          box-shadow: var(--glow-soft);
        }
        .mobile-menu-btn {
          display: none;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          border-radius: 8px;
          background: var(--panel);
          border: 1px solid var(--line);
          color: var(--text);
          cursor: pointer;
          transition: border-color 0.2s ease, color 0.2s ease, box-shadow 0.2s ease;
        }
        .mobile-menu-btn:hover {
          border-color: var(--red);
          color: var(--red);
          box-shadow: var(--glow-soft);
        }

        /* Side-Opening Drawer */
        .side-drawer-overlay {
          position: fixed;
          inset: 0;
          z-index: 60;
          background: rgba(0, 0, 0, 0.58);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          opacity: 0;
          visibility: hidden;
          pointer-events: none;
          transition: opacity 0.28s ease, visibility 0.28s ease;
        }
        .side-drawer-overlay.is-open {
          opacity: 1;
          visibility: visible;
          pointer-events: auto;
        }

        .side-drawer-panel {
          position: fixed;
          top: 0;
          right: 0;
          bottom: 0;
          width: clamp(220px, 52vw, 310px);
          height: 100dvh;
          background: rgba(6, 6, 9, 0.96);
          backdrop-filter: blur(28px);
          -webkit-backdrop-filter: blur(28px);
          border-left: 1px solid rgba(255, 110, 118, 0.26);
          box-shadow: -20px 0 60px rgba(0, 0, 0, 0.72), inset 1px 0 24px rgba(255, 42, 54, 0.08);
          padding: 16px 16px calc(20px + env(safe-area-inset-bottom, 0px));
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          transform: translateX(100%);
          transition: transform 0.32s cubic-bezier(0.16, 1, 0.3, 1);
          overflow-y: auto;
        }
        .side-drawer-panel.is-open {
          transform: translateX(0);
        }

        :global([data-theme="light"]) .side-drawer-panel {
          background: rgba(248, 250, 252, 0.97);
          border-left: 1px solid var(--line);
          box-shadow: -20px 0 50px rgba(15, 23, 42, 0.16);
        }

        .drawer-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding-bottom: 18px;
          border-bottom: 1px solid var(--line-subtle);
        }

        :global(.drawer-pill-cta) {
          border-radius: 9999px !important;
          padding: 8px 14px !important;
          font-size: 11.5px !important;
          font-weight: 800 !important;
          letter-spacing: 0.07em;
          text-transform: uppercase;
          white-space: nowrap;
        }

        .drawer-close-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          border-radius: 8px;
          border: 1px solid rgba(255, 255, 255, 0.24);
          background: rgba(255, 255, 255, 0.04);
          color: var(--text);
          cursor: pointer;
          transition: border-color 0.2s ease, color 0.2s ease, box-shadow 0.2s ease;
        }
        .drawer-close-btn:hover {
          border-color: var(--red);
          color: var(--red);
          box-shadow: var(--glow-soft);
        }
        :global([data-theme="light"]) .drawer-close-btn {
          border-color: var(--line);
          background: #ffffff;
        }

        .drawer-nav {
          display: flex;
          flex-direction: column;
          gap: 6px;
          padding: 28px 0;
          margin-bottom: auto;
        }

        :global(.drawer-nav-item) {
          display: block;
          font-size: 15px;
          font-weight: 600;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--text);
          text-decoration: none;
          padding: 12px 8px;
          border-radius: 8px;
          transition: color 0.18s ease, text-shadow 0.18s ease, background-color 0.18s ease, padding-left 0.18s ease;
        }
        :global(.drawer-nav-item:hover),
        :global(.drawer-nav-item:active) {
          color: #ffffff !important;
          text-shadow: var(--glow);
          background: var(--red-subtle);
          padding-left: 14px;
        }
        :global([data-theme="light"]) :global(.drawer-nav-item:hover),
        :global([data-theme="light"]) :global(.drawer-nav-item:active) {
          color: var(--red-deep) !important;
          text-shadow: 0 0 12px rgba(225, 29, 46, 0.25);
        }

        .drawer-footer {
          display: flex;
          flex-direction: column;
          gap: 10px;
          border-top: 1px solid var(--line-subtle);
          padding-top: 16px;
        }

        .drawer-theme-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 6px 4px;
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--muted);
        }

        :global(.drawer-call-link) {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 6px;
          flex-wrap: wrap;
          padding: 10px 12px;
          border-radius: 8px;
          background: var(--panel);
          border: 1px solid var(--line);
          color: var(--muted);
          font-size: 12.5px;
          font-weight: 600;
          text-decoration: none;
          transition: border-color 0.2s ease, box-shadow 0.2s ease;
        }
        :global(.drawer-call-link strong) {
          color: var(--text);
          font-weight: 800;
          font-size: 13px;
          letter-spacing: 0.02em;
        }
        :global(.drawer-call-link:hover),
        :global(.drawer-call-link:active) {
          border-color: var(--red);
          box-shadow: var(--glow-soft);
        }

        @media (max-width: 1024px) {
          .desktop-nav {
            display: none;
          }
          .desktop-phone-btn {
            display: none;
          }
          .mobile-menu-btn {
            display: inline-flex;
          }
        }
        @media (max-width: 520px) {
          .nav-quote-btn {
            display: none;
          }
        }
      `}</style>
    </>
  );
}
