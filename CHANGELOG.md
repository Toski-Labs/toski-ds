# Changelog

Todas as mudanças relevantes do Toski DS. O projeto segue o [Versionamento Semântico](https://semver.org/lang/pt-BR/).
Escreva as mudanças em "Próxima versão" enquanto trabalha; `npm run release` transforma essa seção na versão nova.

## Próxima versão

Sugestão de número ao lançar: **0.12.0** (minor, pré-1.0). As levas A e B são aditivas; a leva C muda o HTML dos
componentes de arte, sem mudar a API nem o visual (ver "Mudado"). Pendências dos sites e o resto do app levantados em
10 dez 2026, com as decisões D1 a D12 da Stefany do mesmo dia (todas as recomendações).

### Novo

- **Cartão de destaque na web** (leva A1): `feature-card`, `on-feature-card`, `on-feature-card-accent` e
  `on-feature-card-muted`, só na web (`web.color`), com tema. Base `#A9541F` / `#7E3C14` (o `featureCard` do app até a
  0.7.0), Pawta `#3E4C8A` / `#2C376A`, Koti `#7A3F6E` / `#5E2F55`; texto `#FFF8EE` nos três. O título e os checks
  (`-accent`) são `#C9D0F2` e o texto corrido (`-muted`) é o creme a 80 % só no Pawta (canvas `site-pethealth`,
  SiteApp); na base e no Koti os dois caem no `on-feature-card` até um quadro pedir outra cor (D4). Pares novos no
  contraste: texto, título, texto corrido (composto sobre o cartão) e o PLUS invertido, de 5,01:1 (base, claro) a 10,7:1.
- **`phone-bezel`** (A2): `#1B1511` nos dois modos, a moldura do celular e do notebook ilustrados, ao lado do
  `phone-ring`.
- **`footer-accent`** (A3), com tema: base `#DB9A5B` (o caramelo do "labs"), Pawta `#A9B4E8`, Koti `#D9A6CC`, iguais
  nos dois modos (o rodapé é escuro nos dois). Contraste sobre `footer`: 7,08 a 8,93:1.
- **Avatares na web** (A4): `--toski-pet-avatar-1` a `-6` (de `mobile.pet.avatars`, classes `bg-pet-avatar-1` a `-6`)
  e, no tema Koti, `--toski-member-<id>` (o `avatar` de `themes.koti.members`, classes `bg-member-ameixa-claro` etc.).
  O `mark` dos membros não vai à web (D8: o escuro ainda é proposta). O `web.json` ganha `pet.avatars`.
- **Cores só de um produto** (D6): bloco novo `themes.<id>.web.color`, que sai só em `themes/<id>.css` (com o
  `@theme inline` das classes) e em `web.<id>.json`; o build recusa um nome que já existe na base. Pares em
  `contrast.themeOnly`.
- **Selos Lista, Tarefa e Conta do Koti** (A5, K4): `tag-list`, `tag-chore`, `tag-bill` e os `-bg`, no tema Koti. Claro
  `#7A3F6E`/`#F0E1EC` (6,04:1), `#3F6E3B`/`#E3EBDD` (4,91:1), `#94481A`/`#FBEFDF` (5,78:1); escuro `#231B17` sobre
  `#D9A6CC` nos três (8,28:1), os do `koti-web` (D7). O `KotiScreen.astro` do site da Toski usa uma cor por tipo no
  escuro (Lista `#D9A6CC`/`#3A2436`, Tarefa `#9CC48F`/`#2C3A27`, Conta `#DB9A5B`/`#3A2D23`): fica anotado para quando o
  app do Koti tiver quadro.
- **Ícones `familia` e `play`** (A6; web `family` e `play`): a família das causas de "A compra não foi concluída"
  (quadros da venda, como `NxParte19` e `NxParte39Venda`: 20 px, traço 2; não é o `pessoas`) e o play cheio do "Retomar tratamento" (`NxParte22`,
  14 px). O `play` é cheio: o `icons.json` ganha `"fill": true` (também no `mais-opcoes`, que já era cheio), e o build
  falha se o manifesto e o SVG discordarem. O `Icon` já desenha os cheios com `fill = currentColor`. O README passa a
  contar 85 ícones (83 de traço e 2 cheios).
- **Tema de produto e claro/escuro num elemento** (B1; D1, D2, D5): `data-product="pawta|koti"` vale em qualquer
  elemento (um card), seguindo o claro/escuro da página, e `data-theme="light|dark"` num elemento força o modo só ali,
  redeclarando as cores e o `color-scheme`, com o tema de produto de fora. Funciona com um nível de aninhamento. O
  `tint` do tema por elemento é o do DS (D2): o card da Toski que usa o `hero` como fundo mantém a linha local
  `[data-product] { --toski-tint: var(--toski-hero) }`. A folha do PDF sempre clara usa `data-theme="light"` (D5).
  Stories: "Tema de produto num card" e "Claro dentro do escuro" (Card).
- **Variantes do cartão de destaque** (B2): `Card variant="feature"`, `Kicker tone="feature"`, `CheckList
  tone="feature"` e `Pill variant="plus-inverse"` (fundo creme, letra na cor do cartão, as medidas do `plus`), com as
  classes do bloco do PDF do site do Pawta. Stories em `Componentes`, nos três produtos pelo seletor da barra.
- **Medidas de componentes do app** (B3, em `mobile.component`; saem em `mobile.json` e `ToskiComponent`, o
  `sync:app` não leva): `devBadge` (`regular` 26, `compact` 14 com 9/700 e padding 7, `nova` 20), `linkMenu`,
  `addRowButton`, `staticValue`, `formRow.accessibilityStack` (a regra de empilhar em AX), `choiceRow`, `phoneField`,
  `countrySheet`, `countryRow`, `button.dangerBusy` (60 % e o anel de 18), `pausedCard`, `row.devMode`,
  `feedbackButton` e `providerButton` (só as medidas; cores e logotipos seguem a Apple e o Google e ficam no app).
  Valores dos arquivos do app que reproduzem os quadros da Nova XP. Onde o pedido estava velho, vale o app de hoje: o
  `phoneField` é o de vidro da Nova XP (50, padding 10/12, cápsula de 24) e não o de 50 com padding 16 e borda 1,5; o
  `pausedCard` não tem cartão tracejado e o play do quadro é de 14 (o app desenha 16); a linha do Modo dev tem 48; o
  Feedback tem raio `surface` (22), e não 16.
- **Arte do 404 do Pawta** (B4, D12): `products/pawta/mascots/pair-fallen-ball-light.svg` e `-dark.svg` (web
  `pair-fallen-ball-*`, app `dupla-bolinha-caida-*`) e `ProductMascot art="pair-fallen-ball"`. A dupla é a `pair-base`
  (a composição do `art.ts` do site, viewBox `20 14 450 192`); a bolinha é a do quadro `Site404`: lilás `#A9B4E8` nos
  dois modos (o site desenhava a Índigo no claro), raio 13 em (446, 190), borda de 4 na cor do fundo (`#F7F1E8` /
  `#231B17`), costura `#2C376A` de 2 e opacidade 0,6.
- **`ProductIcon variant="auto"`** (D3): o claro ou o escuro conforme o modo do contêiner. Opcional; o padrão continua
  `light` e vira `auto` na 1.0.

### Mudado

- **Arte sem `style=""`** (leva C, P7, T3; D3): `Mascot`, `ProductIcon`, `ProductMascot` e `ProductLogo` não emitem mais
  `style`, que a CSP do Pawta e do Koti proíbe. A largura vai no atributo `width` do `<svg>`; o contêiner usa classes
  (`inline-block` com largura em px; `block`, e `w-full` no padrão `100%`, com largura em CSS); as cores da Paçoca
  ficam na classe `.toski-mascot` do `tailwind.css`. Um teste renderiza cada componente e falha se houver `style=`. A
  API e o visual não mudam; muda o HTML. Num contêiner flex, uma largura em CSS diferente de `100%` pode encolher
  (antes o `inline-block` com `width` segurava).
- **`data-art` segue o contêiner**: o `tailwind.css` troca as regras presas ao `<html>` por `--toski-art-light` e
  `--toski-art-dark`, variáveis do `tokens.css` que trocam em cada `data-theme` (no `<html>` ou num elemento) e com o
  escuro do sistema. Sem o `tokens.css`, mostra o claro.

### Fica fora

- **`nuvem`** (M2, D10): o quadro do lembrete de salvar (`NxEntHomeSemConta`, parte 17) desenha outra nuvem, com uma
  seta para baixo (`M7 18a5 5 0 0 1-.5-10A6 6 0 0 1 18 9a4.5 4.5 0 0 1-.5 9z M12 11v5 M10 14l2 2 2-2`, 20, traço 2);
  o `IconeNuvem` do app (`M7 18a4 4 0 0 1-.5-8A5.5…`, 24, traço 2,2) não aparece em nenhum quadro. Precisa da decisão
  de qual desenho vale.
- **`tag.skipped`**: pelo mesmo motivo da 0.11.0 (o pedido diz 13/500; a pílula do app tem 28, 14/600).
- **`timeRow`** (sem medida própria: é a linha de formulário com o seletor de hora), **`row.about`** e
  **`row.settings`** (as linhas locais do Sobre e de Ajustes não existem mais no app), **`textArea`** com foco de fora e
  **`monthYearPicker`** (API, não token).
- **Datas especiais** (P8, T5; D11): leva própria depois do Natal (0.13.0).
- **Sombras da web**, **paleta do app do Koti copiada no `KotiScreen`** (T6), **Live Activity do Koti** (K6),
  **campanha da Toski** (T7), **`mark` escuro dos membros** (D8), **bolinha do onboarding**, **pose do cachorro com
  bolinha**, **anúncio nativo** e a marca velha do **`Cio`** (M8, sai no app).

### Para quem atualiza

Os sites vêm da 0.6.0 (Pawta e Toski) e da 0.5.3 (Koti). No caminho, a 0.8.0 tirou o `success-bg` da web e a 0.11.0
redesenhou `bath`, `food` e `weight`; nenhum dos três sites usa esses nomes.

## 0.11.0 — 2026-12-10

Sugestão de número ao lançar: **0.11.0** (não lançada; quase tudo é aditivo, mas banho, ração e peso mudam de desenho:
ver "Mudado"). Leva da dívida `TODO(ds)` do Pawta levantada em 10 dez 2026, com as decisões da Stefany do mesmo dia.

### Adicionado

- **Cores só do app** (`mobile.color`, no fim do `color` dos `app-tokens*.json`, em `mobile.json` e em `ToskiColors.swift`):
  `labs` (`#A9541F` / `#DB9A5B`, os valores de `brand.ferrugem` e `brand.caramelo`: rodapé de Ajustes e do Sobre, canvas 3
  parte 24, e a marca da Black Friday), `devBg` (`#F0E1EC` / `#3A2436`) e `devFg` (`#7A3F6E` / `#E8C2DD`), o selo DEV do
  `DevMode.dc.html`. No app eram `ToskiLocalToken.labs`, `devBg` e `devFg` (`Color+Toski+Local.swift`). Pares novos no
  contraste, na base, nos temas e nas duas paletas: `labs` sobre `background` (4,71:1 e 7,08:1 no Bege) e `devFg` sobre
  `devBg` (6,04:1 e 8,88:1).
- **Raio do selo da Toski Labs** `radius.seal` = `{radius: 40, side: 180}`, no formato do `appIcon` (Sobre e Ajustes,
  `SettingsParts.swift` no app). No Swift: `ToskiRadius.sealRadius`, `sealSide` e `seal(side:)`.
- **Opacidades** (bloco novo `mobile.opacity`; no Swift, `ToskiOpacity`; nos `app-tokens*.json`, a chave `opacity`, que
  entra depois de `motion` e antes de `product`): `skipped` 0,62 (o item pulado "apagado": Calendário 15 e Home) e
  `lossVeil` 0,12 (o véu `confettiLilac` dos momentos de perda, `AnContaExcluida`, parte 19). Pressionado e desabilitado
  continuam em `motion.interaction`.
- **Curva do voo do confete** `motion.curve.flight` = `[0.2, 0.7, 0.3, 1]` (quadro `AnVacinaFeita`; não é a `settle`
  `[0.2, 0.8, 0.3, 1]`) e o leque do confete em `motion.moment.confetti`: 12 peças, bolinha de 10 × 10, retângulo de 8 × 14
  com raio 2, giro de 47° a mais por peça, bolinha e retângulo alternados e os 12 destinos do quadro (pt, a partir do centro,
  no sentido horário a partir de cima). Valores do app (`MomentConfetti.swift`). As cores já eram tokens. No Swift, listas
  de listas saem como `[[Double]]` (`ToskiMotionTokens.Moment.Confetti.destinations`).
- **Camadas da dupla como asset** (tema pawta): `mascots/pair-dog-light.svg`, `pair-dog-dark.svg`, `pair-cat-light.svg` e
  `pair-cat-dark.svg` (no app, `dupla-cao-claro`/`-escuro` e `dupla-gato-claro`/`-escuro`), no viewBox da dupla
  (`0 -30 430 230`), cópia sem mudança dos `DuplaCao` e `DuplaGato` do app (#346, quadro `NxParte52`). O `sync:app` passa a
  levá-las como a `dupla-base`. Na web, `ProductMascot` aceita `art="pair-dog"` e `art="pair-cat"`.
- **Selo da Toski Labs no `sync:app`**: o `assets/icone-caramelo.svg` vai para `docs/design/assets/svg/icone-caramelo.svg` no
  app, sem o bloco `<metadata>` (manifesto C2PA), igual à cópia que o app já tem (e ao `ToskiSeal.imageset`). O arquivo do DS
  não muda.
- **12 ícones que o app já tinha** (canvas da Nova XP; os arquivos do app sem mudança, com o tamanho e o traço do quadro):
  `anotacao` (web `note`), `calendario-semana` (`calendar-week`), `cartao` (`credit-card`), `chama` (`flame`),
  `compartilhar-boletim` (`share-report`), `girar` (`rotate`), `lista` (`list-alt`), `lixeira` (`trash`), `loja` (`store`),
  `sem-rede` (`wifi-off`), `seringa` (`syringe`) e `sino` (`notification`). A `lixeira` é a do Calendário, com as duas linhas
  de dentro, traço 2 (decisão de 10 dez 2026). A `lista` não é o `list` do DS (linhas de x = 9 e não 8, traço 2 e 20 px, e
  não 1,8 e 24): entra como ícone próprio, e o `list` fica como estava. O README passa a contar 83 ícones.

### Mudado

- **`banho`, `racao` e `peso` (web `bath`, `food` e `weight`) mudam de desenho**: a banheira, a sacola e a balança das
  Escolhas do onboarding (`CareChoicesView.swift`, assets `IconeBanheira`, `IconeSacola` e `IconeBalanca` do app) no lugar
  da gota, da tigela e do peso. Decisão da Stefany de 10 dez 2026. Só o caminho muda: o tamanho e o traço padrão de cada
  arquivo ficam como estavam. No app, mudam as telas que mostram esses ícones: linhas da Home e do Calendário, o painel
  Adicionar, os filtros de tipo do Calendário, a linha Peso do perfil do pet, a central de notificações, o fim do teste
  restrito e a galeria de ícones; o app regrava esses snapshots no PR do `sync:app`.

### Fica fora

- **A tela de bloqueio de exemplo** (`lockTop`, `lockBottom`, `lockClock`, `lockCard`, `lockInk`, `lockMuted`, quadro
  `NxEntPermissao`): as cores imitam o iOS e ficam no app. Decisão de 10 dez 2026.
- **As formas dos momentos** (a nuvem que se enche e o check que se desenha, o contorno do celular, o coração cheio com
  anéis e a dupla com o cartão no lugar do coração): ficam no app. Decisão de 10 dez 2026.
- **O `lixo` sem as linhas de dentro**: o app trocou pela `lixeira` em todas as telas; não vai ao DS.
- **A etiqueta "Pulado" como `component.tag.skipped`**: o pedido fala em 13/500, mas a pílula do app
  (`CalendarItemRowView.swift`) tem 28 pt, 12 pt de cada lado, `neutralFill` e texto 14/600. Fica para quando o quadro
  decidir a medida.

## 0.10.0 — 2026-12-10

Sugestão de número ao lançar: **0.10.0** (novidades que o app recebe; nada que existe muda de valor).

### Adicionado

- **Sombra `sticker`** (`y 2, blur 6, #000000 a 18 %`): o selo girado do desconto nas ofertas da Black Friday. É o
  `0 2px 6px rgba(0,0,0,0.18)` dos quadros (`NxParte31Plus`, `NxParte35Aj`). No app ela vivia em `ToskiShadow.sticker`, com
  um `TODO(ds)`. Está em `mobile.shadow`, `ToskiShadow.sticker` (Swift) e `shadow.sticker` dos `app-tokens*.json`.
- **Cores do confete dos momentos** (só app): `confettiRose` `#E8B4B0`, `confettiLilac` `#8C93B8` e `confettiSand` `#E2C79A`,
  iguais no claro e no escuro, como no quadro `AnVacinaFeita` e no app (`ToskiLocalToken`, com `TODO(ds)`). As outras três
  cores do confete (`accent`, `caramelo`, `checkLine`) já eram tokens.
- **Movimento dos momentos**: as curvas `motion.curve.settle` `[0.2, 0.8, 0.3, 1]` (a "mola", sem rebote) e
  `motion.curve.bounce` `[0.3, 1.5, 0.5, 1]` (a "mola com rebote"), e o bloco `motion.moment`, com `reducedFade` 0,2 (o fade que
  substitui a animação com reduzir movimento) e `pulse` (`duration` 1,6, `scale` 1,14: o coração da dupla). São os valores
  que o app usa hoje em `MomentMotion` e `MomentPairDisc.pulse`, com `TODO(ds)`. No Swift: `ToskiMotionTokens.Curve.settle`,
  `.bounce` e `ToskiMotionTokens.Moment`. Também saem em `web*.json` e em `tokens.ts`, como o resto de `motion`.
- **Respiração da dupla** (`motion.moment.breathe`: `duration` 2,4, `rise` 4, `offset` 1,2, `cycles` 3): o cão e o gato
  sobem `rise` pt e voltam a cada `duration` s (ease-in-out em cada metade), o gato `offset` s depois do cão. São `cycles`
  ciclos por aparição da tela; depois cada camada termina o ciclo e para. Com reduzir movimento, ficam parados. Valores do
  `NxParte52` do app (parte 52 do canvas 4, `BREATHE = {2.4, 4, 1.2}`) e da decisão de 8 dez 2026 (3 respirações). No Swift:
  `ToskiMotionTokens.Moment.Breathe`.
- **`motion` no `app-tokens*.json`**: o bloco inteiro, sem as descrições, entra depois de `appleButton` (e antes de
  `product`, nos temas). Até aqui o app não recebia nenhum token de movimento e comparava os valores à mão. O que já existia
  no arquivo não muda.

### Mudado

- **Regra `pdf`** (`mobile.rules.pdf` e `pdf.rule` dos `app-tokens*.json`): agora diz "O arquivo do PDF usa sempre os
  valores claros; só a prévia na tela escura usa os escuros." Decisão de 4 dez 2026 (D5 do app).

### Fica fora

- **Disco do "Tudo em dia"** (`#F2F7EE` no claro e `#34452E`, provisório, no escuro): não vira token. O app o tirou no PR #163
  (leva 6d1) e o disco passou a usar o `heroBackground`. Decisão de 4 dez 2026.
- **A mola `response 0,45 / damping 0,75`** da leva 23 do app: também saiu do app no #163, e por isso não vira token. Os
  momentos usam as curvas `settle` e `bounce`.
- **Cão e gato em camadas separadas**: o movimento da respiração virou token (`motion.moment.breathe`, acima), mas as
  camadas são asset: a dupla do DS (`DuplaBase`) é uma imagem só. Fica registrado para uma leva de assets.

## 0.9.0 — 2026-11-16

### Adicionado

- **Ícone `megafone`** (web `megaphone`): o megafone da linha "Privacidade dos anúncios" de Ajustes, no lugar do globo
  provisório que o app usa (`ToskiIcon.globo`, com um `TODO(ds)` em `SettingsRows.swift`). Aprovado na revisão de
  paridade com o canvas (20.3, desvio A4, 16 nov 2026); o caminho vem sem alteração do canvas 3 da Nova XP
  (`NxParte24`, quadros `NxAjOrgGratis` e `NxAjAnuncios`), em 16 px e traço 2, como os outros ícones das linhas de Ajustes.
- O README passa a contar 71 ícones (dizia 64 desde antes deste, já desatualizado).

## 0.8.1 — 2026-11-07

Sugestão de número ao lançar: **0.8.1** (correção). Muda `component` em `mobile.json` e em `ToskiTokens.swift`, e **remove
`ToskiComponent.Button.Card`**, que é API pública do Swift; pré-1.0, mesma regra do 0.6.0 e do 0.8.0, então segue 0.8.1, e
nada a usava (nem o DS, nem o app, nem o site; o `sync:app` não leva o `component`). O `app-tokens*.json` não muda.

### Corrigido

- **`component.button` apontava para raios que a 0.8.0 tirou.** `large.radius` e `text.radius` eram `"button"` e
  `card.radius` era `"buttonSmall"`; agora `large` e `text` usam `"surface"` (22), o que o app usa nos botões.
- **As alturas de `component.button` agora descrevem o app** (`ToskiButtonStyle.swift`): `large` 54 (já conferia) e `text`
  de 48 para 44 (`textoNova`, `minTouchTarget`). O botão `card` (46) saiu, porque o app não tem esse botão.

### Removido

- `size.component.button.card` (`ToskiComponent.Button.Card` no Swift e `component.button.card` em `mobile.json`).

### Adicionado

- **Checagem no build**: todo `radius` em texto dentro de `size.component` precisa ser o nome de um raio do app. Se não for,
  `tokens:build` e `tokens:check` falham dizendo o caminho e os nomes válidos (teste em `tokens.test.ts`).

## 0.8.0 — 2026-11-06

Sugestão de número ao lançar: **0.8.0** (muda o que o app e a web recebem; pré-1.0, mesma regra do 0.6.0).

### Removido (quebra)

A Nova XP do Pawta terminou a limpeza do desenho antigo (app: PRs #163 a #166) e mediu o que deixou de ter uso.
O `app-tokens*.json` do Pawta perde o que segue; só o app é afetado, salvo onde está dito.

- **Cores só do app** (saem de `mobile.color`, de `mobile.json`, de `ToskiColors.swift`, dos `app-tokens*.json` e dos
  `ToskiTheme*.swift`): `switchOff`, `toastBackground`, `toastText`, `barInactive`, `faint`, `borderStrong`, `featureCard`,
  `onFeatureCard`, `onAccentSubtle`, `lockBackground`, `onLock`, `alertBackground`, `bannerBackground`, `previewBackdrop`,
  `themePreviewCard` e `unreadBackground`. `featureCard`, `lockBackground` e `themePreviewCard` também saem dos tokens que
  o tema de produto pode trocar (`themes.$allowed.mobile` fica só com `toastAction`) e dos temas Pawta e Koti.
- **Cor compartilhada que nenhuma web usa** (sai da web e do app: `--toski-*`, `bg-*`, `web*.json`, `tokens.ts`):
  `success-bg` (`successBackground`). O `rasti` define a dele no próprio CSS; os temas de editor/terminal têm paleta própria.
- **Só fora do app** (a web continua com elas, porque os sites e o Storybook usam): as cores `success`, `segment`
  (`segmentSelected`), `tabbar` (`tabBar`), `critical-bg` (`criticalBackground`) e `critical-line` (`criticalBorder`),
  e os raios `icon` (`iconBox`), `button`, `card` e `panel` (`sheet`). Marca nova em `tokens.json`:
  `"app": false` num token de `color` ou de `radius` o tira de `mobile.json`, dos `app-tokens*.json` e do Swift.
- **Raios do app**: saem `checkbox` 7, `swatch` 3, `small` 9, `buttonSmall` 12, `segmentTrack` 12, `tile` 16 e
  `notification` 22. Ficam `surface` 22, `appIcon` {22, 96}, `pdfPage` 4 e `inset`.
- **Espaços do app**: saem `xs` 4, `s` 8, `m` 12, `l` 16, `xl` 20, `xxl` 24 e `screenPadding` 20. Ficam `screenMargin` 24
  e `block` 14.
- **`product.mascots`** (Pawta) sai de `app-tokens.pawta.json`, de `web.pawta.json` e das cores de mascote em
  `ToskiThemePawta.swift`. O componente `Mascot` e os SVGs não mudam.
- Os pares de contraste do app com essas cores saem de `contrast.mobile`; os da web continuam como estavam.

### Alterado

- **`radius.input` e `radius.button` do app viram `radius.inset`** (14): alerta (`ToskiAlertCard`) e miniaturas da Aparência.
  Na web, `--toski-radius-button` continua como estava.
- `$description` dos raios do app atualizado.
- Sombras (`raised`, `glass`, `glassNeve`) e tudo o que não está listado acima: sem mudança.

### Atenção

- `component.button` (`radius: "button"` / `"buttonSmall"`) ainda aponta para raios que o app não tem mais; o app não lê
  `component` (só `mobile.json` e `ToskiComponent` no Swift). Fica para decidir junto com o PR do app.

## 0.7.0 — 2026-11-01

### Adicionado

Tudo aditivo: nenhum valor nem nome existente muda, e o `app-tokens*.json` de antes continua válido linha a linha
(só entram chaves novas, no fim de cada grupo; `colorNeve` entra logo depois de `color`). A web (`tokens.css`, `web*.json`, `theme.css`, `tokens.ts`) não muda.

- **Paletas do app** (novo eixo, independente do tema de produto): `bege` (a atual, padrão e base) e `neve`, cada uma
  com claro e escuro. Em `tokens.json` › `palettes`; a paleta só lista o que muda e o build falha se ela mexer em token
  fora de `$allowed`. Ordem de aplicação: base → tema de produto → paleta. Pawta e Koti combinam com as duas.
  - **Neve** troca `background` (`#F5F5F7` / `#121214`), `textPrimary` (`#1C1C1E` / `#F5F5F7`), `textSecondary`
    (`#666669` / `#A1A1A6`), `tabIdle` (`#6E6E73` / `#A1A1A6`), `onAccent` (`#FFF8EE` / `#121214`) e os tokens novos
    abaixo. **`textSecondary` claro é `#666669`, não o `#6E6E73` do canvas** (ver "Atenção"). `accent`, `critical`,
    `heroBackground` e `toastAction` continuam vindo do tema de produto e do Bege. Os tokens antigos que a Nova XP
    aposenta (`surface`, `border`, `divider`, `successBackground`…) não são definidos no Neve: o app usa os do Bege.
  - No Pawta+Neve, `onAccent` escuro é `#121214` (a paleta vence o tema nesse token). O Bege escuro continua `#231B17`.
- **Cores novas** (mobile, claro/escuro; no `color` do `app-tokens` com os valores do Bege): `neutralFill`, `glass`,
  `glassBorder`, `tabGlass`, `checkLine`, `badgeBg`, `petA`, `petB`, `mLine` (linha do mascote), `mInk` (olho e focinho).
  Saem também em `mobile.json` e `ToskiColors.swift`. `ballLine` não virou token: a bola do pet já existe nos SVGs do
  Pawta (`ball-indigo-*`, com `#F4E4CC` / `#2C376A`) e o canvas só a declara, sem usar. `heroBg` e `toastAction` já existiam
  (`heroBackground`, `toastAction`) e não foram duplicados.
- **`app-tokens*.json`**: `colorNeve` (o vocabulário completo da Nova XP no Neve, com o tema de produto aplicado, em
  ordem fixa: os tokens novos, `heroBackground`, `toastAction`, `background`, `textPrimary`, `textSecondary`, `tabIdle`,
  `onAccent`) e `shadow.glass` / `shadow.glassNeve`. Quem lê `shadow` precisa saber que essas duas chaves são diferentes
  das outras (as de sempre são iguais no claro e no escuro): trazem `{light, dark}`, cada um com a sombra
  `{y, blur, color, opacity}` e um anel `ring: {width, color, opacity}`.
- **Sombra do vidro** (`shadowMode` em `tokens.json`, `ToskiShadow.glass` / `ToskiShadow.glassNeve` no Swift): Bege claro
  `rgba(35,27,23,.15)` + anel `.06`; Bege escuro `rgba(0,0,0,.35)` + anel `rgba(247,241,232,.06)`; Neve claro
  `rgba(0,0,0,.08)` + anel `.06`; Neve escuro `rgba(0,0,0,.40)` + anel `rgba(255,255,255,.06)`. Sombra `y 1, blur 3`, anel 0,5 pt.
- **Forma e espaço**: `radius.surface` 22 (os raios atuais ficam); `spacing.screenMargin` 24 e `spacing.block` 14
  (`screenPadding` 20 continua); `size.rowHome` 98, `rowList` 76, `rowForm` 52, `rowDetail` 44, `glassButton` 54, `roundButton` 44,
  `chip` 36, `checkCircle` 26, `iconCircleS` 32, `iconCircleM` 36, `iconCircleL` 44, `toast` 56.
- **Tipografia** (Outfit): `typography.styles.screenTitle` (27 · 700 · à esquerda), `sheetTitle` (22 · 700), `nameLarge` (17 · 600),
  `name` (16 · 600), `support` (15 · 400), `supportSmall` (14 · 400) e `label` (13 · 600 · caixa alta · +0,06; igual ao
  `sectionLabel`, que continua). Conferido nos quadros: `screenTitle` e `sheetTitle` têm altura de linha 1,15 e
  `screenTitle` tem tracking −0,01 em (78 dos 79 usos); por isso entram `lineHeight` e `align` no JSON e no Swift
  (`ToskiFont.Style.lineHeight`, `.alignment`). Os outros estilos não têm altura fixa nos quadros (varia de 1,4 a 1,5).
- **Swift**: `build/swift/ToskiPaletteNeve.swift` (`ToskiNevePalette`, exportado como `@toski-labs/ds/ToskiPaletteNeve.swift`).
- **Contraste**: os pares da Nova XP (texto, apoio e `onAccent` sobre `accent`, vidro composto sobre o fundo, bordas e
  linhas a 3:1) passam a ser checados em cada paleta × (base, Pawta, Koti). Um fundo `a/b` é `a` translúcida sobre `b`.
- **Storybook**: seletor **Paleta** na barra, e em Tokens/Cores a seção "Paletas do app (Nova XP)" com o vocabulário
  Bege × Neve, a sombra do vidro e os pares de contraste.

### Atenção

- **Neve claro: `textSecondary` mudou de `#6E6E73` (canvas) para `#666669`.** Com o do canvas, o apoio sobre `neutralFill`
  (`#E5E5EA`, usado em chips e selos) dava 4,04:1, abaixo de 4,5:1; agora dá 4,56:1 (5,26:1 sobre `background`). É a única
  cor da paleta que difere do canvas, e o `tabIdle` do Neve continua `#6E6E73`. Falta o canvas acompanhar.
- **Ressalva que sobra:** `textSecondary` claro do Neve sobre `heroBackground` passa no Pawta (4,61:1), mas dá 4,27:1 com
  a base e 4,02:1 com o Koti. Fica em `contrast.palettes.known`, aparece como ⚠ no `npm run contrast` e um teste impede
  que a lista cresça; o canvas não escreve texto de apoio sobre o círculo do mascote.
- **`link` da Nova XP não é o do DS**: a Nova XP usa o próprio `accent` (`#3E4C8A` / `#A9B4E8`); o DS tem `link`
  `#2C376A` / `#C9D0F2` (`accentDeep` no app). Nada mudou; só registro a diferença.
- O `ToskiColorTests` do app compara as chaves de `color` com o enum Swift do app: ao levar este `app-tokens` para o
  app, o enum e os testes dele precisam dos tokens novos (e de `colorNeve`/`shadow.glass*`) no mesmo passo.

## 0.6.1 — 2026-10-28

### Adicionado

- **Token `unreadBackground`** (mobile): fundo dos avisos não lidos da central de notificações do app. Claro `#F6F7FC`,
  escuro `#33292A` (os mesmos valores que o app usava como token local). Sai em `app-tokens.json`,
  `app-tokens.pawta.json`, `app-tokens.koti.json`, `mobile.json` e `ToskiColors.swift` (`ToskiColors.unreadBackground`),
  e `npm run sync:app` passa a levá-lo ao app em vez de apagá-lo. Não muda por tema: Pawta e Koti herdam da base.
- **Ícone `resumo`** (web `summary`): três linhas de larguras diferentes, usado pelo app na central de notificações
  (`ToskiIcon.resumo`). Já existia só no app, e o `sync:app` acusava "O app tem ícones que o DS não tem: resumo.svg";
  agora o desenho vem do DS (`icons/svg/resumo.svg`, copiado do app sem alteração) e o sync fica sem erro.
- Contraste: `textPrimary`, `textSecondary` e `critical` sobre `unreadBackground` entram nos pares checados
  (mínimo 4,5:1; passam no claro e no escuro).

## 0.6.0 — 2026-10-24

### Alterado (quebra)

- **O tema `pethealth` agora se chama `pawta`** (o app PetHealthTracker virou Pawta). Cores, mascotes e ícones não
  mudam (as saídas são byte a byte iguais às da 0.5.3, a não ser pelo nome); só os nomes:
  - `themes/pethealth.css` e `<html data-product="pethealth">` → `themes/pawta.css` e `data-product="pawta"`;
  - `app-tokens.pethealth.json` → `app-tokens.pawta.json`; `web.pethealth.json` → `web.pawta.json`;
  - `ToskiThemePetHealth.swift` (`ToskiPetHealthTheme`) → `ToskiThemePawta.swift` (`ToskiPawtaTheme`);
  - `products/pethealth/` → `products/pawta/`, com `pethealth-icon-*` → `pawta-icon-*` na web e
    `pethealth-icone-*` → `pawta-icone-*` no app (`themes.pawta.assets`);
  - `ProductIcon`, `ProductMascot` e `ProductLogo`: `product="pethealth"` → `product="pawta"`;
  - `npm run sync:app` usa `pawta` como tema padrão (o app continua em `../../mobile/PetHealthTracker`).
- O nome antigo dá erro com o nome novo, sem alias que funcione: os caminhos antigos saíram do pacote (o build para
  no `import`); no Swift, `ToskiPetHealthTheme` não compila e o Xcode oferece trocar por `ToskiPawtaTheme`;
  `product="pethealth"`, `themedColors(…, 'pethealth')` e `sync:app -- --theme pethealth` falham com "O tema
  "pethealth" agora se chama "pawta"". Esses avisos saem na 0.7.0.
- Troque o `data-product` junto com o CSS: uma página com `themes/pawta.css` e `data-product="pethealth"` fica com o
  destaque da base (caramelo), e o CSS não tem como avisar.

### Adicionado

- `npm run tokens:build` apaga de `build/` o que não gera mais, e `npm run tokens:check` falha se sobrar algum arquivo
  assim, para um tema renomeado não ir para o npm com o nome antigo.

## 0.5.3 — 2026-10-09

### Removido

- **Remoção de tokens:** os tokens de mascote da Paçoca `mascot-outline` / `mascotOutline`, `mascot-nose` /
  `mascotNose` e `ball-outline` / `ballOutline` saíram de `tokens.json` e de todas as saídas (`app-tokens*.json`,
  `web*.json`, `mobile.json`, CSS, `ToskiColors.swift`, `src/generated/tokens.ts`), sem uso desde a dupla
  cachorro/gato. Quem consome deve apagar as referências. Os temas `pethealth` e `koti` herdam da base, então os
  arquivos `*.koti.*` e `*.pethealth.*` também perdem as linhas.

### Alterado

- Bolinha da dupla no tema escuro em lilás `#A9B4E8` com costura `#2C376A` (contraste 6,6:1 sobre o hero), em
  `ball-indigo-dark.svg` e `pair-error-dark.svg`. O tema claro não muda.
- `Mascot` (Paçoca) passa a ter as cores de contorno, focinho e bolinha dentro do componente, em variáveis CSS locais
  com `light-dark()`. A aparência é a mesma de antes, no claro e no escuro.
- `products/pethealth/animations.md`: cores da bolinha por aparência.

## 0.5.2 — 2026-10-09

### Corrigido

- `mobile.pet.calendarDots` estava truncado em 2 cores claras e 2 escuras, mas o app usa 6 de cada
  (`calendarDots.count == avatars.count`). Restauradas as 6, claro e escuro; todas passam de 3:1 sobre `background` e
  `surface` nos dois modos (mínimo 3,05:1). A base muda só nesse ponto, então `app-tokens.json` e `web/mobile.json`
  deixam de sair byte a byte iguais à 0.5.1.
- `npm run sync:app` saía com erro porque o app tem ícones que o DS não tinha (veja "Adicionado").

### Adicionado

- Ícones de interface `circulo-alerta` (`alert-circle`), `desfazer` (`undo`), `encerrar` (`end`), `pausar` (`pause`) e
  `triangulo` (`triangle`), com os desenhos que o app já usa, em `icons/icons.json` e `icons/svg/`.
- Ícones alternativos do PetHealthTracker Plus (Noite e Papel; SVG e PNG 1024) em `products/pethealth/icon-alt/`, com
  nomes em inglês na web (`pethealth-icon-night`, `pethealth-icon-paper`) e em português no app
  (`pethealth-icone-noite`, `pethealth-icone-papel`) em `themes.pethealth.assets`. Sem o metadata C2PA dos originais.
  `npm run sync:app` copia os dois para `docs/design/assets/products/`.
- `products/pethealth/animations.md`: animações da dupla (login, carregando, erro/vazios e Reduzir movimento).

## 0.5.1 — 2026-10-09

### Adicionado

- Ícones do Koti em `products/koti/icon/` (claro, escuro, tingido; SVG e PNG 1024) e logotipos em `products/koti/logo/`
  (ameixa, para fundos claros, e papel, para fundos escuros e ameixa), no mesmo padrão do PetHealthTracker.
  Nomes em inglês na web (`koti-icon-light`, `koti-logo-plum`) e em português no app (`koti-icone-claro`,
  `koti-logotipo-ameixa`), em `themes.koti.assets`. Sem o metadata C2PA dos arquivos originais.
- `ProductIcon` funciona com `product="koti"` e o novo `ProductLogo` mostra o logotipo certo para claro e escuro.
- Storybook: a página Marca/Temas de produto mostra os ícones e o logotipo do Koti no lugar de "pendente".
- `npm run sync:app -- --theme koti` passa a copiar ícones e logotipos do Koti para `docs/design/assets/products/`.

### Pendente

- Corrigir o `lockBackground` da base (`#DB9A5B` com `onLock` `#FFF8EE` dá 2,27:1; o par não está no CI). Os dois
  apps usam o próprio tema e passam.

## 0.5.0 — 2026-10-09

### Adicionado

- Temas de produto (`themes` no `tokens.json`): **PetHealthTracker** (Índigo) e **Koti** (Ameixa). Trocam só o destaque
  (`accent`, `on-accent`, `accent-hover`/`accentDeep`, `accent-text`, `link`, `tint`, `hero`, `toastAction`,
  `featureCard`, `lockBackground`, `themePreviewCard` e `blackFriday.accent`); o build falha se um tema mexer em outro token.
  A base Toski Labs (site e temas de VS Code, iTerm e Oh My Zsh) não muda: os arquivos atuais saem idênticos.
- Arquivos por tema: `app-tokens.pethealth.json`, `app-tokens.koti.json`, `web.<tema>.json`, `themes/<tema>.css`
  (ligue com `<html data-product="…">`) e `ToskiThemePetHealth.swift` / `ToskiThemeKoti.swift`.
- `npm run sync:app -- --theme pethealth|koti` e `--out <pasta>` (escreve fora do app). Copia também o ícone, as camadas
  e os mascotes do tema para `docs/design/assets/products/`.
- `products/pethealth/`: ícone (claro, escuro, tingido; SVG e PNG 1024), camadas do Icon Composer (iOS 26) e mascotes
  (dupla, dupla base, dupla erro, bolinha Índigo). Nomes em inglês na web e em português no app (`themes.<tema>.assets`).
  Sem o metadata C2PA dos arquivos originais.
- Componentes `ProductIcon` e `ProductMascot` (claro/escuro automático).
- Cores dos membros da casa do Koti, com variante mais escura para check e calendário (≥ 3:1 sobre o fundo claro).
- Storybook: seletor **Produto** (Toski Labs, PetHealthTracker, Koti) e a página Marca/Temas de produto.
- `npm run contrast` confere a base e cada tema (contraste de texto 4,5:1, grande/ícone 3:1).

### Pendente

- Ícones do Koti (`koti-icone.svg`, `koti-icone-escuro.svg`, `koti-icone-colorido.svg`): aguardando os arquivos.
- Variantes escuras das cores dos membros do Koti (check e calendário): propostas, aguardam aprovação.

### Problema conhecido da base

- `lockBackground` claro (`#DB9A5B`) com `onLock` (`#FFF8EE`) dá 2,27:1 e o par não está no CI. Não corrigido de
  propósito: os dois apps usam o próprio tema (PetHealthTracker 4,96:1; Koti 5,53:1).

## 0.4.2 — 2026-10-06

### Corrigido

- `CheckList`: o `<ul>` ganha `role="list"`. O Tailwind tira os marcadores (`list-style: none`) e, sem eles,
  o Safari/VoiceOver deixa de anunciar a lista.
- `buttonClasses()`: as variantes `primary` e `light` ganham `border-[1.5px] border-transparent`. No modo de alto
  contraste do Windows (`forced-colors`) o fundo some e o botão ficava sem contorno; agora o sistema desenha a
  borda. A altura não muda (altura fixa); botões sem largura fixa ficam 3px mais largos, igual ao `secondary`.

## 0.4.1 — 2026-10-06

### Corrigido

- `buttonClasses()`: a transição do botão passa a cobrir `scale` em vez de `transform`. O Tailwind 4 aplica
  `active:scale-[0.97]` pela propriedade `scale`, então na 0.4.0 o botão encolhia sem transição.

## 0.4.0 — 2026-10-06

### Adicionado

- Tokens de duração da interface (só web): `--toski-motion-fast` (100ms), `--toski-motion-base` (160ms) e
  `--toski-motion-enter` (250ms), em `tokens.css` e no `@theme`. Documentados em Tokens/Movimento, junto das curvas.
- Utilitário `toski-menu` para menus e popovers: entrada com `toski-menu-in` e saída com `toski-menu-out`
  (`data-closing`). Ajustável com `--menu-from` e `--menu-origin`; sem animação com "reduzir movimento".

### Alterado

- `buttonClasses()`: a transição cobre color, background-color, border-color e transform, e o botão encolhe a
  97% ao ser pressionado (`active:scale-[0.97]`).

## 0.3.4 — 2026-10-06

### Adicionado

- Release no GitHub a cada versão, com as notas do CHANGELOG e o link do npm (`release.yml` +
  `scripts/release-notes.mjs`). Rodando o workflow à mão, cria as Releases que faltam das tags antigas.
- Selos de npm, CI, Storybook e licença no README.
- Token `--toski-radius-focus` (6px, só web).

### Corrigido

- Anel de foco arredondado (6px) nos estilos de base: `:focus-visible` agora usa `border-radius:
  var(--toski-radius-focus)`. Elementos com raio próprio (classes `rounded-*`) mantêm o deles.

## 0.3.3 — 2026-10-06

### Adicionado

- `npm run release -- patch | minor | major`: confere o git e o CHANGELOG, roda a verificação, sobe a versão,
  faz o commit e a tag e envia ao GitHub (que publica no npm).
- Seção "Lançar uma versão" na página "Como usar" do Storybook.

### Removido

- Changesets (substituído pelo `npm run release`).

## 0.3.2 — 2026-10-06

### Corrigido

- `release.yml` pula a publicação quando a versão já está no npm (a 0.3.1 foi publicada à mão e o workflow
  tentou publicá-la de novo). Primeira versão publicada pelo GitHub Actions, com trusted publishing.

## 0.3.1 — 2026-10-06

### Mudado

- Pacote pronto para o npm como `@toski-labs/ds` (público): sem `private`, `publishConfig`, `keywords`,
  verificação completa antes de publicar (`prepublishOnly`) e CHANGELOG no pacote.
- Workflow `release.yml`: publica no npm ao enviar uma tag `vX.Y.Z` (trusted publishing, com provenance).
- README e "Como usar" com a instalação pelo npm.

## 0.3.0 — 2026-10-06

### Adicionado

- Ícones: os 57 ícones do app (`icons/svg/`, desenhos do canvas) mais 7 só da web, num conjunto único com nome
  em inglês na web e em português no app (`icons/icons.json`). `sync:app` copia os SVGs para o app.
- Movimento (`motion`): curvas, bolinha (lenta 1,8 s / 14 e rápida 1,2 s / 16), pontinhos, spinner, painel,
  toast e opacidades de pressionado/desabilitado. Na web viram `--toski-motion-*` e `--toski-ease-*`
  (Tailwind: `ease-toski-in-out`, `ease-toski-out`); no Swift, `ToskiMotionTokens`.
- Medidas dos componentes do app (`mobile.component`): botões, pílula, botões circulares, chips, tags,
  linhas, formulário, segmentado, stepper, campo, barra de progresso, pontinhos, spinner, barra de abas,
  painel inferior, toast e mascote. No Swift, `ToskiComponent` (`build/swift/ToskiTokens.swift`).
- `font.sans.naturalLineHeight` (1,26).
- Páginas "Movimento" e "Medidas do app" no Storybook; galeria de ícones com os dois nomes.

### Mudado

- `Icon` da web passa a usar os desenhos do app. Mesmos nomes de antes, traços um pouco diferentes em
  check, chevron-down, clock, copy, heart, phone, paw, share, calendar e bell.
- A bolinha da web lê a duração, a altura e a curva dos tokens de movimento.

### Removido

- `iconPaths` (use `iconData`).

## 0.2.0 — 2026-10-06

### Adicionado

- Tokens do app que faltavam (vindos de `docs/design/assets/tokens/tokens.json` do PetHealthTracker):
  13 cores só do app (faint, divider, borderStrong, barInactive, featureCard, onFeatureCard, onAccentSubtle,
  lockBackground, onLock, alertBackground, bannerBackground, previewBackdrop, themePreviewCard),
  `avatarUser`, 10 raios só do app (checkbox, swatch, pdfPage, small, buttonSmall, segmentTrack, input, tile,
  notification, appIcon com lado de referência), 4 sombras (knob, raised, floating, sheet) e as regras do PDF e
  do botão da Apple.
- `ToskiShadow` e `ToskiRadius.appIcon(side:)` no `ToskiColors.swift`.
- `build/json/app-tokens.json` no formato do app e `npm run sync:app` (com `--check`) para copiá-lo.
- 10 pares novos no teste de contraste (146 no total).

### Mudado

- `accent-hover` (web) passa a ser compartilhado com o app como `accentDeep` (mesmos valores).
- Descrições do app (`mobileDescription`) quando diferem das da web.

### Removido

- Raio `chip` (999) do mobile: o app usa `Capsule`, sem token.

## 0.1.0 — 2026-10-06

### Adicionado

- Tokens em `tokens/tokens.json` (claro e escuro), divididos em compartilhados, só web e só mobile:
  5 cores da marca; 19 cores compartilhadas, 9 só da web e 7 só do app; fonte Outfit; raios
  (icon 12, button 14, card 18, panel 28 + chip, input e appIcon no app); layout da web (container 1168,
  margem 24); pets, Black Friday, tipografia, espaçamentos e tamanhos do app.
- Gerador `scripts/build-tokens.ts`: `build/css/tokens.css` (`--toski-*`), `build/css/theme.css`
  (`@theme` do Tailwind CSS 4), `build/swift/ToskiColors.swift` (SwiftUI, nomes do app),
  `build/json/web.json` e `build/json/mobile.json`.
- Teste de contraste `scripts/check-contrast.ts` (136 pares: web e mobile, claro e escuro) no CI.
- Componentes React: Button, Pill, Card, IconBox, Kicker, SectionHeading, CheckList, Icon, AppIcon e Mascot.
- `styles/tailwind.css` para projetos com Tailwind CSS 4.
- Storybook com tokens, componentes em claro e escuro e a página "Como usar", publicado no GitHub Pages.
