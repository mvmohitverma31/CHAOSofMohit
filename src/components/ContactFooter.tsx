import { CONTACT_DETAILS } from '../data/personal';
import { isTrustedExternalUrl } from '../data/projects';

export function ContactFooter() {
  return (
    <footer className="site-contact-footer" aria-label="Contact rail">
      <div className="site-contact-footer__inner">
        <a href={CONTACT_DETAILS.mailtoHref} className="footer-rail-item">
          <span className="footer-rail-label mono">EMAIL</span>
          <span className="footer-link">{CONTACT_DETAILS.email}</span>
        </a>

        <span className="footer-sep" aria-hidden="true">
          ·
        </span>

        {isTrustedExternalUrl(CONTACT_DETAILS.linkedinUrl) ? (
          <a
            href={CONTACT_DETAILS.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-rail-item"
          >
            <span className="footer-rail-label mono">LINKEDIN</span>
            <span className="footer-link">
              linkedin.com/in/mohitverma1805 <span aria-hidden="true">↗</span>
            </span>
          </a>
        ) : null}

        <span className="footer-sep" aria-hidden="true">
          ·
        </span>

        {isTrustedExternalUrl(CONTACT_DETAILS.githubUrl) ? (
          <a
            href={CONTACT_DETAILS.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-rail-item"
          >
            <span className="footer-rail-label mono">GITHUB</span>
            <span className="footer-link">
              github.com/mvmohitverma31 <span aria-hidden="true">↗</span>
            </span>
          </a>
        ) : null}
      </div>
    </footer>
  );
}
