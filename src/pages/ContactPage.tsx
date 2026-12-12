import { CONTACT_DETAILS } from '../data/personal';
import { isTrustedExternalUrl } from '../data/projects';
import { DestinationShell } from './DestinationShell';

export function ContactPage() {
  return (
    <DestinationShell eyebrow="05 / CONTACT" title="Get in Touch">
      <div className="contact-exp">
        <p className="shell-lead">
          Open to thoughtful conversations around applied AI/ML, data analytics, and software
          engineering opportunities.
        </p>

        <div className="contact-cards">
          <a href={CONTACT_DETAILS.mailtoHref} className="contact-card contact-card--primary">
            <span className="mono">EMAIL ME</span>
            <strong>{CONTACT_DETAILS.email}</strong>
            <span className="contact-card__hint">Opens your default email application ↗</span>
          </a>

          {isTrustedExternalUrl(CONTACT_DETAILS.linkedinUrl) ? (
            <a
              href={CONTACT_DETAILS.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-card"
            >
              <span className="mono">LINKEDIN</span>
              <strong>in/mohitverma1805</strong>
              <span className="contact-card__hint">Opens profile in new tab ↗</span>
            </a>
          ) : null}

          {isTrustedExternalUrl(CONTACT_DETAILS.githubUrl) ? (
            <a
              href={CONTACT_DETAILS.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-card"
            >
              <span className="mono">GITHUB</span>
              <strong>@mvmohitverma31</strong>
              <span className="contact-card__hint">Opens repositories in new tab ↗</span>
            </a>
          ) : null}
        </div>

        <p className="shell-note mono">
          DIRECT MAILTO LINK — NO BACKEND FORM OR TRACKING SERVICES ARE USED.
        </p>
      </div>
    </DestinationShell>
  );
}
