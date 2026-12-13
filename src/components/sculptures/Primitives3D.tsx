import type { CSSProperties, ReactNode } from 'react';

export type SculptureTone = 'blue' | 'lavender' | 'orange' | 'lime' | 'coral';

interface Sphere3DProps {
  readonly tone: SculptureTone;
  readonly size?: number;
  readonly className?: string;
  readonly style?: CSSProperties;
}

export function Sphere3D({ tone, size = 18, className = '', style }: Sphere3DProps) {
  const merged: CSSProperties = {
    '--s3d-size': `${size}px`,
    ...style,
  } as CSSProperties;
  return <span className={`s3d-sphere s3d-sphere--${tone} ${className}`} style={merged} aria-hidden="true" />;
}

interface BevelledBlock3DProps {
  readonly tone: SculptureTone;
  readonly className?: string;
  readonly style?: CSSProperties;
  readonly children?: ReactNode;
}

export function BevelledBlock3D({
  tone,
  className = '',
  style,
  children,
}: BevelledBlock3DProps) {
  return (
    <div className={`s3d-block s3d-block--${tone} ${className}`} style={style} aria-hidden="true">
      <span className="s3d-block__top" />
      <span className="s3d-block__front">{children}</span>
      <span className="s3d-block__side" />
    </div>
  );
}

interface Connector3DProps {
  readonly className?: string;
  readonly style?: CSSProperties;
}

export function Connector3D({ className = '', style }: Connector3DProps) {
  return <span className={`s3d-connector ${className}`} style={style} aria-hidden="true" />;
}

interface FloatingLabelProps {
  readonly identifier: string;
  readonly code?: ReactNode;
  readonly className?: string;
}

export function FloatingLabel({ identifier, code, className = '' }: FloatingLabelProps) {
  return (
    <div className={`s3d-label ${className}`}>
      <span className="s3d-label__id mono">{identifier}</span>
      {code ? <code className="s3d-label__code mono">{code}</code> : null}
    </div>
  );
}

interface DataSculptureProps {
  readonly ariaLabel: string;
  readonly className?: string;
  readonly children: ReactNode;
}

export function DataSculpture({ ariaLabel, className = '', children }: DataSculptureProps) {
  return (
    <figure className={`data-sculpture ${className}`} aria-label={ariaLabel}>
      {children}
    </figure>
  );
}
