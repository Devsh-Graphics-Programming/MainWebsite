import presentationsData from "@/app/data/presentations.json";
import NablaShaderBackdrop from "../nabla/NablaShaderBackdrop";

type Talk = {
  title: string;
  youtube?: string;
  slides?: string;
  thumbnail?: string;
};

type PresentationEvent = {
  title: string;
  url: string | null;
  talks: Talk[];
};

const events = presentationsData as PresentationEvent[];

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M8.5 5.6v12.8a.8.8 0 0 0 1.22.68l10.2-6.4a.8.8 0 0 0 0-1.36l-10.2-6.4a.8.8 0 0 0-1.22.68Z" />
    </svg>
  );
}

function PdfIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z" />
      <path d="M14 3v5h5" />
      <path d="M8.5 13h7" />
      <path d="M8.5 16.5h5" />
    </svg>
  );
}

function TalkCard({ talk }: { talk: Talk }) {
  const thumbnail =
    talk.thumbnail ??
    (talk.youtube ? `https://i.ytimg.com/vi/${talk.youtube}/maxresdefault.jpg` : undefined);

  return (
    <article className="presentation-card">
      <div
        className="presentation-card-thumb"
        style={thumbnail ? { backgroundImage: `url(${thumbnail})` } : undefined}
        aria-hidden="true"
      />

      <div className="presentation-card-body">
        <h3 className="presentation-card-title">{talk.title}</h3>

        <div className="presentation-card-actions">
          {talk.slides && (
            <a
              href={talk.slides}
              target="_blank"
              rel="noopener noreferrer"
              className="presentation-card-button"
              aria-label={`Slides (PDF): ${talk.title}`}
            >
              <PdfIcon />
              Slides
            </a>
          )}
          {talk.youtube && (
            <a
              href={`https://www.youtube.com/watch?v=${talk.youtube}`}
              target="_blank"
              rel="noopener noreferrer"
              className="presentation-card-button"
              aria-label={`Watch video on YouTube: ${talk.title}`}
            >
              <PlayIcon />
              Watch Video
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

function TalkGrid({ talks }: { talks: Talk[] }) {
  return (
    <div className="presentation-video-grid">
      {talks.map((talk) => (
        <TalkCard key={talk.youtube ?? talk.slides ?? talk.title} talk={talk} />
      ))}
    </div>
  );
}

export default function PresentationsPage() {
  return (
    <main className="presentations-page">
      <section className="presentations-hero">
        <div aria-hidden="true" className="presentations-cloud-field">
          <div className="home-hero-cloud-base" />
          <NablaShaderBackdrop />
          <div className="home-hero-cloud-vignette" />
        </div>

        <div className="site-container relative z-10">
          <div className="presentations-hero-copy">
            <h1 className="section-heading">Our Presentations</h1>
            <p className="cloud-lead">
              Talks and presentations by DevSH at Vulkanised, SIGGRAPH, GDC, and
              Khronos workshops, sharing our research with the graphics community.
            </p>
          </div>
        </div>
      </section>

      <div className="site-container presentations-events">
        {events.map((event) => (
          <section key={event.title} className="presentation-event">
            <div className="presentation-event-heading">
              {event.url ? (
                <a
                  href={event.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="presentation-event-link"
                >
                  <h2 className="presentation-event-title">
                    {event.title}
                  </h2>
                </a>
              ) : (
                <h2 className="presentation-event-title">
                  {event.title}
                </h2>
              )}
              <p className="presentation-event-count">
                {event.talks.length} {event.talks.length === 1 ? "talk" : "talks"}
              </p>
            </div>

            <TalkGrid talks={event.talks} />
          </section>
        ))}
      </div>
    </main>
  );
}
