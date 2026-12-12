interface DestinationLabelProps {
  readonly label: string;
  readonly subtitle: string;
  readonly isPreview: boolean;
}

export function DestinationLabel({ label, subtitle, isPreview }: DestinationLabelProps) {
  return (
    <div className="dock-label-wrap" aria-live="polite" aria-atomic="true">
      <div className={`dock-label${isPreview ? ' dock-label--preview' : ''}`}>
        <span className="dock-label__title">{label}</span>
        <span className="dock-label__sep" aria-hidden="true">
          ·
        </span>
        <span className="dock-label__sub">{subtitle}</span>
      </div>
    </div>
  );
}
