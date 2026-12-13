import { CONTACT_DETAILS } from '../data/personal';
import { isTrustedExternalUrl } from '../data/projects';
import { DestinationShell } from './DestinationShell';

export function ContactPage() {
  return (
    <DestinationShell eyebrow="CONTACT" title="Have a good problem? Let's talk." hideTitle>
      <div className="contact-closing">
        <header className="contact-closing__head">
          <h1 className="contact-closing__title">
            Have a good problem? <em>Let&apos;s talk.</em>
          </h1>
          <p className="contact-closing__lead">
            Open to conversations around applied AI/ML, data analytics and software engineering.
          </p>
        </header>

        <div className="contact-rows">
          <a href={CONTACT_DETAILS.mailtoHref} className="contact-row contact-row--primary">
            <span className="contact-row__num mono">01</span>
            <span className="contact-row__label mono">EMAIL</span>
            <strong className="contact-row__val">{CONTACT_DETAILS.email}</strong>
            <span className="contact-row__meta mono">Mailto ↗</span>
          </a>

          {isTrustedExternalUrl(CONTACT_DETAILS.linkedinUrl) ? (
            <a
              href={CONTACT_DETAILS.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-row"
            >
              <span className="contact-row__num mono">02</span>
              <span className="contact-row__label mono">LINKEDIN</span>
              <strong className="contact-row__val">linkedin.com/in/mohitverma1805</strong>
              <span className="contact-row__meta mono">New tab ↗</span>
            </a>
          ) : null}

          {isTrustedExternalUrl(CONTACT_DETAILS.githubUrl) ? (
            <a
              href={CONTACT_DETAILS.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-row"
            >
              <span className="contact-row__num mono">03</span>
              <span className="contact-row__label mono">GITHUB</span>
              <strong className="contact-row__val">github.com/mvmohitverma31</strong>
              <span className="contact-row__meta mono">New tab ↗</span>
            </a>
          ) : null}
        </div>

        <figure className="contact-fullbleed-art" aria-hidden="true">
          <svg viewBox="0 0 1440 130" className="contact-fullbleed-svg" preserveAspectRatio="none">
            <path
              d="M 0 84 C 280 24, 520 118, 740 68 C 980 18, 1200 108, 1440 52"
              fill="none"
              className="contact-signal-path"
            />
            <circle r="5.5" className="contact-travel-dot contact-travel-dot--slow" />
          </svg>
        </figure>
      </div>
    </DestinationShell>
  );
}
