interface DestinationLabelProps {
  readonly label: string;
}

export function DestinationLabel({ label }: DestinationLabelProps) {
  return (
    <div className="dock-label">
      <span className="dock-label__title">{label}</span>
    </div>
  );
}
