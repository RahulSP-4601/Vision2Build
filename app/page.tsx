"use client";

import "./page.css";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useRef } from "react";
import type { LucideIcon } from "lucide-react";
import {
  ArrowUp,
  Blocks,
  CalendarClock,
  ChevronRight,
  Code2,
  FileInput,
  Gauge,
  Headset,
  House,
  LayoutPanelTop,
  MailCheck,
  RefreshCw,
  Smartphone,
  TabletSmartphone,
  Trophy,
  Type,
} from "lucide-react";

const navItems = [
  { label: "Showcase", href: "#demos" },
  { label: "Responsive Design", href: "#responsive" },
  { label: "Site Pages", href: "#inner-pages" },
  { label: "Capabilities", href: "#features" },
];

const heroWorkColumns = [
  [
    {
      image:
        "https://themejunction.net/html/webency/demo/assets/images/hero/hero-1.png",
      chrome: "teal",
    },
    {
      image:
        "https://themejunction.net/html/webency/demo/assets/images/about/about-1.png",
      chrome: "violet",
    },
    {
      image:
        "https://themejunction.net/html/webency/demo/assets/images/portfolio/portfolio-1.jpg",
      chrome: "teal",
    },
  ],
  [
    {
      image:
        "https://themejunction.net/html/webency/demo/assets/images/about/about-2.png",
      chrome: "violet",
    },
    {
      image:
        "https://themejunction.net/html/webency/demo/assets/images/portfolio/portfolio-2.jpg",
      chrome: "teal",
    },
    {
      image:
        "https://themejunction.net/html/webency/demo/assets/images/blog/blog-1.jpg",
      chrome: "violet",
    },
  ],
  [
    {
      image:
        "https://themejunction.net/html/webency/demo/assets/images/about/about-3.png",
      chrome: "teal",
    },
    {
      image:
        "https://themejunction.net/html/webency/demo/assets/images/hero/hero-1.png",
      chrome: "violet",
    },
    {
      image:
        "https://themejunction.net/html/webency/demo/assets/images/portfolio/portfolio-3.jpg",
      chrome: "teal",
    },
  ],
  [
    {
      image:
        "https://themejunction.net/html/webency/demo/assets/images/about/about-4.png",
      chrome: "violet",
    },
    {
      image:
        "https://themejunction.net/html/webency/demo/assets/images/blog/blog-2.jpg",
      chrome: "teal",
    },
    {
      image:
        "https://themejunction.net/html/webency/demo/assets/images/portfolio/portfolio-4.jpg",
      chrome: "violet",
    },
  ],
  [
    {
      image:
        "https://themejunction.net/html/webency/demo/assets/images/hero/hero-1.png",
      chrome: "teal",
    },
    {
      image:
        "https://themejunction.net/html/webency/demo/assets/images/about/about-1.png",
      chrome: "violet",
    },
    {
      image:
        "https://themejunction.net/html/webency/demo/assets/images/blog/blog-3.jpg",
      chrome: "teal",
    },
  ],
  [
    {
      image:
        "https://themejunction.net/html/webency/demo/assets/images/about/about-2.png",
      chrome: "violet",
    },
    {
      image:
        "https://themejunction.net/html/webency/demo/assets/images/portfolio/portfolio-2.jpg",
      chrome: "teal",
    },
    {
      image:
        "https://themejunction.net/html/webency/demo/assets/images/about/about-3.png",
      chrome: "violet",
    },
  ],
];

const demoCards = [
  {
    title: "Home 01",
    image:
      "https://themejunction.net/html/webency/demo/assets/images/hero/hero-1.png",
  },
  {
    title: "Home 02",
    image:
      "https://themejunction.net/html/webency/demo/assets/images/about/about-1.png",
  },
  {
    title: "Home 03",
    image:
      "https://themejunction.net/html/webency/demo/assets/images/about/about-2.png",
  },
  {
    title: "Home 04",
    image:
      "https://themejunction.net/html/webency/demo/assets/images/portfolio/portfolio-1.jpg",
  },
];

