import { DestinationShell } from './DestinationShell';

export function AboutPage() {
  return (
    <DestinationShell eyebrow="01 / ABOUT" title="About Mohit Verma">
      <p className="shell-lead">
        B.Tech in Information Technology at Manipal University Jaipur (expected 2027) — focused on
        applied AI/ML, Python, data analytics, and software engineering.
      </p>
      <p className="shell-note mono">
        Destination shell ready — interactive About experience arrives in Batch 3.
      </p>
    </DestinationShell>
  );
}
