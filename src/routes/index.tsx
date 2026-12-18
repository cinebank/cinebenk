import { createFileRoute } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight, Clapperboard, Pause, Play, Plus } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import loginShot from "@/assets/filmmaker-login.jpg";
import viewerHome from "@/assets/viewer-home.jpg";
import agreementsShot from "@/assets/workspace-agreements.jpg";
import analyticsShot from "@/assets/workspace-analytics.jpg";
import catalogShot from "@/assets/workspace-catalog.png";
import earningsShot from "@/assets/workspace-earnings.jpg";
import overviewShot from "@/assets/workspace-overview.jpg";
import submissionsShot from "@/assets/workspace-submissions.jpg";
import {
  EarlyAccessDialog,
  FilmSubmissionForm,
  SUBMISSION_GUIDELINES,
} from "@/components/SignupForms";
import { BrandMark, SiteFooter } from "@/components/SiteFooter";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { films, type Film } from "@/data/films";
import greetings from "@/data/greetings.json";

const description =
  "CineBenk is a next-generation OTT platform bridging regional, independent and mainstream cinema. Tentative launch April 2027.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CineBenk · Cinema as a true experience" },
      { name: "description", content: description },
      { property: "og:title", content: "CineBenk · Cinema as a true experience" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const viewerReasons = [
  {
    title: "Regional, Indie & Mainstream Together",
    text: "Experience rich regional cinema and commercial mainstream hits side by side, with no jumping between niche apps and big platforms.",
  },
  {
    title: "Hidden Gems & Bold Voices",
    text: "Discover raw, unfiltered stories from independent filmmakers that rarely make it onto mainstream streaming giants.",
  },
  {
    title: "True Multilingual Discovery",
    text: "Watch cinema across a wide spectrum of languages and local dialects, opening up stories beyond the usual dominant industries.",
  },
  {
    title: "Deep Cultural Immersion",
    text: "Explore authentic regional life, traditions, and perspectives told by filmmakers rooted in those very cultures.",
  },
  {
    title: "Zero Clutter, Pure Cinema",
    text: "Skip the endless algorithm-driven scrolling. Every film is curated for storytelling and craft, so your watch time is always worth it.",
  },
];

const filmmakerPoints = [
  {
    title: "Self-Serve Dashboard",
    text: "Upload films, manage releases, and control your entire catalog directly from one dedicated portal, with no middlemen required.",
  },
  {
    title: "Transparent Approval Process",
    text: "Submit films through a clear, structured review workflow that gets your work live quickly while maintaining platform standards.",
  },
  {
    title: "You Set the Price",
    text: "Unlike rigid flat-fee or opaque buyout platforms, you set your own ticket or rental pricing and can update it anytime.",
  },
  {
    title: "Full Control Under Fair Terms",
    text: "Keep your film live, change its price, or bring it down, governed only by a transparent, mutually agreed minimum tenure starting at approval.",
  },
  {
    title: "Automated Monthly Payouts",
    text: "Earnings follow a predictable monthly payment cycle. Once your balance reaches ₹1,000 or more, payouts transfer automatically, with no manual follow-ups.",
  },
  {
    title: "Deep, Real-Time Audience Analytics",
    text: "Track exact live view counts, viewer locations (city, state, and country), scene-by-scene drop-off points, and attention hotspots.",
  },
];

const screens = [
  {
    label: "Sign in",
    title: "Password-free sign-in",
    desc: "Log in with a six-digit OTP sent to your mobile number.",
    src: loginShot,
    alt: "Filmmaker Room OTP login",
    height: 728,
  },
  {
    label: "Overview",
    title: "One workspace for everything",
    desc: "Earnings, live views and your next payout at a glance.",
    src: overviewShot,
    alt: "Overview dashboard",
    height: 1024,
  },
  {
    label: "My catalog",
    title: "You set the price, your way",
    desc: "Every film with its status, price, views and earnings.",
    src: catalogShot,
    alt: "My catalog",
    height: 695,
  },
  {
    label: "Submissions",
    title: "A clear review workflow",
    desc: "Follow each film from upload to release.",
    src: submissionsShot,
    alt: "Submissions workflow",
    height: 789,
  },
  {
    label: "Audience analytics",
    title: "See who watches, and where they leave",
    desc: "Views, viewer locations and scene-by-scene retention.",
    src: analyticsShot,
    alt: "Audience analytics",
    height: 789,
  },
  {
    label: "Earnings & payouts",
    title: "Paid automatically",
    desc: "Automatic monthly transfers once your balance reaches ₹1,000.",
    src: earningsShot,
    alt: "Earnings and payouts",
    height: 789,
  },
  {
    label: "Agreements",
    title: "Clear terms, film by film",
    desc: "One agreement per film, reviewed before you accept.",
    src: agreementsShot,
    alt: "Agreements",
    height: 789,
  },
];

const aboutHighlights = [
  {
    title: "Exclusive Hidden Gems",
    desc: "Rare, handpicked stories and overlooked masterpieces curated beyond algorithmic feeds.",
    side: "left" as const,
    slot: "top" as const,
  },
  {
    title: "Indie Filmmaker Cinema",
    desc: "Bold, original films brought directly from independent voices and emerging directors.",
    side: "left" as const,
    slot: "middle" as const,
  },
  {
    title: "Multi-Regional Languages",
    desc: "Explore cinema across regional languages and local dialects with authentic storytelling.",
    side: "left" as const,
    slot: "bottom" as const,
  },
  {
    title: "Award-Winning Films",
    desc: "Festival favorites, critically acclaimed selections, and celebrated craft in one place.",
    side: "right" as const,
    slot: "top" as const,
  },
  {
    title: "Android, iOS & TV Support",
    desc: "Built natively for mobile, Smart TV, and Web so your cinema follows every screen.",
    side: "right" as const,
    slot: "middle" as const,
  },
  {
    title: "Zero-Latency Offline Watch",
    desc: "Download titles ahead of time for instant, buffer-free playback anywhere, anytime.",
    side: "right" as const,
    slot: "bottom" as const,
  },
];

const pad = (n: number) => String(n).padStart(2, "0");

function PlayStoreLogo() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path
        opacity="0.85"
        d="M3.61 1.814L13.28 11.485 3.61 22.186a1.77 1.77 0 0 1-.61-1.35V3.164c0-.517.224-.995.61-1.35z"
      />
      <path d="M16.92 8.32L13.79 11.45 4.24 1.9c.38-.29.91-.36 1.4-.08l11.28 6.5z" />
      <path
        opacity="0.7"
        d="M20.68 10.57c1.05.6 1.05 2.26 0 2.86l-3.11 1.78-3.27-3.21 3.27-3.21 3.11 1.78z"
      />
      <path d="M16.92 15.68L5.64 22.18c-.49.28-1.02.21-1.4-.08l9.55-9.55 3.13 3.13z" />
    </svg>
  );
}

