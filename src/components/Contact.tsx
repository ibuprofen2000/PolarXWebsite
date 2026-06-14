import { useState, type FormEvent } from "react";
import { LiquidButton } from "@/components/ui/liquid-glass-button";

export function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sent) return;
    setSent(true);
    const form = e.currentTarget;
    setTimeout(() => {
      setSent(false);
      form.reset();
    }, 3000);
  };

  return (
    <section className="section">
      <div className="container">
        <div className="card card-section" id="contact">
          <span className="eyebrow">Get in touch</span>
          <h2 className="section-title section-title--center">
            Got a project? <em className="serif-em">Let's talk.</em>
          </h2>
          <div className="contact-inner">
            <div className="contact-info">
              <p>
                Have an idea? Let's build something — whether it's a FiveM script, a Discord
                bot, or a full custom server system.
              </p>
              <a
                href="https://discord.gg/polarscripts"
                className="contact-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                Discord — @polaratl
              </a>
              <a href="mailto:xoxosode53@gmail.com" className="contact-link">
                xoxosode53@gmail.com
              </a>
            </div>
            <form className="contact-form" id="ctForm" noValidate onSubmit={handleSubmit}>
              <input type="email" placeholder="Email" required autoComplete="off" />
              <input type="text" placeholder="Subject" required autoComplete="off" />
              <textarea placeholder="Message" rows={5} required />
              <LiquidButton type="submit" size="xl" disabled={sent} className="w-full">
                {sent ? "Sent ✓" : "Send Message"}
              </LiquidButton>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
