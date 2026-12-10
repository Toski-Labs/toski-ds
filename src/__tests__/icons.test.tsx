import { readFileSync, readdirSync } from 'node:fs';
import { render } from '@testing-library/react';
import { Icon, iconData, iconNames } from '../index';
import { iconEntries } from '../tokens';

describe('ícones', () => {
  it('todo SVG de icons/svg tem entrada no manifesto e vice-versa', () => {
    const files = readdirSync('icons/svg').map((f) => f.replace(/\.svg$/, '')).sort();
    expect(iconEntries.map((i) => i.id).sort()).toEqual(files);
  });

  it('nomes da web e do app são únicos', () => {
    const web = iconEntries.map((i) => i.web);
    const mobile = iconEntries.flatMap((i) => (i.mobile ? [i.mobile] : []));
    expect(new Set(web).size).toBe(web.length);
    expect(new Set(mobile).size).toBe(mobile.length);
  });

  it('mantém os nomes que o site já usa', () => {
    for (const n of ['arrow-down', 'arrow-up', 'arrow-right', 'bell', 'calendar', 'check', 'chevron-down', 'clock', 'copy', 'flask', 'heart', 'list', 'mail', 'paw', 'phone', 'plus', 'repeat', 'share']) {
      expect(iconNames).toContain(n);
    }
  });

  it('ícone preenchido usa fill e não traço', () => {
    const { container } = render(<Icon name="more" />);
    const svg = container.querySelector('svg')!;
    expect(svg.getAttribute('fill')).toBe('currentColor');
    expect(svg.querySelectorAll('circle')).toHaveLength(3);
    expect(iconData.more.mobile).toBe('mais-opcoes');
  });

  it('megafone (Privacidade dos anúncios) vem do canvas com o tamanho e o traço da linha de Ajustes', () => {
    expect(iconData.megaphone.mobile).toBe('megafone');
    expect(iconData.megaphone.size).toBe(16);
    expect(iconData.megaphone.stroke).toBe(2);
    expect(iconData.megaphone.shapes[0].d).toBe('M4 10v4a1 1 0 0 0 1 1h2l8 4V5L7 9H5a1 1 0 0 0-1 1z M18.5 9.5a3.5 3.5 0 0 1 0 5 M8 15l1 5');
  });

  it('ícones da 0.11.0: os do canvas da Nova XP que o app já tinha, com o nome do app', () => {
    for (const name of ['anotacao', 'calendario-semana', 'cartao', 'chama', 'compartilhar-boletim', 'girar', 'lista', 'lixeira', 'loja', 'sem-rede', 'seringa', 'sino']) {
      expect(iconEntries.find((i) => i.mobile === name)?.id).toBe(name);
    }
    expect(iconData.trash.shapes[0].d).toBe('M4 7h16 M10 11v6 M14 11v6 M6 7l1 13h10l1-13 M9 7V4h6v3');
    expect(iconData.trash.stroke).toBe(2);
  });

  it('banho, ração e peso têm o desenho das Escolhas do onboarding (banheira, sacola e balança)', () => {
    expect(iconData.bath.shapes[0].d).toBe('M4 12h16v3a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z M6 12V5a2 2 0 0 1 4 0 M7 20l-1 2 M17 20l1 2');
    expect(iconData.food.shapes[0].d).toBe('M4 10h16l-1.5 9a2 2 0 0 1-2 1.7h-9a2 2 0 0 1-2-1.7z M8 10V7a4 4 0 0 1 8 0v3');
    expect(iconData.weight.shapes[0].d).toBe('M5 20h14 M12 4v16 M6 8l-3 6a3 3 0 0 0 6 0z M18 8l-3 6a3 3 0 0 0 6 0z M6 8h12');
  });

  it('ícones da 0.12.0: família (venda dura), nuvem (lembrete de salvar) e play cheio (remédio pausado), com o tamanho e o traço do quadro', () => {
    expect(iconData.family.mobile).toBe('familia');
    expect(iconData.family.size).toBe(20);
    expect(iconData.family.stroke).toBe(2);
    expect(iconData.family.filled).toBe(false);
    expect(iconData.family.shapes[0].d).toBe('M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6 M17 11a2.5 2.5 0 1 0 0-5 M17 14c2.5 0 4.5 2 4.5 5');
    expect(iconData.cloud.mobile).toBe('nuvem');
    expect(iconData.cloud.size).toBe(20);
    expect(iconData.cloud.stroke).toBe(2);
    expect(iconData.cloud.filled).toBe(false);
    expect(iconData.cloud.shapes[0].d).toBe('M7 18a5 5 0 0 1-.5-10A6 6 0 0 1 18 9a4.5 4.5 0 0 1-.5 9z M12 11v5 M10 14l2 2 2-2');
    expect(iconData.play.mobile).toBe('play');
    expect(iconData.play.size).toBe(14);
    expect(iconData.play.filled).toBe(true);
    expect(iconData.play.shapes[0].d).toBe('M8 5v14l11-7z');
    const { container } = render(<Icon name="play" />);
    expect(container.querySelector('svg')!.getAttribute('fill')).toBe('currentColor');
    expect(container.querySelector('svg')!.getAttribute('stroke')).toBe('none');
  });

  it('"fill": true no manifesto bate com o SVG', () => {
    for (const entry of iconEntries) expect(iconData[entry.web as keyof typeof iconData].filled, entry.id).toBe(!!entry.fill);
    expect(iconEntries.filter((i) => i.fill).map((i) => i.id).sort()).toEqual(['mais-opcoes', 'play']);
  });

  it('ícone de traço usa currentColor', () => {
    const { container } = render(<Icon name="vaccine" stroke={2} />);
    const svg = container.querySelector('svg')!;
    expect(svg.getAttribute('stroke')).toBe('currentColor');
    expect(svg.getAttribute('stroke-width')).toBe('2');
  });
});

describe('movimento', () => {
  it('tokens.css traz a bolinha e as curvas', () => {
    const css = readFileSync('build/css/tokens.css', 'utf8');
    expect(css).toContain('--toski-motion-ball-duration: 1.8s;');
    expect(css).toContain('--toski-motion-ball-rise: 14px;');
    expect(css).toContain('--toski-ease-in-out: cubic-bezier(0.42, 0, 0.58, 1);');
    expect(css).toContain('--toski-motion-fast: 100ms;');
    expect(css).toContain('--toski-motion-base: 160ms;');
    expect(css).toContain('--toski-motion-enter: 250ms;');
  });
});
