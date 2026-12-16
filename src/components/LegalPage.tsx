import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

import { BrandMark, SiteFooter } from "@/components/SiteFooter";

export function LegalPage({ title }: { title: string }) {
  return (
    <div className="cb-legal-shell">
      <header className="cb-topbar">
        <Link className="cb-brand" to="/" aria-label="CineBenk home">
          <BrandMark />
          <span className="cb-brand-name">CINEBENK</span>
        </Link>
        <Link className="cb-nav-cta" to="/">
          <ArrowLeft aria-hidden />
          <span>
            <b>Back to home</b>
          </span>
        </Link>
      </header>

      <main className="cb-legal-main">
        <section className="cb-legal-card">
          <h1>{title}</h1>
          <p className="cb-legal-note">
            This page is intentionally blank and will be updated before launch.
          </p>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