const performanceCards: Array<{
  icon: LucideIcon;
  title: string;
  text: string;
}> = [
  {
    icon: Gauge,
    title: "Fast Performance",
    text: "Optimized for a smaller build size, faster dev compilation and dozens of other improvements.",
  },
  {
    icon: TabletSmartphone,
    title: "Fully Responsive",
    text: "Optimized for a smaller build size, faster dev compilation and dozens of other improvements.",
  },
  {
    icon: Headset,
    title: "Fast & Friendly Support",
    text: "Optimized for a smaller build size, faster dev compilation and dozens of other improvements.",
  },
  {
    icon: Code2,
    title: "Standard Clean Coded",
    text: "Optimized for a smaller build size, faster dev compilation and dozens of other improvements.",
  },
];

const innerPages = [
  "Services Details",
  "Our Services",
  "About Us",
  "Portfolio",
  "Our Team",
  "F.A.Q",
  "Blog Details",
  "Contact",
];

const featureGrid: Array<{ icon: LucideIcon; title: string }> = [
  { icon: House, title: "10 Homepages" },
  { icon: FileInput, title: "30+ Inner Pages" },
  { icon: Smartphone, title: "Fully Responsive" },
  { icon: Gauge, title: "Speed Optimized" },
  { icon: LayoutPanelTop, title: "Unique Header" },
  { icon: LayoutPanelTop, title: "Unique Footer" },
  { icon: Blocks, title: "60+ Unique Elements" },
  { icon: Type, title: "Built Google Fonts" },
  { icon: Trophy, title: "Award Wining Design" },
  { icon: MailCheck, title: "Contact Form 7" },
  { icon: RefreshCw, title: "Free Regular Update" },
  { icon: CalendarClock, title: "24/7 Support" },
];

function PreviewCard({
  title,
  image,
  compact = false,
}: {
  title: string;
  image: string;
  compact?: boolean;
}) {
  return (
    <article className={`demo-card${compact ? " demo-card-compact" : ""}`}>
      <div className="demo-shot">
        <img src={image} alt={title} />
      </div>
      <div className="demo-label">
        <span>{title}</span>
      </div>
      <a href="#top" className="preview-pill">
        Preview
      </a>
    </article>
  );
}

