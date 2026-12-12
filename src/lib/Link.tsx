import type { AnchorHTMLAttributes, MouseEvent, Ref } from 'react';
import { useRouter } from './routerContext';
import { isSafeInternalPath } from './routes';

interface LinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  readonly to: string;
  readonly replace?: boolean;
  readonly ref?: Ref<HTMLAnchorElement>;
}

export function Link({ to, replace, onClick, target, ref, ...rest }: LinkProps) {
  const { navigate } = useRouter();
  const safeTo = isSafeInternalPath(to) ? to : '/';

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      target === '_blank' ||
      event.metaKey ||
      event.altKey ||
      event.ctrlKey ||
      event.shiftKey
    ) {
      return;
    }
    event.preventDefault();
    navigate(safeTo, { replace });
  };

  return <a ref={ref} href={safeTo} target={target} onClick={handleClick} {...rest} />;
}
