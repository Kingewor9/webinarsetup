import { useState } from "react";
import { config } from "./config";

/** Turns a YouTube/Vimeo link into an embeddable URL. Returns null if not recognised. */
function toEmbedUrl(url: string): string | null {
  try {
    const u = new URL(url);
    const host = u.hostname.replace("www.", "");

    if (host === "youtu.be") {
      const id = u.pathname.split("/").filter(Boolean)[0];
      if (id) return `https://www.youtube-nocookie.com/embed/${id}?rel=0`;
    }
    if (host === "youtube.com" || host === "m.youtube.com" || host === "youtube-nocookie.com") {
      if (u.pathname.startsWith("/embed/")) return `https://www.youtube-nocookie.com${u.pathname}?rel=0`;
      if (u.pathname.startsWith("/shorts/") || u.pathname.startsWith("/live/")) {
        const id = u.pathname.split("/").filter(Boolean)[1];
        if (id) return `https://www.youtube-nocookie.com/embed/${id}?rel=0`;
      }
      const id = u.searchParams.get("v");
      if (id) return `https://www.youtube-nocookie.com/embed/${id}?rel=0`;
    }
    if (host === "vimeo.com") {
      const id = u.pathname.split("/").filter(Boolean)[0];
      if (id) return `https://player.vimeo.com/video/${id}`;
    }
    if (host === "player.vimeo.com") return url;
  } catch {
    /* fall through */
  }
  return null;
}

function DownArrows() {
  return (
    <div className="down-arrows" aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <svg key={i} viewBox="0 0 24 14">
          <path d="M4 3l8 8 8-8" />
        </svg>
      ))}
    </div>
  );
}

function BuyButton({ label }: { label: string }) {
  return (
    <div className="cta-wrap">
      <a
        className="cta"
        href={config.checkoutUrl}
        {...(config.openCheckoutInNewTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        <span>{label}</span>
      </a>
      {config.ctaNote && <p className="cta-note">{config.ctaNote}</p>}
    </div>
  );
}

function AboutPhoto({ src, alt }: { src: string; alt: string }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div className="about-photo-placeholder">
        Add your photo in <code>/public</code> and set <code>aboutPhoto.src</code> in <code>config.ts</code>
      </div>
    );
  }

  return <img className="about-photo" src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} />;
}

function TestimonialVideo({ src, title }: { src: string; title: string }) {
  const trimmed = src.trim();
  if (!trimmed) {
    return (
      <div className="testimonial-video-placeholder">
        {title} — paste a YouTube/Vimeo link or local video path in <code>config.ts</code>
      </div>
    );
  }

  const embed = toEmbedUrl(trimmed);
  return (
    <div className="testimonial-video-frame">
      {embed ? (
        <iframe
          src={embed}
          title={title}
          allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
          allowFullScreen
          loading="lazy"
        />
      ) : (
        <video src={trimmed} controls playsInline preload="metadata" aria-label={title} />
      )}
    </div>
  );
}

export default function App() {
  const embed = toEmbedUrl(config.videoUrl);
  const hasProof = config.proofImages.length > 0;
  const hasTestimonialPhotos = config.testimonialPhotos.length > 0;
  const testimonialVideos =
    config.testimonialVideos.length > 0
      ? config.testimonialVideos
      : [
          { src: "", title: "Video testimonial 1" },
          { src: "", title: "Video testimonial 2" },
        ];

  return (
    <main className="page">
      <header className="hero">
        <h1>{config.headline}</h1>
      </header>

      <section className="video-frame">
        {embed ? (
          <iframe
            src={embed}
            title="Video presentation"
            allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
            allowFullScreen
            loading="lazy"
          />
        ) : (
          <div className="video-error">Video link not recognised. Use a YouTube or Vimeo URL in config.ts.</div>
        )}
      </section>

      <DownArrows />

      <BuyButton label={config.ctaTop} />

      <section className="proof">
        <h2>{config.proofTitle}</h2>
        <div className="proof-grid">
          {hasProof
            ? config.proofImages.map((img, i) => (
                <img key={i} src={img.src} alt={img.alt} loading="lazy" />
              ))
            : [1, 2, 3, 4].map((n) => (
                <div className="proof-placeholder" key={n}>
                  Add a result or testimonial image
                </div>
              ))}
        </div>
      </section>

      <section className="offer">
        <h2>{config.offerTitle}</h2>
        <ul>
          {config.offerItems.map((item) => (
            <li key={item}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      <BuyButton label={config.ctaBottom} />

      <section className="about">
        <h2>{config.aboutTitle}</h2>
        <div className="about-card">
          <div className="about-media">
            <AboutPhoto src={config.aboutPhoto.src} alt={config.aboutPhoto.alt} />
          </div>
          <div className="about-copy">
            <p className="about-badge">{config.aboutRole}</p>
            <h3>{config.aboutName}</h3>
            {config.aboutParagraphs.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="testimonials">
        <h2>{config.testimonialsTitle}</h2>
        <div className="testimonials-photos">
          {hasTestimonialPhotos
            ? config.testimonialPhotos.map((img, i) => (
                <img
                  key={i}
                  src={img.src}
                  alt={img.alt ?? `Testimonial ${i + 1}`}
                  loading="lazy"
                />
              ))
            : [1, 2, 3, 4, 5].map((n) => (
                <div className="proof-placeholder" key={n}>
                  Testimonial photo {n}
                </div>
              ))}
        </div>
        <div className="testimonials-videos">
          {testimonialVideos.map((video, i) => (
            <TestimonialVideo key={i} src={video.src} title={video.title} />
          ))}
        </div>
      </section>

      <BuyButton label={config.ctaFinal} />

      <footer className="foot">© {new Date().getFullYear()} All rights reserved.</footer>
    </main>
  );
}