export default function Home() {
  const [isHeaderSolid, setIsHeaderSolid] = useState(false);
  const demosSectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const nextSectionTop =
        demosSectionRef.current?.offsetTop ?? window.innerHeight;
      const headerTrigger = Math.max(nextSectionTop - 126, 0);
      setIsHeaderSolid(window.scrollY >= headerTrigger);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return (
    <>
      <main className="showcase-page" id="top">
        <header
          className={`showcase-header${isHeaderSolid ? " showcase-header-solid" : " showcase-header-transparent"}`}
        >
          <div className="showcase-shell header-inner">
            <a className="brand-lockup" href="#hero">
              <span className="brand-logo-frame">
                <Image
                  className="brand-logo"
                  src="/logo.png"
                  alt="Vision2Build logo"
                  width={84}
                  height={84}
                  priority
                />
              </span>
              <span className="brand-wordmark">Vision2Build</span>
            </a>

            <nav className="header-nav" aria-label="Primary">
              {navItems.map((item) => (
                <a key={item.label} href={item.href}>
                  {item.label}
                </a>
              ))}
            </nav>

            <a className="header-buy-btn" href="#contact">
              Contact Us
            </a>
          </div>
        </header>

        <section className="hero-showcase" id="hero">
          <div className="hero-overlay" />
          <div className="hero-focus-veil" aria-hidden="true" />
          <div className="hero-work-wall" aria-hidden="true">
            <div className="hero-work-tilt">
              {heroWorkColumns.map((column, columnIndex) => (
                <div
                  className={`hero-work-column hero-work-column-${columnIndex % 2 === 0 ? "down" : "up"}`}
                  key={`hero-column-${columnIndex}`}
                >
                  {[...column, ...column].map((card, cardIndex) => (
                    <article
                      className={`hero-work-card hero-work-card-${card.chrome}`}
                      key={`${columnIndex}-${cardIndex}`}
                    >
                      <div className="hero-work-frame">
                        <div className="hero-work-topbar">
                          <div className="hero-work-dots">
                            <span />
                            <span />
                            <span />
                          </div>
                          <div className="hero-work-address" />
                        </div>
                        <div className="hero-work-image-wrap">
                          <img src={card.image} alt="" />
                          <div className="hero-work-image-fade" />
                        </div>
                        <div className="hero-work-footer">
                          <div className="hero-work-mini-copy">
                            <span />
                            <span />
                            <span />
                          </div>
                          <div className="hero-work-stats">
                            <span />
                            <span />
                            <span />
                          </div>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div className="showcase-shell hero-copy-wrap">
            <h1>
              <span>Joh Dikta hai</span>
              <span>Woh Bikta hai!</span>
            </h1>
          </div>
        </section>

        <section
          className="demos-intro section-space"
          id="demos"
          ref={demosSectionRef}
        >
          <div className="showcase-shell">
            <div className="section-title section-title-clean">
              <span className="section-kicker">Unique Main Demos</span>
              <h2>Let&apos;s Look at Our Awesome Demos</h2>
              <p>
                Home pages with real and ready content as your need. Updated
                technology and smooth animation.
              </p>
            </div>

            <div className="benefit-row">
              {[
                "One Click Import",
                "Change Fonts & Colors Globally",
                "Powerful Theme Options",
              ].map((item) => (
                <div className="benefit-item" key={item}>
                  <ChevronRight size={18} />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="demo-grid">
              {demoCards.map((card) => (
                <PreviewCard key={card.title} {...card} />
              ))}
            </div>
          </div>
        </section>

        <section className="performance-band">
          <div className="showcase-shell performance-grid">
            {performanceCards.map(({ icon: Icon, title, text }) => (
              <article className="performance-card" key={title}>
                <Icon size={52} strokeWidth={1.5} />
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="devices-section section-space" id="responsive">
          <div className="showcase-shell">
            <div className="section-title devices-title">
              <span className="section-kicker">Ready For All Devices</span>
              <h2>
                We Crete Fully Responsive Design! Ready to Use For Any Device
              </h2>
            </div>

            <div className="devices-stage">
              <div
                className="devices-stage-glow devices-stage-glow-left"
                aria-hidden="true"
              />
              <div
                className="devices-stage-glow devices-stage-glow-right"
                aria-hidden="true"
              />
              <div className="devices-stage-lines" aria-hidden="true" />
              <div className="devices-stage-frame">
                <img
                  src="https://webency.themejunction.net/preview/assets/images/demo/device-1.jpg"
                  alt="Responsive website preview across desktop, laptop, tablet, and phone devices"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="inner-pages-section" id="inner-pages">
          <div className="showcase-shell">
            <div className="section-title section-title-dark section-title-clean">
              <span className="section-kicker">Much More Inner Pages</span>
              <h2>Beautiful Inner Pages &amp; Layout</h2>
              <p>
                Home pages with real and ready content as your need. Updated
                technology and smooth animation.
              </p>
            </div>
          </div>

          <div className="marquee marquee-left">
            <div className="marquee-track">
              {[...innerPages, ...innerPages].map((title, index) => (
                <div className="inner-card" key={`${title}-${index}`}>
                  <div className="inner-card-shot">
                    <img
                      src={`https://themejunction.net/html/webency/demo/assets/images/blog/blog-${(index % 3) + 1}.jpg`}
                      alt={title}
                    />
                  </div>
                  <div className="inner-card-label">{title}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="marquee marquee-right">
            <div className="marquee-track">
              {[
                ...innerPages.slice().reverse(),
                ...innerPages.slice().reverse(),
              ].map((title, index) => (
                <div className="inner-card" key={`${title}-reverse-${index}`}>
                  <div className="inner-card-shot">
                    <img
                      src={`https://themejunction.net/html/webency/demo/assets/images/portfolio/portfolio-${(index % 4) + 1}.jpg`}
                      alt={title}
                    />
                  </div>
                  <div className="inner-card-label">{title}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="features-section section-space" id="features">
          <div className="showcase-shell">
            <div className="section-title">
              <span className="section-kicker">Our Awesome Features</span>
              <h2>Bundled with popular creative features</h2>
            </div>

            <div className="features-grid">
              {featureGrid.map(({ icon: Icon, title }) => (
                <article className="feature-card" key={title}>
                  <div className="feature-icon">
                    <Icon size={72} strokeWidth={1.6} />
                  </div>
                  <h3>{title}</h3>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section section-space" id="contact">
          <div className="showcase-shell contact-grid">
            <div className="contact-copy">
              <span className="section-kicker">Contact Vision2Build</span>
              <h2>
                Let&apos;s build a website that looks sharp and converts
                clearly.
              </h2>
              <p>
                We design polished web experiences for brands that want stronger
                storytelling, cleaner positioning, and more confident digital
                execution.
              </p>

              <div className="contact-points">
                <div className="contact-point">
                  <span className="contact-point-label">Email</span>
                  <a href="mailto:rahul@vision2build.in">
                    rahul@vision2build.in
                  </a>
                </div>
                <div className="contact-point">
                  <span className="contact-point-label">Phone</span>
                  <a href="tel:+918655712707">+91 8655712707</a>
                </div>
              </div>
            </div>

            <div className="contact-card">
              <h3>Start a project</h3>
              <p>
                Share your goals, timeline, and the kind of website experience
                you want us to shape for your brand.
              </p>

              <form className="contact-form">
                <label className="contact-field">
                  <span>Email ID</span>
                  <input
                    type="email"
                    name="email"
                    placeholder="you@company.com"
                    autoComplete="email"
                  />
                </label>

                <label className="contact-field">
                  <span>Name</span>
                  <input
                    type="text"
                    name="name"
                    placeholder="Your full name"
                    autoComplete="name"
                  />
                </label>

                <label className="contact-field">
                  <span>Message</span>
                  <textarea
                    name="message"
                    placeholder="Tell us about your project goals"
                    rows={5}
                  />
                </label>

                <button className="contact-primary" type="submit">
                  Submit
                </button>
              </form>
            </div>
          </div>
        </section>

        <footer className="site-footer">
          <div className="showcase-shell footer-grid">
            <div className="footer-brand">
              <a className="footer-wordmark" href="#hero">
                Vision2Build
              </a>
              <p>
                You share the vision. We build it. Strategic design, modern web
                development, and conversion-minded digital experiences.
              </p>
            </div>

            <div className="footer-links">
              <span className="footer-title">Explore</span>
              {navItems.map((item) => (
                <a key={`footer-${item.label}`} href={item.href}>
                  {item.label}
                </a>
              ))}
            </div>

            <div className="footer-contact">
              <span className="footer-title">Get in touch</span>
              <a href="mailto:rahul@vision2build.in">rahul@vision2build.in</a>
              <a href="tel:+918655712707">+91 8655712707</a>
              <span>Mumbai, India</span>
            </div>
          </div>

          <div className="showcase-shell footer-bottom">
            <p>© 2026 Vision2Build. All rights reserved.</p>
          </div>
        </footer>

        <a className="scroll-top" href="#top" aria-label="Back to top">
          <ArrowUp size={22} />
        </a>
      </main>
    </>
  );
}
