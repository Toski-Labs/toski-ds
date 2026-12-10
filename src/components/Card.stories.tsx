import type { Meta, StoryObj } from '@storybook/react-vite';
import { LightAndDark } from '../../docs/ThemeFrame';
import { Card } from './Card';
import { CheckList } from './CheckList';
import { Kicker } from './Kicker';
import { Pill } from './Pill';

const meta = {
  title: 'Componentes/Card',
  component: Card,
  args: { variant: 'surface', radius: 'card', className: 'p-6 max-w-sm' },
  argTypes: {
    variant: { control: 'inline-radio', options: ['surface', 'plain', 'hero', 'dashed', 'feature'] },
    radius: { control: 'inline-radio', options: ['card', 'panel'] },
    as: { control: 'select', options: ['div', 'article', 'section', 'li', 'aside'] },
  },
  render: (args) => (
    <Card {...args}>
      <p className="font-semibold text-ink">Pawta</p>
      <p className="mt-1 text-muted">Vacinas, remédios e lembretes do seu pet.</p>
    </Card>
  ),
  parameters: { docs: { description: { component: 'Contêiner: surface, plain, hero, dashed e feature (cartão de destaque na cor do produto). Raio card (18) ou panel (28). data-product num elemento aplica o tema de produto só nele; data-theme num elemento força claro ou escuro só nele.' } } },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Surface: Story = {};
export const Plain: Story = { args: { variant: 'plain' }, decorators: [(S) => <div className="rounded-panel bg-tint p-6"><S /></div>] };
export const Hero: Story = { args: { variant: 'hero', radius: 'panel' } };
export const Dashed: Story = { args: { variant: 'dashed' } };

export const LightAndDarkStory: Story = {
  name: 'Claro e escuro',
  render: () => (
    <LightAndDark>
      <div className="grid grid-cols-2 gap-3">
        {(['surface', 'plain', 'hero', 'dashed'] as const).map((v) => (
          <Card key={v} variant={v} radius={v === 'hero' ? 'panel' : 'card'} className="p-4">
            <p className="font-semibold">{v}</p>
            <p className="text-sm text-muted">{v === 'hero' ? 'raio panel 28' : 'raio card 18'}</p>
          </Card>
        ))}
      </div>
    </LightAndDark>
  ),
};

/** O bloco do PDF do site do Pawta: Card feature com Kicker, Pill plus-inverse e CheckList no tom feature. Troque o produto na barra. */
export const Feature: Story = {
  render: () => (
    <Card variant="feature" radius="panel" className="flex max-w-md flex-col gap-4 p-8">
      <div className="flex flex-wrap items-center gap-2.5">
        <Kicker tone="feature">Para o veterinário</Kicker>
        <Pill variant="plus-inverse">PLUS</Pill>
      </div>
      <p className="text-2xl font-semibold text-on-feature-card-accent">O histórico do seu pet num PDF</p>
      <p className="text-on-feature-card-muted">Vacinas, remédios e consultas numa folha só.</p>
      <CheckList tone="feature" items={['Vacinas com data e lote', 'Remédios em uso', 'Peso ao longo do tempo']} />
    </Card>
  ),
};

/** Um card do Koti dentro de uma página do Pawta: data-product no elemento troca o destaque só dentro dele. */
export const ProdutoNoCard: Story = {
  name: 'Tema de produto num card',
  render: () => (
    <div data-product="pawta" className="flex flex-wrap gap-4 rounded-panel bg-background p-6">
      {(['pawta', 'koti'] as const).map((p) => (
        <Card key={p} data-product={p === 'koti' ? 'koti' : undefined} variant="surface" className="flex w-56 flex-col gap-3 p-5">
          <Kicker>{p === 'koti' ? 'Card do Koti' : 'Página do Pawta'}</Kicker>
          <Pill variant="status">Em desenvolvimento</Pill>
          <Card variant="feature" className="p-4">
            <p className="font-semibold">feature-card</p>
          </Card>
        </Card>
      ))}
    </div>
  ),
};

/** A folha do PDF sempre clara numa página escura: data-theme="light" num elemento. */
export const ClaroDentroDoEscuro: Story = {
  name: 'Claro dentro do escuro',
  render: () => (
    <div data-theme="dark" className="rounded-panel bg-background p-6 text-ink">
      <p className="mb-4 text-muted">Página escura</p>
      <div data-theme="light" className="rounded-card border border-line bg-surface p-5 text-ink">
        <p className="font-semibold">Folha do PDF</p>
        <p className="text-sm text-muted">Sempre clara: data-theme=&quot;light&quot;.</p>
      </div>
    </div>
  ),
};