function AppleStoreLogo() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M16.365 12.695c-.022-2.297 1.874-3.404 1.96-3.457-1.072-1.566-2.735-1.78-3.32-1.804-1.397-.147-2.752.836-3.464.836-.726 0-1.825-.82-3.008-.797-1.523.023-2.948.905-3.73 2.27-1.613 2.794-.41 6.905 1.138 9.167.775 1.108 1.682 2.347 2.867 2.303 1.16-.047 1.594-.74 2.993-.74 1.387 0 1.79.74 3.002.712 1.244-.02 2.025-1.112 2.77-2.226.89-1.286 1.248-2.55 1.263-2.616-.028-.012-2.444-.934-2.471-3.648zM14.088 5.936c.626-.782 1.055-1.848.937-2.936-.907.04-2.04.626-2.692 1.391-.576.673-1.092 1.773-.957 2.815 1.019.078 2.065-.517 2.712-1.27z" />
    </svg>
  );
}

function AndroidTvLogo() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M17.53 10.67l1.73-3a.43.43 0 0 0-.16-.59.43.43 0 0 0-.59.16l-1.75 3.03A10.63 10.63 0 0 0 12 9.25c-1.7 0-3.31.37-4.76 1.02L5.49 7.24a.43.43 0 0 0-.59-.16.43.43 0 0 0-.16.59l1.73 3C3.65 12.22 1.78 15.05 1.5 18.38h21c-.28-3.33-2.15-6.16-4.97-7.71zM7.6 15.13a.92.92 0 1 1 0-1.84.92.92 0 0 1 0 1.84zm8.8 0a.92.92 0 1 1 0-1.84.92.92 0 0 1 0 1.84z"
      />
    </svg>
  );
}

