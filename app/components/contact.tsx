import { ContactForm } from "./contactform";
import { SocialLinks } from "./sociallinks";
import { ArrowDownRight, Sparkles } from "lucide-react";

export function Contact() {
  return (
    <section
      id="contact"
      data-hina-section="contact"
      className="contact contact-section scroll-mt-28 px-4 pt-24 pb-16 flex justify-center"
    >
      <div className="glass contact-card">
        <div className="contact-intro">
          <span className="contact-availability">
            <span className="contact-availability-dot" />
            Open to freelance &amp; full-time roles
          </span>
          <p className="eyebrow contact-eyebrow"><Sparkles size={14} /> A good place to start</p>
          <h1>Let&apos;s build something <span>useful.</span></h1>
          <p className="contact-lead">
            Have a product idea, a tricky feature, or a part of your stack that needs care?
            Tell me what you&apos;re working on. I&apos;ll get back to you and we can figure out the next step.
          </p>

          <div className="contact-social-block">
            <span className="contact-social-label">Find me around the web</span>
            <SocialLinks />
          </div>

          <a className="contact-scroll-link" href="#contact-form">
            Or send a project note <ArrowDownRight size={15} />
          </a>
        </div>

        <div className="contact-form-panel" id="contact-form">
          <div className="contact-form-heading">
            <span className="contact-form-kicker">Project inquiry</span>
            <h2>What are you thinking?</h2>
            <p>A few details are enough. The timeline is optional.</p>
          </div>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
