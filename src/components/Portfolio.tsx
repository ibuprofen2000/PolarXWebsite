import { useState } from "react";
import { Modal } from "@/components/Modal";
import { ServersPanel } from "@/components/Servers";
import { ArrowOutIcon } from "@/components/icons";

type PanelKey = "fivem" | "websites" | null;

// TODO: add your real sites here (name + url). Tebex store is live below.
const WEBSITES: { name: string; url: string }[] = [
  { name: "Polar Scripts", url: "https://polarscripts.tebex.io/" },
];

export function Portfolio() {
  const [open, setOpen] = useState<PanelKey>(null);
  const close = () => setOpen(null);

  return (
    <section className="section">
      <div className="container">
        <div className="card card-section" id="portfolio">
          <span className="eyebrow">Portfolio</span>
          <h2 className="section-title section-title--center">
            What I <em className="serif-em">build.</em>
          </h2>
          <div className="pf-grid">
            <button className="pf-card pf-poster" onClick={() => setOpen("fivem")}>
              <span className="pf-eyebrow">Servers &amp; scripts</span>
              <span className="pf-poster-wrap">
                <span className="pf-poster-title">FiveM</span>
              </span>
              <span className="pf-cta">
                View servers <ArrowOutIcon />
              </span>
            </button>

            <button className="pf-card pf-poster" onClick={() => setOpen("websites")}>
              <span className="pf-eyebrow">Sites &amp; stores</span>
              <span className="pf-poster-wrap">
                <span className="pf-poster-title">Websites</span>
              </span>
              <span className="pf-cta">
                View sites <ArrowOutIcon />
              </span>
            </button>
          </div>
        </div>
      </div>

      <Modal open={open === "fivem"} onClose={close} eyebrow="Portfolio" title="FiveM Servers">
        <ServersPanel />
      </Modal>

      <Modal open={open === "websites"} onClose={close} eyebrow="Portfolio" title="Websites">
        <div className="web-grid">
          {WEBSITES.map((w) => (
            <a
              key={w.url}
              className="web-card"
              href={w.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="web-ico">{w.name[0]}</div>
              <div className="web-meta">
                <span className="web-name">{w.name}</span>
                <span className="web-url">{w.url.replace(/^https?:\/\//, "")}</span>
              </div>
              <ArrowOutIcon />
            </a>
          ))}
        </div>
      </Modal>
    </section>
  );
}
