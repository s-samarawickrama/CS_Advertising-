"use client";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>© 2026 CS Advertising. Your visibility is your success.</div>
        <div className="footer-links">
          <a
            href="https://maps.app.goo.gl/bKx8XBbLHe53FMZT8?g_st=aw"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "var(--muted)", textDecoration: "none" }}
          >
            Boralesgamuwa, Sri Lanka
          </a>
          <span>•</span>
          <a
            href="https://wa.me/94779282503"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "var(--red)", textDecoration: "none", fontWeight: "700" }}
          >
            077 928 2503
          </a>
        </div>
      </div>

      <style jsx>{`
        .site-footer {
          padding: 36px 0;
          color: var(--muted);
          font-size: 14.5px;
          border-top: 1px solid var(--line);
        }

        .footer-inner {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 12px;
        }

        .footer-links {
          display: flex;
          gap: 16px;
          align-items: center;
          flex-wrap: wrap;
        }

        @media (max-width: 768px) {
          .site-footer {
            padding-bottom: 92px;
          }
        }
      `}</style>
    </footer>
  );
}
