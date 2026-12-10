import { render, screen } from '@testing-library/react';
import { AppIcon, Button, Card, CheckList, Icon, IconBox, Kicker, Mascot, Pill, ProductIcon, ProductLogo, ProductMascot, SectionHeading } from '../index';

describe('Button', () => {
  it('renderiza <button type="button"> por padrão', () => {
    render(<Button>Salvar</Button>);
    const btn = screen.getByRole('button', { name: 'Salvar' });
    expect(btn).toHaveAttribute('type', 'button');
    expect(btn.className).toContain('h-[54px]');
  });

  it('vira link quando recebe href', () => {
    render(
      <Button href="/app" variant="secondary" size="md">
        Ver app
      </Button>,
    );
    const link = screen.getByRole('link', { name: 'Ver app' });
    expect(link).toHaveAttribute('href', '/app');
    expect(link.className).toContain('h-12');
  });

  it('tem foco visível, área de toque mínima e respeita reduzir movimento', () => {
    render(<Button>Ok</Button>);
    const cls = screen.getByRole('button').className;
    expect(cls).toContain('focus-visible:outline-2');
    expect(cls).toContain('min-w-11'); // 44px
    expect(cls).toContain('motion-reduce:transition-none');
    expect(cls).toContain('active:scale-[0.97]');
    expect(cls).toContain('transition-[color,background-color,border-color,scale]');
  });

  it('ícone do botão é decorativo', () => {
    const { container } = render(<Button icon="arrow-right">Seguir</Button>);
    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
  });
});

describe('Icon', () => {
  it('é decorativo sem label e acessível com label', () => {
    const { container, rerender } = render(<Icon name="paw" />);
    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
    rerender(<Icon name="paw" label="Pata" />);
    expect(screen.getByRole('img', { name: 'Pata' })).toBeInTheDocument();
  });
});

describe('Pill, Card, Kicker, IconBox', () => {
  it('Pill status tem bolinha decorativa', () => {
    const { container } = render(<Pill variant="status">Em desenvolvimento</Pill>);
    expect(container.querySelector('[aria-hidden="true"]')).toBeInTheDocument();
  });

  it('Card aceita "as" e raio panel', () => {
    const { container } = render(
      <Card as="article" variant="hero" radius="panel">
        x
      </Card>,
    );
    const el = container.firstElementChild!;
    expect(el.tagName).toBe('ARTICLE');
    expect(el.className).toContain('rounded-panel');
  });

  it('Kicker usa accent-text (contraste de texto)', () => {
    render(<Kicker>Projetos</Kicker>);
    expect(screen.getByText('Projetos').className).toContain('text-accent-text');
  });

  it('IconBox md tem 48px', () => {
    const { container } = render(<IconBox name="bell" />);
    expect(container.firstElementChild!.className).toContain('size-12');
  });
});

describe('SectionHeading e CheckList', () => {
  it('usa o nível de título pedido', () => {
    render(<SectionHeading as="h1" kicker="Toski Labs" title="Olá" lead="Apoio" />);
    expect(screen.getByRole('heading', { level: 1, name: 'Olá' })).toBeInTheDocument();
  });

  it('lista os itens', () => {
    render(<CheckList items={['Um', 'Dois']} tone="success" />);
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
  });
});

describe('Mascot e AppIcon', () => {
  it('bolinha pulando usa a animação que para com reduzir movimento', () => {
    const { container } = render(<Mascot />);
    expect(container.querySelector('[data-ball="bounce"]')).toHaveClass('toski-ball');
  });

  it('sem animação quando ball="still"', () => {
    const { container } = render(<Mascot ball="still" />);
    expect(container.querySelector('.toski-ball')).toBeNull();
  });

  it('AppIcon com label é uma imagem acessível', () => {
    render(<AppIcon label="Toski Labs" />);
    expect(screen.getByRole('img', { name: 'Toski Labs' })).toBeInTheDocument();
  });
});

