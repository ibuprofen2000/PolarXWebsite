export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container site-footer-inner">
        <div className="footer-brand">
          <span className="footer-logo">PolarX</span>
          <span className="footer-tag">FiveM &amp; Discord developer · Atlanta</span>
        </div>
        <div className="footer-links">
          <a href="https://polarscripts.tebex.io/" target="_blank" rel="noopener noreferrer">Shop</a>
          <a href="https://github.com/ibuprofen2000" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="https://discord.gg/polarscripts" target="_blank" rel="noopener noreferrer">Discord</a>
          <a href="mailto:xoxosode53@gmail.com">Email</a>
        </div>
        <div className="footer-meta">
          <span>© <span id="footerYear">{year}</span> PolarX</span>
          <span className="footer-status">
            <span className="footer-dot" /> All systems operational
          </span>
        </div>
      </div>
    </footer>
  );
}
