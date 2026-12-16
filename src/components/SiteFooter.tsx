import { Link } from "@tanstack/react-router";
import { Globe, Mail } from "lucide-react";

import cinebenkLogo from "@/assets/cinebenk-logo.png";
import contactData from "@/data/contact.json";

export function BrandMark() {
  return <img className="cb-mark" src={cinebenkLogo} alt="CineBenk" width={512} height={358} />;
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12.04 2a9.9 9.9 0 0 0-8.57 14.84L2 22l5.3-1.39a9.9 9.9 0 0 0 4.74 1.21h.01A9.91 9.91 0 0 0 12.04 2Zm5.78 14.07c-.24.68-1.42 1.3-1.97 1.38-.5.08-1.15.11-1.85-.11-.43-.14-.98-.32-1.69-.63-2.98-1.29-4.92-4.3-5.07-4.5-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.38.79-.38.2 0 .4 0 .57.01.18.01.43-.07.67.51.24.6.84 2.06.91 2.21.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.31.4-.44.54-.15.15-.3.31-.13.61.18.3.78 1.29 1.68 2.09 1.15 1.03 2.13 1.35 2.43 1.5.3.15.48.13.66-.08.18-.2.75-.88.95-1.18.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.23.57.35.08.13.08.73-.17 1.41Z"
      />
    </svg>
  );
}

function SocialIcon({ name }: { name: string }) {
  const key = name.trim().toLowerCase();
  if (key === "instagram") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (key === "youtube") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.78 12 4.78 12 4.78s-5.93 0-7.64.46A2.75 2.75 0 0 0 2.42 7.2 28.8 28.8 0 0 0 2 12a28.8 28.8 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.95c1.71.46 7.64.46 7.64.46s5.93 0 7.64-.46a2.75 2.75 0 0 0 1.94-1.95A28.8 28.8 0 0 0 22 12a28.8 28.8 0 0 0-.42-4.81ZM10 15.1V8.9L15.4 12 10 15.1Z" />
      </svg>
    );
  }
  if (key === "facebook") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M13.5 21v-7.5h2.52l.38-2.93H13.5V8.7c0-.85.24-1.43 1.46-1.43h1.56V4.64A20.8 20.8 0 0 0 14.24 4.5c-2.26 0-3.8 1.38-3.8 3.91v2.16H7.9v2.93h2.54V21h3.06Z" />
      </svg>
    );
  }
  if (key === "x" || key === "twitter") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
      </svg>
    );
  }
  if (key === "linkedin") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M6.94 8.5A1.94 1.94 0 1 1 6.94 4.6a1.94 1.94 0 0 1 0 3.89ZM5.25 19.5h3.38V9.94H5.25v9.56Zm5.38-9.56h3.24v1.3h.05c.45-.85 1.55-1.75 3.19-1.75 3.41 0 4.04 2.25 4.04 5.17v4.84h-3.37v-4.29c0-1.02-.02-2.34-1.43-2.34-1.43 0-1.65 1.12-1.65 2.27v4.36h-3.37V9.94Z" />
      </svg>
    );
  }
  return <Globe aria-hidden="true" />;
}

export function SiteFooter() {
  const email = contactData.email?.trim();
  const whatsappDisplay = contactData.whatsapp?.display?.trim();
  const whatsappDigits = (contactData.whatsapp?.number || whatsappDisplay || "").replace(/\D/g, "");
  const socials = (contactData.socials ?? []).filter(
    (item) => item.name?.trim() && item.url?.trim(),
  );

  return (
    <footer className="cb-footer">
      <div className="cb-footer-inner">
        <div className="cb-footer-brand">
          <Link className="cb-brand" to="/" aria-label="CineBenk home">
            <BrandMark />
            <span className="cb-brand-name">CINEBENK</span>
          </Link>
          <p className="cb-footer-copy">© 2026 CineBenk · Cinema as a true experience</p>
        </div>
        <div className="cb-footer-nav">
          <nav className="cb-footer-links" aria-label="Footer navigation">
            <Link to="/" hash="top">
              Home
            </Link>
            <Link to="/" hash="about">
              About Us
            </Link>
            <Link to="/" hash="why">
              Why CineBenk
            </Link>
          </nav>
          <nav className="cb-footer-links cb-footer-legal" aria-label="Legal">
            <Link to="/terms">Terms &amp; Conditions</Link>
            <Link to="/privacy">Privacy Policy</Link>
          </nav>
        </div>
      </div>

      {(email || (whatsappDisplay && whatsappDigits) || socials.length > 0) && (
        <div className="cb-footer-meta">
          <div className="cb-footer-contact">
            {email ? (
              <a className="cb-footer-contact-link" href={`mailto:${email}`}>
                <Mail aria-hidden="true" />
                <span>{email}</span>
              </a>
            ) : null}
            {whatsappDisplay && whatsappDigits ? (
              <a
                className="cb-footer-contact-link"
                href={`https://wa.me/${whatsappDigits}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Chat on WhatsApp at ${whatsappDisplay}`}
              >
                <WhatsAppIcon />
                <span>{whatsappDisplay}</span>
              </a>
            ) : null}
          </div>

          {socials.length > 0 ? (
            <nav className="cb-footer-socials" aria-label="Social media">
              {socials.map((social) => (
                <a
                  key={social.name}
                  className="cb-footer-social-link"
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  title={social.name}
                >
                  <SocialIcon name={social.name} />
                </a>
              ))}
            </nav>
          ) : null}
        </div>
      )}
    </footer>
  );
}