function BrowserFrame({
  label,
  className,
  children,
}: {
  label: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`cb-browser ${className ?? ""}`}>
      <div className="cb-browser-bar">
        <i />
        <i />
        <i />
        <span>{label}</span>
      </div>
      {children}
    </div>
  );
}

function KeyPoints({ items, label }: { items: { title: string; text: string }[]; label: string }) {
  return (
    <div className="cb-points" aria-label={label}>
      {items.map((item, index) => (
        <details className="cb-point" key={item.title} open={index === 0}>
          <summary>
            <span className="cb-num">{pad(index + 1)}</span>
            <span className="cb-point-title">{item.title}</span>
            <Plus className="cb-point-icon" aria-hidden />
          </summary>
          <p>{item.text}</p>
        </details>
      ))}
    </div>
  );
}

// Two rows that scroll sideways together, four posters across per screen.
// The grid fills column by column, so each screen of eight is laid out as
// films 1-4 on the top row and 5-8 on the bottom row.
const filmsPerRow = 4;
const filmsPerScreen = filmsPerRow * 2;
const filmColumns = Array.from({ length: Math.ceil(films.length / filmsPerScreen) }, (_, screen) =>
  Array.from({ length: filmsPerRow }, (_, column) => {
    const top = screen * filmsPerScreen + column;
    return [films[top], films[top + filmsPerRow]];
  }),
)
  .flat(2)
  .filter((film) => film !== undefined);

type GreetingEntry = { greeting: string; language: string };
const greetingList: GreetingEntry[] = greetings;
const fallbackGreeting: GreetingEntry = { greeting: "Hello", language: "English" };

const posterFilms = films.filter(
  (film): film is typeof film & { poster: string } => typeof film.poster === "string",
);

