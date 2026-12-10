import type { HTMLAttributes } from 'react';
import { cx } from '../utils/cx';

export interface KickerProps extends HTMLAttributes<HTMLElement> {
  /** accent = destaque · muted = apoio · feature = sobre o Card variant="feature" */
  tone?: 'accent' | 'muted' | 'feature';
  as?: 'p' | 'span' | 'div';
}

/** Rótulo de seção: 13px, 600, caixa alta, espaçado. */
export function Kicker({ tone = 'accent', as: Tag = 'p', className, ...rest }: KickerProps) {
  return (
    <Tag
      className={cx(
        'text-[13px] font-semibold uppercase tracking-[0.06em]',
        tone === 'accent' ? 'text-accent-text' : tone === 'feature' ? 'text-on-feature-card-accent' : 'text-muted',
        className,
      )}
      {...rest}
    />
  );
}