describe('ProductIcon e ProductMascot', () => {
  it('ícone decorativo sem label e acessível com label', () => {
    const { container, rerender } = render(<ProductIcon product="pawta" variant="dark" />);
    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
    rerender(<ProductIcon product="pawta" label="Pawta" />);
    expect(screen.getByRole('img', { name: 'Pawta' })).toBeInTheDocument();
  });

  it('mascote renderiza claro e escuro quando não recebe mode', () => {
    const { container } = render(<ProductMascot product="pawta" label="Cachorro e gato" />);
    expect(container.querySelectorAll('[data-art]')).toHaveLength(2);
    expect(container.querySelectorAll('[data-art="dark"] svg')).toHaveLength(1);
  });

  it('o nome antigo "pethealth" dá erro com o nome novo', () => {
    const silence = vi.spyOn(console, 'error').mockImplementation(() => {});
    const old = 'pethealth' as unknown as 'pawta';
    expect(() => render(<ProductIcon product={old} />)).toThrow('O tema "pethealth" agora se chama "pawta"');
    expect(() => render(<ProductMascot product={old} />)).toThrow('agora se chama "pawta"');
    expect(() => render(<ProductLogo product={old} />)).toThrow('agora se chama "pawta"');
    silence.mockRestore();
  });

  it('com mode renderiza só uma versão e ids não colidem', () => {
    const { container } = render(
      <>
        <ProductIcon product="pawta" />
        <ProductIcon product="pawta" />
        <ProductMascot product="pawta" art="pair-error" mode="dark" />
      </>,
    );
    expect(container.querySelectorAll('[data-art]')).toHaveLength(0);
    const ids = [...container.querySelectorAll('[id]')].map((e) => e.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe('Koti: ProductIcon e ProductLogo', () => {
  it('ícone do Koti nas três variantes', () => {
    for (const variant of ['light', 'dark', 'tinted'] as const) {
      const { container, unmount } = render(<ProductIcon product="koti" variant={variant} label={`Koti ${variant}`} />);
      expect(container.querySelector('svg')).toHaveAttribute('aria-label', `Koti ${variant}`);
      unmount();
    }
  });

  it('logotipo segue o tema (ameixa no claro, papel no escuro) ou fixa com mode', () => {
    const { container, rerender } = render(<ProductLogo product="koti" label="Koti" />);
    expect(container.querySelectorAll('[data-art]')).toHaveLength(2);
    rerender(<ProductLogo product="koti" mode="dark" />);
    expect(container.querySelectorAll('[data-art]')).toHaveLength(0);
    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
  });
});

describe('cartão de destaque (0.12.0)', () => {
  it('Card feature, Kicker e CheckList no tom feature e Pill plus-inverse usam os tokens do cartão', () => {
    const { container } = render(
      <Card variant="feature">
        <Kicker tone="feature">PDF</Kicker>
        <Pill variant="plus-inverse">PLUS</Pill>
        <CheckList tone="feature" items={['Vacinas']} />
      </Card>,
    );
    expect(container.firstElementChild!.className).toContain('bg-feature-card text-on-feature-card');
    expect(screen.getByText('PDF').className).toContain('text-on-feature-card-accent');
    expect(screen.getByText('PLUS').className).toContain('bg-on-feature-card');
    expect(screen.getByText('PLUS').className).toContain('text-feature-card');
    expect(screen.getByRole('listitem').className).toContain('text-on-feature-card');
    expect(container.querySelector('li svg')!.getAttribute('class')).toContain('text-on-feature-card-accent');
  });
});

describe('arte sem style="" (CSP) e seguindo o contêiner', () => {
  const noStyle = (html: string) => expect(html).not.toMatch(/\sstyle=/);

  it('Mascot, AppIcon e Icon não emitem style', () => {
    for (const ball of ['bounce', 'still', 'ground', 'none'] as const) {
      const { container, unmount } = render(<Mascot ball={ball} />);
      noStyle(container.innerHTML);
      expect(container.querySelector('svg')).toHaveClass('toski-mascot');
      unmount();
    }
    const { container } = render(
      <>
        <AppIcon />
        <Icon name="play" />
        <Icon name="family" />
      </>,
    );
    noStyle(container.innerHTML);
  });

  it('ProductIcon, ProductMascot e ProductLogo não emitem style, em todas as variantes', () => {
    const { container } = render(
      <>
        {(['light', 'dark', 'tinted', 'auto'] as const).map((v) => (
          <ProductIcon key={v} product="pawta" variant={v} />
        ))}
        <ProductIcon product="koti" variant="auto" size={48} />
        {(['pair', 'pair-base', 'pair-dog', 'pair-cat', 'pair-error', 'pair-fallen-ball', 'ball-indigo'] as const).map((art) => (
          <ProductMascot key={art} product="pawta" art={art} />
        ))}
        <ProductMascot product="pawta" width={200} mode="dark" />
        <ProductMascot product="pawta" width="60%" />
        <ProductLogo product="koti" />
        <ProductLogo product="koti" mode="light" width={120} />
      </>,
    );
    noStyle(container.innerHTML);
  });

  it('a largura vai no atributo width do <svg>', () => {
    const { container, rerender } = render(<ProductMascot product="pawta" width={200} mode="light" />);
    expect(container.querySelector('svg')).toHaveAttribute('width', '200');
    expect(container.firstElementChild).toHaveClass('inline-block');
    rerender(<ProductMascot product="pawta" mode="light" />);
    expect(container.querySelector('svg')).toHaveAttribute('width', '100%');
    expect(container.firstElementChild).toHaveClass('block', 'w-full');
  });

  it('ProductIcon variant="auto" traz o claro e o escuro, com data-art', () => {
    const { container } = render(<ProductIcon product="pawta" variant="auto" label="Pawta" />);
    expect(container.querySelectorAll('[data-art]')).toHaveLength(2);
    expect(container.querySelector('[data-art="light"] svg')).toHaveAttribute('width', '64');
    const ids = [...container.querySelectorAll('[id]')].map((e) => e.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('a dupla do 404 tem a bolinha lilás do quadro Site404 nos dois modos', () => {
    const { container } = render(<ProductMascot product="pawta" art="pair-fallen-ball" label="Cachorro e gato" />);
    expect(container.querySelectorAll('[data-art]')).toHaveLength(2);
    for (const m of ['light', 'dark']) {
      const svg = container.querySelector(`[data-art="${m}"] svg`)!;
      expect(svg.getAttribute('viewBox')).toBe('20 14 450 192');
      expect(svg.querySelector('circle[cx="446"]')).toHaveAttribute('fill', '#A9B4E8');
    }
  });
});
