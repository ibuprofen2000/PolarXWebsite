import { LiquidButton } from "@/components/ui/liquid-glass-button";
import { LOGO_URL, ShopIcon } from "@/components/icons";

const TEBEX_URL = "https://polarscripts.tebex.io/";

export function Topbar() {
  return (
    <header className="topbar" id="topbar">
      <div className="container topbar-inner">
        <a href="#top" className="topbar-logo">
          <img className="topbar-logo-mark" src={LOGO_URL} alt="PolarX logo" />
          <span className="topbar-logo-text">PolarX</span>
        </a>
        <nav className="topbar-nav">
          <a href="#portfolio">Work</a>
          <a href="#reviews">Reviews</a>
          <a href="#contact">Contact</a>
        </nav>
        <LiquidButton
          size="sm"
          onClick={() => window.open(TEBEX_URL, "_blank", "noopener,noreferrer")}
          aria-label="Open shop"
        >
          <ShopIcon />
          Shop
        </LiquidButton>
      </div>
    </header>
  );
}
