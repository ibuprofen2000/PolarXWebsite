import { useEffect, useState } from "react";
import { useMagnetic } from "@/hooks/useInteractive";
import {
  DiscordIcon,
  EmailIcon,
  GitHubIcon,
  LOGO_URL,
  ShopIcon,
} from "@/components/icons";

function atlClock() {
  const now = new Date();
  const atl = new Date(now.toLocaleString("en-US", { timeZone: "America/New_York" }));
  const h = atl.getHours();
  const m = String(atl.getMinutes()).padStart(2, "0");
  const ampm = h >= 12 ? "pm" : "am";
  return ((h + 11) % 12 + 1) + ":" + m + " " + ampm;
}

function Clock() {
  const [time, setTime] = useState(atlClock());
  useEffect(() => {
    const id = setInterval(() => setTime(atlClock()), 30000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="time-label">
      <strong>Atlanta,</strong> <span id="globeLabel">{time}</span>
    </span>
  );
}

export function Hero() {
  const gh = useMagnetic<HTMLAnchorElement>(0.35);
  const dc = useMagnetic<HTMLAnchorElement>(0.35);
  const em = useMagnetic<HTMLAnchorElement>(0.35);
  const sh = useMagnetic<HTMLAnchorElement>(0.35);

  return (
    <section className="section section--hero">
      <div className="container">
        <div className="card card-intro">
          <div className="intro-left">
            <h1 className="intro-name">
              Hey, <em className="serif-em">I'm</em> PolarX!
              <svg className="polar-bear" viewBox="0 0 64 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                <ellipse cx="32" cy="28" rx="16" ry="11" fill="#e8e8e8" />
                <circle cx="48" cy="20" r="8" fill="#f0f0f0" />
                <circle cx="44" cy="13" r="3" fill="#e0e0e0" />
                <circle cx="52" cy="13" r="3" fill="#e0e0e0" />
                <circle cx="44" cy="13" r="1.5" fill="#c0c0c0" />
                <circle cx="52" cy="13" r="1.5" fill="#c0c0c0" />
                <circle cx="50" cy="19" r="1.2" fill="#222" />
                <circle cx="55" cy="21" r="1.5" fill="#333" />
                <ellipse cx="53" cy="22" rx="3" ry="2" fill="#ddd" />
                <circle cx="16" cy="24" r="2.5" fill="#e0e0e0" />
                <g>
                  <rect x="23" y="35" width="4" height="10" rx="2" fill="#dcdcdc">
                    <animateTransform attributeName="transform" type="rotate" values="15,25,35;-15,25,35;15,25,35" dur="0.6s" repeatCount="indefinite" />
                  </rect>
                  <rect x="30" y="35" width="4" height="10" rx="2" fill="#d0d0d0">
                    <animateTransform attributeName="transform" type="rotate" values="-15,32,35;15,32,35;-15,32,35" dur="0.6s" repeatCount="indefinite" />
                  </rect>
                  <rect x="37" y="35" width="4" height="10" rx="2" fill="#dcdcdc">
                    <animateTransform attributeName="transform" type="rotate" values="15,39,35;-15,39,35;15,39,35" dur="0.6s" repeatCount="indefinite" />
                  </rect>
                  <rect x="44" y="35" width="4" height="10" rx="2" fill="#d0d0d0">
                    <animateTransform attributeName="transform" type="rotate" values="-15,46,35;15,46,35;-15,46,35" dur="0.6s" repeatCount="indefinite" />
                  </rect>
                </g>
              </svg>
            </h1>
            <p className="intro-role">Full-Stack Developer &bull; Discord Bot Developer</p>
            <p className="intro-bio">
              I'm a <strong>Young Developer</strong> Who Enjoys Building Custom FiveM Scripts,
              Discord bots, and learning new Coding Languages.
            </p>
            <div className="intro-socials">
              <a ref={gh} href="https://github.com/ibuprofen2000" target="_blank" rel="noopener noreferrer" className="social-circle" aria-label="GitHub">
                <GitHubIcon />
              </a>
              <a ref={dc} href="https://discord.gg/polarscripts" target="_blank" rel="noopener noreferrer" className="social-circle" aria-label="Discord">
                <DiscordIcon />
              </a>
              <a ref={em} href="mailto:xoxosode53@gmail.com" className="social-circle" aria-label="Email">
                <EmailIcon />
              </a>
              <a ref={sh} href="https://polarscripts.tebex.io/" target="_blank" rel="noopener noreferrer" className="social-circle social-circle--shop" aria-label="Shop">
                <ShopIcon size={17} />
              </a>
            </div>
          </div>
          <div className="intro-right">
            <div className="logo-time-wrap">
              <div className="spinning-logo">
                <img className="spinning-logo-img" src={LOGO_URL} alt="PolarX logo" />
              </div>
              <Clock />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
