import { useId } from 'react';
import { productArt, type ProductId } from '../generated/products';
import { assertThemeNotRenamed } from '../renamed';
import { cx } from '../utils/cx';

export type { ProductId };

/** SVGs do produto. Um nome antigo (ex.: "pethealth") dá erro com o nome novo. */
function artOf(product: ProductId): Record<string, string> {
  assertThemeNotRenamed(product);
  return productArt[product] as Record<string, string>;
}

/**
 * Ajusta o SVG do produto: tamanho, acessibilidade e ids únicos (vários na mesma página).
 * A largura vai no atributo width do <svg> (nada de style="": a CSP dos sites proíbe).
 */
function inline(svg: string, uid: string, width: number | string, label?: string): string {
  let out = svg.replace(/<title>[^<]*<\/title>/, '');
  const open = out.slice(0, out.indexOf('>'));
  const viewBox = open.match(/viewBox="([^"]+)"/)?.[1] ?? '0 0 1 1';
  const [, , vw, vh] = viewBox.split(/\s+/).map(Number);
  const w = typeof width === 'number' ? `${width}` : width;
  const h = typeof width === 'number' ? `${Math.round((width * vh) / vw)}` : 'auto';
  const a11y = label ? `role="img" aria-label="${label.replace(/"/g, '&quot;')}"` : 'aria-hidden="true"';
  out = out.replace(open, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" width="${w.replace(/"/g, '')}" height="${h}" ${a11y} focusable="false"`);
  for (const id of new Set([...out.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]))) {
    out = out.replaceAll(`id="${id}"`, `id="${uid}-${id}"`).replaceAll(`url(#${id})`, `url(#${uid}-${id})`);
  }
  return out;
}

/**
 * Classes do contêiner da arte, sem style="". Largura em px: inline-block que abraça o <svg>. Largura em CSS
 * ("100%", "20rem"): bloco (com w-full no "100%") e a largura vai no <svg>.
 */
function wrapperClass(width: number | string, className?: string): string {
  if (typeof width === 'number') return cx('inline-block leading-[0]', className);
  return cx('block leading-[0]', width === '100%' && 'w-full', className);
}

export interface ProductIconProps {
  product: ProductId;
  /**
   * light = fundo claro · dark = escuro · tinted = monocromático (iOS 26) ·
   * auto = o claro ou o escuro conforme o tema do contêiner (data-theme no <html> ou num elemento, ou o do sistema).
   * O padrão continua light; vira auto na 1.0.
   */
  variant?: 'light' | 'dark' | 'tinted' | 'auto';
  /** Lado em px. Padrão 64. */
  size?: number;
  /** Texto para leitores de tela. Sem ele o ícone é decorativo. */
  label?: string;
  className?: string;
}

/** Ícone do app de um produto (Pawta ou Koti). */
export function ProductIcon({ product, variant = 'light', size = 64, label, className }: ProductIconProps) {
  const uid = useId().replace(/:/g, '');
  const art = artOf(product);
  if (variant === 'auto') {
    return (
      <span className={wrapperClass(size, className)}>
        {(['light', 'dark'] as const).map((m) => {
          const svg = art[`${product}-icon-${m}`];
          return svg ? (
            <span key={m} data-art={m} className="block" dangerouslySetInnerHTML={{ __html: inline(svg, `${uid}${m}`, size, label) }} />
          ) : null;
        })}
      </span>
    );
  }
  const svg = art[`${product}-icon-${variant}`];
  if (!svg) return null;
  return <span className={wrapperClass(size, className)} dangerouslySetInnerHTML={{ __html: inline(svg, uid, size, label) }} />;
}

export interface ProductMascotProps {
  product: ProductId;
  /**
   * pair = dupla · pair-base = dupla, base · pair-dog / pair-cat = só o cão / só o gato da base (camadas que respiram,
   * no mesmo viewBox) · pair-error = dupla, erro · pair-fallen-ball = dupla sem coração e a bolinha caída à direita
   * (404 do site) · ball-indigo = bolinha.
   */
  art?: 'pair' | 'pair-base' | 'pair-dog' | 'pair-cat' | 'pair-error' | 'pair-fallen-ball' | 'ball-indigo';
  /** Sem `mode`, segue o tema da página (claro/escuro). */
  mode?: 'light' | 'dark';
  /** Largura (px ou CSS). Padrão 100%. */
  width?: number | string;
  /** Texto para leitores de tela. Sem ele a arte é decorativa. */
  label?: string;
  className?: string;
}

/** Mascotes de um produto, com o contorno na cor oposta ao fundo (claro/escuro). */
export function ProductMascot({ product, art = 'pair', mode, width = '100%', label, className }: ProductMascotProps) {
  const uid = useId().replace(/:/g, '');
  const arts = artOf(product);
  const modes = mode ? [mode] : (['light', 'dark'] as const);
  return (
    <span className={wrapperClass(width, className)}>
      {modes.map((m) => {
        const svg = arts[`${art}-${m}`];
        if (!svg) return null;
        return (
          <span
            key={m}
            data-art={mode ? undefined : m}
            className="block"
            dangerouslySetInnerHTML={{ __html: inline(svg, `${uid}${m}`, width, label) }}
          />
        );
      })}
    </span>
  );
}

export interface ProductLogoProps {
  product: ProductId;
  /** Sem `mode`, segue o tema da página: ameixa no claro, papel no escuro. */
  mode?: 'light' | 'dark';
  /** Largura (px ou CSS). Padrão 100%. */
  width?: number | string;
  /** Texto para leitores de tela. Sem ele o logotipo é decorativo. */
  label?: string;
  className?: string;
}

/** Logotipo do produto (Koti): versão para fundo claro ou escuro. */
export function ProductLogo({ product, mode, width = '100%', label, className }: ProductLogoProps) {
  const uid = useId().replace(/:/g, '');
  const arts = artOf(product);
  const versions = (mode ? [mode] : (['light', 'dark'] as const)).map((m) => ({ m, svg: arts[`${product}-logo-${m === 'light' ? 'plum' : 'paper'}`] }));
  return (
    <span className={wrapperClass(width, className)}>
      {versions.map(({ m, svg }) =>
        svg ? (
          <span
            key={m}
            data-art={mode ? undefined : m}
            className="block"
            dangerouslySetInnerHTML={{ __html: inline(svg, `${uid}${m}`, width, label) }}
          />
        ) : null,
      )}
    </span>
  );
}
