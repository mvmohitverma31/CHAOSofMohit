import { DestinationShell } from './DestinationShell';

interface ProjectCaseStudyPageProps {
  readonly slug: string;
}

export function ProjectCaseStudyPage({ slug }: ProjectCaseStudyPageProps) {
  return (
    <DestinationShell
      eyebrow="02 / CASE STUDY"
      title={`Project: ${slug}`}
      backTo="/projects"
      backLabel="Projects"
    >
      <p className="shell-lead">
        Dedicated case-study route shell for <code>{slug}</code>.
      </p>
      <p className="shell-note mono">
        Slug validation and verified project case studies arrive in Batch 2.
      </p>
    </DestinationShell>
  );
}
