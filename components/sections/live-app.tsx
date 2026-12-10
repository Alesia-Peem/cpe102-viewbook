import type { LiveApp as LiveAppRef } from "@/types/content";

/** The team's own app, running live inside a browser window, with a way out to a full tab. */
export function LiveApp({ app }: { app: LiveAppRef }) {
  const host = app.url.replace(/^https?:\/\//, "").replace(/\/.*$/, "");
  return (
    <section className="wrap live" aria-labelledby="live-h">
      <div className="strip-head deck-head">
        <div>
          <p className="mono muted" style={{ margin: 0 }}>
            Live app
          </p>
          <h3 className="h3" id="live-h" style={{ marginTop: 8 }}>
            {app.title}
          </h3>
          {app.note && <p className="deck-note">{app.note}</p>}
        </div>
        <a className="btn btn-quiet" href={app.url} target="_blank" rel="noreferrer">
          Open in new tab
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="M6 3h7v7M13 3 4 12" />
          </svg>
        </a>
      </div>
      <div className="live-frame">
        <div className="live-bar" aria-hidden="true">
          <span className="live-dots">
            <i />
            <i />
            <i />
          </span>
          <span className="live-url mono">{host}</span>
        </div>
        <iframe
          src={app.url}
          title={`${app.title}: the live app`}
          loading="lazy"
          referrerPolicy="no-referrer"
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
        />
      </div>
    </section>
  );
}