function Index() {
  const [greetingIndex, setGreetingIndex] = useState(0);
  useEffect(() => {
    if (
      greetingList.length <= 1 ||
      (typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches)
    ) {
      return;
    }
    const timer = window.setInterval(() => {
      setGreetingIndex((index) => (index + 1) % greetingList.length);
    }, 650);
    return () => window.clearInterval(timer);
  }, []);
  const currentGreeting = greetingList[greetingIndex] ?? greetingList[0] ?? fallbackGreeting;

  const [reelPlaying, setReelPlaying] = useState(true);
  const toggleReel = () => setReelPlaying((playing) => !playing);
  const filmsRef = useRef<HTMLDivElement>(null);
  const [filmEdge, setFilmEdge] = useState<"start" | "middle" | "end">("start");
  const onFilmsScroll = () => {
    const el = filmsRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setFilmEdge(el.scrollLeft <= 4 ? "start" : el.scrollLeft >= max - 4 ? "end" : "middle");
  };
  const scrollFilms = (direction: 1 | -1) => {
    const el = filmsRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * el.clientWidth, behavior: "smooth" });
  };
  const trackRef = useRef<HTMLDivElement>(null);
  const goToScreen = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const target = Math.max(0, Math.min(screens.length - 1, index));
    track.scrollTo({ left: target * track.clientWidth, behavior: "smooth" });
  };
  const onTrackScroll = () => {
    const track = trackRef.current;
    if (!track || track.clientWidth === 0) return;
    setScreenIndex(Math.round(track.scrollLeft / track.clientWidth));
  };
  const [screenIndex, setScreenIndex] = useState(0);
  const [earlyAccessOpen, setEarlyAccessOpen] = useState(false);
  const [activeTrailer, setActiveTrailer] = useState<Film | null>(null);
  const screen = screens[screenIndex] ?? screens[0];

  const aboutStageRef = useRef<HTMLDivElement>(null);
  const [aboutVisible, setAboutVisible] = useState(false);
  const [activeAboutIndex, setActiveAboutIndex] = useState<number | null>(null);

  useEffect(() => {
    const node = aboutStageRef.current;
    if (!node) return;
    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setAboutVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setAboutVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.18, rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const onAboutPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (
      e.pointerType !== "mouse" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const el = aboutStageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const mx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const my = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    el.style.setProperty("--mx", mx.toFixed(3));
    el.style.setProperty("--my", my.toFixed(3));
  };

  const onAboutPointerLeave = () => {
    const el = aboutStageRef.current;
    if (!el) return;
    el.style.setProperty("--mx", "0");
    el.style.setProperty("--my", "0");
  };

  return (
    <div>
      <header className="cb-topbar">
        <a className="cb-brand" href="#top" aria-label="CineBenk home">
          <BrandMark />
          <span className="cb-brand-name">CINEBENK</span>
        </a>
        <nav className="cb-navlinks" aria-label="Sections">
          <a href="#top">Home</a>
          <a href="#about">About Us</a>
          <a href="#dashboard">Filmmaker Room</a>
          <a href="#why">Why CineBenk</a>
        </nav>
        <div className="cb-nav-actions">
          <a className="cb-nav-submit-btn" href="#submit">
            <Clapperboard aria-hidden />
            <span>Submit Your Film</span>
          </a>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="cb-slide cb-cover" id="top">
          <div className="cb-hero-copy">
            <p className="cb-greeting-stage" aria-live="polite">
              <span
                key={`${currentGreeting.language}-${currentGreeting.greeting}`}
                className="cb-greeting-item"
              >
                <span className="cb-greeting-word">{currentGreeting.greeting}</span>
                <span className="cb-greeting-sub">{currentGreeting.language}</span>
              </span>
            </p>
            <div className="cb-hero-logo">
              <BrandMark />
              <span className="cb-wordmark">CINEBENK</span>
            </div>
            <h1>
              A Fresh <span className="cb-red">OTT Experience</span>
            </h1>
            <div className="cb-launch-platforms">
              <p className="cb-launch-label">launching soon on</p>
              <ul className="cb-platform-list" aria-label="Upcoming launch platforms">
                <li className="cb-platform-pill">
                  <PlayStoreLogo />
                  <span>
                    <small className="cb-platform-sub-upper">Get it on</small>
                    <b>Google Play</b>
                  </span>
                </li>
                <li className="cb-platform-pill">
                  <AppleStoreLogo />
                  <span>
                    <small>Download on the</small>
                    <b>App Store</b>
                  </span>
                </li>
                <li className="cb-platform-pill">
                  <AndroidTvLogo />
                  <span>
                    <small className="cb-platform-sub-upper">Watch on</small>
                    <b>Android TV</b>
                  </span>
                </li>
              </ul>
            </div>
          </div>
          <div className="cb-video" aria-label="Preview reel of films in the CineBenk collection">
            <div className="cb-reel-stage">
              <div className={`cb-reel-track ${reelPlaying ? "" : "is-paused"}`}>
                {[0, 1].map((copyIndex) =>
                  posterFilms.map((film) => (
                    <div
                      className="cb-reel-card"
                      key={`${copyIndex}-${film.title}`}
                      aria-hidden={copyIndex === 1}
                    >
                      <img
                        src={film.poster}
                        alt={copyIndex === 0 ? `${film.title} poster` : ""}
                        width={400}
                        height={600}
                      />
                    </div>
                  )),
                )}
              </div>
            </div>
            <span className="cb-video-tag">
              <i />
              Preview reel
            </span>
            <button
              type="button"
              className="cb-video-toggle"
              aria-label={reelPlaying ? "Pause poster reel" : "Play poster reel"}
              onClick={toggleReel}
            >
              {reelPlaying ? <Pause aria-hidden /> : <Play aria-hidden />}
            </button>
          </div>
          <dl className="cb-stats">
            <div>
              <dt>April 2027</dt>
              <dd>Tentative launch</dd>
            </div>
            <div>
              <dt>4 screens</dt>
              <dd>Android, iOS, Smart TV, Web</dd>
            </div>
            <div>
              <dt>Regional + Mainstream</dt>
              <dd>One platform</dd>
            </div>
          </dl>
        </section>

        {/* Curated collection: two rows of posters that scroll sideways */}
        <section className="cb-slide alt" id="collection">
          <div className="cb-films-head">
            <div>
              <h2 className="cb-display">
                An Exclusive Collection of <span className="cb-red">Curated Cinema</span>
              </h2>
            </div>
            <div className="cb-slider-nav">
              <button
                type="button"
                className="cb-slider-arrow"
                aria-label="Previous films"
                disabled={filmEdge === "start"}
                onClick={() => scrollFilms(-1)}
              >
                <ChevronLeft aria-hidden="true" />
              </button>
              <button
                type="button"
                className="cb-slider-arrow"
                aria-label="Next films"
                disabled={filmEdge === "end"}
                onClick={() => scrollFilms(1)}
              >
                <ChevronRight aria-hidden="true" />
              </button>
            </div>
          </div>
          <div
            className="cb-films"
            ref={filmsRef}
            onScroll={onFilmsScroll}
            role="list"
            aria-label="Curated films"
            tabIndex={0}
          >
            {filmColumns.map((film) => {
              const posterContent = film.poster ? (
                <img src={film.poster} alt={`${film.title} poster`} width={400} height={600} />
              ) : (
                <span className="cb-film-empty">
                  <Clapperboard aria-hidden />
                  Poster coming soon
                </span>
              );

              return (
                <article className="cb-film" role="listitem" key={film.title}>
                  <div className="cb-film-poster">
                    {film.trailerEmbedUrl ? (
                      <button
                        type="button"
                        className="cb-film-trigger"
                        onClick={() => setActiveTrailer(film)}
                        aria-label={`Watch trailer for ${film.title}`}
                      >
                        {posterContent}
                        <span className="cb-film-play" aria-hidden>
                          <Play />
                        </span>
                      </button>
                    ) : (
                      posterContent
                    )}
                  </div>
                  <h3>{film.title}</h3>
                  <p>{film.filmmaker}</p>
                </article>
              );
            })}
          </div>
        </section>

        {/* About Us with center mobile showcase */}
        <section className="cb-slide cb-about-section" id="about">
          <div className="cb-about-head">
            <h2>About Us</h2>
            <p className="cb-lead">
              CineBenk gives great cinema a dedicated stage—bringing regional, independent, and
              mainstream films together across Android, iOS, Smart TV, and Web while giving
              filmmakers full control, transparent terms, and direct earnings.
            </p>
          </div>

          <div
            ref={aboutStageRef}
            className={`cb-about-stage ${aboutVisible ? "is-visible" : ""}`}
            onPointerMove={onAboutPointerMove}
            onPointerLeave={onAboutPointerLeave}
          >
            <svg
              className="cb-about-traces"
              viewBox="0 0 1000 560"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="cb-trace-left" x1="100%" y1="0%" x2="0%" y2="0%">
                  <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="var(--primary-glow)" stopOpacity="0.2" />
                </linearGradient>
                <linearGradient id="cb-trace-right" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="var(--primary-glow)" stopOpacity="0.2" />
                </linearGradient>
              </defs>
              {[
                { d: "M 410 195 C 375 195, 360 95, 326 95", cx: 326, cy: 95, side: "left" },
                { d: "M 410 280 C 375 280, 360 280, 326 280", cx: 326, cy: 280, side: "left" },
                { d: "M 410 365 C 375 365, 360 465, 326 465", cx: 326, cy: 465, side: "left" },
                { d: "M 590 195 C 625 195, 640 95, 674 95", cx: 674, cy: 95, side: "right" },
                { d: "M 590 280 C 625 280, 640 280, 674 280", cx: 674, cy: 280, side: "right" },
                { d: "M 590 365 C 625 365, 640 465, 674 465", cx: 674, cy: 465, side: "right" },
              ].map((trace, index) => (
                <g
                  key={trace.d}
                  className={`cb-trace-group ${activeAboutIndex === index ? "is-active" : ""}`}
                >
                  <path
                    className="cb-trace-line"
                    d={trace.d}
                    stroke={`url(#cb-trace-${trace.side})`}
                    style={{ "--trace-delay": `${180 + index * 90}ms` } as React.CSSProperties}
                  />
                  <path
                    className="cb-trace-pulse"
                    d={trace.d}
                    style={{ "--pulse-delay": `${index * 0.55}s` } as React.CSSProperties}
                  />
                  <circle
                    className="cb-trace-dot"
                    cx={trace.cx}
                    cy={trace.cy}
                    r="4"
                    style={{ "--trace-delay": `${420 + index * 90}ms` } as React.CSSProperties}
                  />
                </g>
              ))}
            </svg>

            {(["left", "right"] as const).map((side) => (
              <div key={side} className={`cb-about-col cb-about-col-${side}`}>
                {aboutHighlights
                  .map((item, idx) => ({ item, idx }))
                  .filter(({ item }) => item.side === side)
                  .map(({ item, idx }) => (
                    <article
                      key={item.title}
                      className={`cb-about-box cb-about-box-${item.side} cb-about-box-${item.slot}`}
                      style={
                        {
                          "--box-delay": `${160 + idx * 110}ms`,
                          "--float-delay": `${idx * -1.1}s`,
                          "--shimmer-delay": `${idx * 1.15}s`,
                        } as React.CSSProperties
                      }
                      onMouseEnter={() => setActiveAboutIndex(idx)}
                      onMouseLeave={() => setActiveAboutIndex(null)}
                    >
                      <div className="cb-about-box-inner">
                        <h3>{item.title}</h3>
                        <p>{item.desc}</p>
                      </div>
                    </article>
                  ))}
              </div>
            ))}

            <div className="cb-about-phone-wrap">
              <div className="cb-phone-aura" aria-hidden="true" />
              <div className="cb-phone-ring" aria-hidden="true" />
              <div className="cb-phone-ring cb-phone-ring-2" aria-hidden="true" />
              <div className="cb-phone">
                <div className="cb-screen">
                  <img
                    src={viewerHome}
                    alt="CineBenk viewer app home screen prototype"
                    width={935}
                    height={2000}
                    loading="lazy"
                  />
                  <span className="cb-screen-sheen" aria-hidden="true" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Filmmaker dashboard: sign-in and workspace screens in one slider */}
        <section className="cb-slide alt" id="dashboard">
          <div className="cb-head" style={{ marginBottom: 24 }}>
            <h2 style={{ maxWidth: "none" }}>A glimpse of how it works.</h2>
            <p className="cb-lead">
              From signing in to getting paid: the filmmaker dashboard, screen by screen.
            </p>
          </div>
          <div className="cb-steps" role="group" aria-label="Dashboard screens">
            {screens.map((item, index) => (
              <button
                key={item.label}
                type="button"
                className={`cb-step ${index === screenIndex ? "on" : ""}`}
                aria-current={index === screenIndex}
                onClick={() => goToScreen(index)}
              >
                <span>{pad(index + 1)}</span>
                {item.label}
              </button>
            ))}
          </div>
          <div
            className="cb-slider"
            role="group"
            aria-roledescription="carousel"
            aria-label="Filmmaker dashboard screens"
          >
            <div className="cb-slider-track" ref={trackRef} onScroll={onTrackScroll}>
              {screens.map((item, index) => (
                <div
                  key={item.label}
                  className="cb-slider-item"
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${index + 1} of ${screens.length}: ${item.label}`}
                >
                  <BrowserFrame label={`Filmmaker Room · ${item.label}`}>
                    <img
                      className="cb-slider-img"
                      src={item.src}
                      alt={item.alt}
                      width={1200}
                      height={item.height}
                      loading="lazy"
                    />
                  </BrowserFrame>
                </div>
              ))}
            </div>
            <div className="cb-slider-foot">
              <div className="cb-slider-info" aria-live="polite">
                <p className="cb-slider-count">
                  {pad(screenIndex + 1)} / {pad(screens.length)} · {screen?.label}
                </p>
                <h3>{screen?.title}</h3>
                <p className="cb-slider-desc">{screen?.desc}</p>
              </div>
              <div className="cb-slider-nav">
                <button
                  type="button"
                  className="cb-slider-arrow"
                  aria-label="Previous screen"
                  disabled={screenIndex === 0}
                  onClick={() => goToScreen(screenIndex - 1)}
                >
                  <ChevronLeft aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="cb-slider-arrow"
                  aria-label="Next screen"
                  disabled={screenIndex === screens.length - 1}
                  onClick={() => goToScreen(screenIndex + 1)}
                >
                  <ChevronRight aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Film Submission */}
        <section className="cb-slide has-forms cb-submit-section" id="submit">
          <div className="cb-submit-head">
            <p className="cb-eyebrow cb-eyebrow-line">Filmmaker Submissions</p>
            <h2>
              Submit Your <span className="cb-red">Film</span>
            </h2>
            <p className="cb-lead">
              Great stories deserve to be seen. Submit your film to Cinebenk and become part of a
              curated world of independent cinema.
            </p>
          </div>

          <div className="cb-submit-layout">
            <aside className="cb-guidelines-card" aria-labelledby="submission-guidelines-heading">
              <div className="cb-guidelines-head">
                <p className="cb-eyebrow" style={{ marginBottom: 8 }}>
                  Before you submit
                </p>
                <h3 id="submission-guidelines-heading">Submission Guidelines</h3>
              </div>
              <ol className="cb-guidelines-list">
                {SUBMISSION_GUIDELINES.map((rule, index) => (
                  <li key={rule}>
                    <span className="cb-num">{pad(index + 1)}</span>
                    <span>{rule}</span>
                  </li>
                ))}
              </ol>
            </aside>

            <FilmSubmissionForm />
          </div>
        </section>

        {/* For viewers: key points that expand */}
        <section className="cb-slide alt" id="why">
          <div className="cb-split">
            <div className="cb-points-head">
              <p className="cb-eyebrow">For viewers</p>
              <h2 className="cb-display">
                Cinema, without <span className="cb-red">the clutter.</span>
              </h2>
              <p className="cb-lead">
                Five reasons to watch on CineBenk. Open any point to read more.
              </p>
            </div>
            <KeyPoints items={viewerReasons} label="Reasons for viewers" />
          </div>
        </section>

        {/* For filmmakers: key points that expand */}
        <section className="cb-slide" id="filmmakers">
          <div className="cb-split">
            <div className="cb-points-head">
              <p className="cb-eyebrow">For filmmakers</p>
              <h2 className="cb-display">
                Your films. Your pricing. <span className="cb-red">Your terms.</span>
              </h2>
              <p className="cb-lead">
                Six things CineBenk gives filmmakers. Open any point to read more.
              </p>
            </div>
            <KeyPoints items={filmmakerPoints} label="What filmmakers get" />
          </div>
        </section>

        {/* Launch */}
        <section className="cb-slide cb-closing" id="launch">
          <h1>
            Launching <span className="cb-red">April 2027.</span>
          </h1>
          <p className="cb-lead">
            The date is tentative and will be confirmed as the platform firms up. Cinema comes
            first, and so do the people who make it.
          </p>
          <div className="cb-cta">
            <a className="cb-btn cb-btn-primary" href="#submit">
              Submit Your Film
            </a>
            <button
              type="button"
              className="cb-btn cb-btn-ghost cursor-pointer"
              onClick={() => setEarlyAccessOpen(true)}
            >
              Get early access
            </button>
          </div>
        </section>
      </main>

      <SiteFooter />

      <EarlyAccessDialog open={earlyAccessOpen} onOpenChange={setEarlyAccessOpen} />

      <Dialog
        open={activeTrailer !== null}
        onOpenChange={(open) => {
          if (!open) setActiveTrailer(null);
        }}
      >
        <DialogContent
          aria-describedby={undefined}
          className="max-w-4xl gap-0 overflow-hidden border-border bg-black p-0"
        >
          {activeTrailer?.trailerEmbedUrl ? (
            <>
              <DialogTitle className="sr-only">{activeTrailer.title}</DialogTitle>
              <div className="aspect-video w-full bg-black">
                <iframe
                  src={activeTrailer.trailerEmbedUrl}
                  title={`${activeTrailer.title} trailer`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              </div>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}
