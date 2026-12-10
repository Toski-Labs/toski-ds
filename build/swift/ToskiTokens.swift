//  ToskiTokens.swift
//  Gerado por scripts/build-tokens.ts a partir de tokens/tokens.json. Não edite à mão.
//  Plataforma: mobile (iOS). Medidas dos componentes e animações do app.
//
//  Uso: .frame(height: ToskiComponent.Button.Large.height)
//       ToskiMotionTokens.Ball.Slow.duration

import CoreGraphics

/// Medidas dos componentes do app (pt). Toque mínimo de 44 pt mesmo quando o desenho é menor. Raios por nome de ToskiRadius.
public enum ToskiComponent {
    /// Botão de perigo ocupado (Excluir conta): os botões a 60 % (não os 50 % do desabilitado), sem toque, e o anel que gira antes do "Excluindo…" (borda onCritical a 35 % com um quarto em background).
    public enum Button {
        public enum Large {
            public static let height: CGFloat = 54
            public static let radius = "surface"
            public static let fontSize: CGFloat = 17
            public static let secondaryFontSize: CGFloat = 16
        }
        public enum Text {
            public static let height: CGFloat = 44
            public static let radius = "surface"
            public static let fontSize: CGFloat = 16
            public static let horizontalPadding: CGFloat = 4
        }
        public enum Link {
            public static let height: CGFloat = 44
            public static let fontSize: CGFloat = 15
        }
        public enum LinkSmall {
            public static let fontSize: CGFloat = 14
        }
        public enum DangerBusy {
            public static let opacity: CGFloat = 0.6
            public static let ringSide: CGFloat = 18
            public static let ringStroke: CGFloat = 2.5
            public static let ringTrackOpacity: CGFloat = 0.35
            public static let gap: CGFloat = 10
        }
    }
    public enum Pill {
        public static let height: CGFloat = 40
        public static let radius: CGFloat = 20
        public static let fontSize: CGFloat = 14
        public static let horizontalPadding: CGFloat = 16
    }
    public enum CircleButton {
        public static let regular: CGFloat = 44
        public static let critical: CGFloat = 48
    }
    public enum Chip {
        public enum Filter {
            public static let height: CGFloat = 44
            public static let fontSize: CGFloat = 15
            public static let trailing: CGFloat = 16
        }
        public enum Option {
            public static let height: CGFloat = 38
            public static let fontSize: CGFloat = 14.5
            public static let trailing: CGFloat = 14
        }
        public enum Compact {
            public static let height: CGFloat = 36
            public static let fontSize: CGFloat = 14
            public static let trailing: CGFloat = 12
        }
    }
    public enum Tag {
        public enum Small {
            public static let height: CGFloat = 26
            public static let fontSize: CGFloat = 12.5
        }
        public enum Medium {
            public static let height: CGFloat = 32
            public static let fontSize: CGFloat = 14
        }
    }
    /// Linha da tela do Modo dev (NxAj7Dev): solta, sem cartão nem filete; nome 16, valor 15 em textSecondary e a seta.
    public enum Row {
        public static let height: CGFloat = 50
        public static let heightWithIcon: CGFloat = 48
        public static let iconSide: CGFloat = 30
        public static let gap: CGFloat = 8
        public enum DevMode {
            public static let height: CGFloat = 48
            public static let gap: CGFloat = 12
            public static let nameFontSize: CGFloat = 16
            public static let valueFontSize: CGFloat = 15
        }
    }
    /// Regra: nos tamanhos de acessibilidade do Dynamic Type o rótulo vai em cima e o controle embaixo, e o texto quebra por palavras inteiras. No tamanho normal a linha não muda.
    public enum FormRow {
        public static let height: CGFloat = 50
        public static let heightWithSubtitle: CGFloat = 58
        public static let verticalPadding: CGFloat = 10
        public static let subtitleFontSize: CGFloat = 12.5
        public static let valueButtonHeight: CGFloat = 36
        public enum AccessibilityStack {
            public static let spacing: CGFloat = 4
            public static let verticalPadding: CGFloat = 8
            public static let minHeight: CGFloat = 52
        }
    }
    public enum Segmented {
        public static let itemHeight: CGFloat = 38
        public static let trackPadding: CGFloat = 3
        public static let fontSize: CGFloat = 14
    }
    public enum Stepper {
        public static let side: CGFloat = 36
    }
    public enum TextField {
        public static let height: CGFloat = 50
        public static let fontSize: CGFloat = 15.5
        public static let lineHeight: CGFloat = 1.4
    }
    public enum ProgressBar {
        public static let height: CGFloat = 6
    }
    public enum LoadingDots {
        public static let diameter: CGFloat = 8
        public static let spacing: CGFloat = 8
    }
    public enum SyncSpinner {
        public static let size: CGFloat = 14
    }
    public enum TabBar {
        public static let itemHeight: CGFloat = 49
        public static let topPadding: CGFloat = 8
        public static let borderHeight: CGFloat = 1
        public static let safeAreaOverlap: CGFloat = 8
    }
    public enum BottomPanel {
        public static let handleWidth: CGFloat = 40
        public static let handleHeight: CGFloat = 5
        public static let maxHeightFraction: CGFloat = 0.9
        public static let scrimOpacity: CGFloat = 0.45
    }
    public enum Toast {
        public static let minHeight: CGFloat = 56
        public static let spacing: CGFloat = 10
        public static let leadingPadding: CGFloat = 16
        public static let padding: CGFloat = 6
        public static let offsetAboveTabBar: CGFloat = 16
    }
    public enum Mascot {
        public static let width: CGFloat = 156
        public static let discSide: CGFloat = 200
        public static let fallenBallWidth: CGFloat = 168
        public static let ballSide: CGFloat = 37
    }
    /// Selo DEV (DevMode.dc.html): pílula em devBg com o texto em devFg, 700. regular = topo da tela do Modo dev; compact = na barra de status, enquanto um ajuste do Modo dev está ligado; nova = tela do Modo dev da Nova XP (NxAj7Dev), em neutralFill com o texto em textPrimary.
    public enum DevBadge {
        public enum Regular {
            public static let height: CGFloat = 26
            public static let fontSize: CGFloat = 12
            public static let horizontalPadding: CGFloat = 10
            public static let tracking: CGFloat = 0.08
        }
        public enum Compact {
            public static let height: CGFloat = 14
            public static let fontSize: CGFloat = 9
            public static let horizontalPadding: CGFloat = 7
            public static let tracking: CGFloat = 0.08
        }
        public enum Nova {
            public static let height: CGFloat = 20
            public static let fontSize: CGFloat = 11
            public static let horizontalPadding: CGFloat = 7
            public static let tracking: CGFloat = 0.06
        }
    }
    /// Valor com seta que abre um menu do sistema (linha "Repete" do Novo remédio, Formularios.dc.html): texto em textSecondary, chevron à direita.
    public enum LinkMenu {
        public static let fontSize: CGFloat = 15
        public static let gap: CGFloat = 4
        public static let chevronSize: CGFloat = 16
        public static let chevronStroke: CGFloat = 2.2
        public static let minHeight: CGFloat = 44
    }
    /// Botão de baixo de uma lista ("Adicionar horário" do Novo remédio): o ícone + e o texto 600 em accent, à esquerda, sem borda.
    public enum AddRowButton {
        public static let iconSize: CGFloat = 16
        public static let iconStroke: CGFloat = 2.4
        public static let fontSize: CGFloat = 16
        public static let gap: CGFloat = 6
        public static let minHeight: CGFloat = 44
    }
    /// Valor estático de uma linha de formulário (stat(...) do Formularios.dc.html: "Começou", "De", "Qual"): texto em textSecondary, à direita, sem botão.
    public enum StaticValue {
        public static let fontSize: CGFloat = 15
    }
    /// Cartão de escolha única com título e apoio (folha "Excluir", Nova XP): vidro; marcado, fundo neutralFill com o anel de 2 em textPrimary e o miolo do marcador cheio.
    public enum ChoiceRow {
        public static let radius = "surface"
        public static let horizontalPadding: CGFloat = 16
        public static let verticalPadding: CGFloat = 12
        public static let gap: CGFloat = 12
        public static let markerSide: CGFloat = 22
        public static let markerStroke: CGFloat = 2
        public static let markerDot: CGFloat = 10
        public static let textSpacing: CGFloat = 2
        public static let titleFontSize: CGFloat = 16
        public static let subtitleFontSize: CGFloat = 14
        public static let subtitleLineHeight: CGFloat = 1.35
        public static let selectedRing: CGFloat = 2
    }
    /// Campo de telefone com o botão do país antes do número (Formularios.dc.html, phone(...), Nova XP): botão de vidro com a sigla numa cápsula neutralFill, o código 600 e a seta. Em tamanhos de acessibilidade o botão e o número empilham.
    public enum PhoneField {
        public static let gap: CGFloat = 8
        public enum CountryButton {
            public static let height: CGFloat = 50
            public static let radius = "surface"
            public static let leadingPadding: CGFloat = 10
            public static let trailingPadding: CGFloat = 12
            public static let gap: CGFloat = 8
            public static let codeFontSize: CGFloat = 16
            public static let chevronSize: CGFloat = 14
            public static let chevronStroke: CGFloat = 2.2
        }
        public enum CountryBadge {
            public static let height: CGFloat = 24
            public static let fontSize: CGFloat = 11
            public static let horizontalPadding: CGFloat = 7
            public static let tracking: CGFloat = 0.04
        }
    }
    /// Folha "País do telefone" (Formularios.dc.html, contatoPais): título e X, busca, "Mais usados" e "Todos os países".
    public enum CountrySheet {
        public static let spacing: CGFloat = 14
    }
    /// Linha de país da folha "País do telefone": sigla numa cápsula neutralFill, nome, código em textSecondary e o marcador redondo.
    public enum CountryRow {
        public static let height: CGFloat = 52
        public static let gap: CGFloat = 12
        public static let badgeWidth: CGFloat = 36
        public static let badgeHeight: CGFloat = 24
        public static let badgeFontSize: CGFloat = 11
        public static let nameFontSize: CGFloat = 16
        public static let dialCodeFontSize: CGFloat = 15
    }
    /// Remédio pausado na lista de Remédios (NxParte22): sem cartão; ícone de pausa num círculo neutralFill, nome 16/600 com "· Pausado" em textSecondary, barra de progresso em textSecondary sobre neutralFill e o botão de vidro "Retomar tratamento" com o play cheio.
    public enum PausedCard {
        public static let iconCircle: CGFloat = 44
        public static let iconSize: CGFloat = 20
        public static let iconStroke: CGFloat = 1.9
        public static let titleSpacing: CGFloat = 3
        public static let contentInset: CGFloat = 58
        public static let progressGap: CGFloat = 10
        public static let progressLabelFontSize: CGFloat = 14
        public enum ResumeButton {
            public static let height: CGFloat = 44
            public static let radius = "surface"
            public static let fontSize: CGFloat = 15
            public static let gap: CGFloat = 8
            public static let playSize: CGFloat = 14
        }
    }
    /// Botão do bloco "Feedback" de Ajuda e feedback (Nova XP): vidro, cresce com texto grande; ícone em accent em cima e o texto 500 embaixo.
    public enum FeedbackButton {
        public static let minHeight: CGFloat = 84
        public static let radius = "surface"
        public static let iconSize: CGFloat = 22
        public static let fontSize: CGFloat = 14
        public static let lineHeight: CGFloat = 1.2
        public static let spacing: CGFloat = 6
        public static let horizontalPadding: CGFloat = 6
    }
    /// Botão de provedor de login (NxLogin; o do Google na parte 40). Só as medidas: as cores e os logotipos seguem as diretrizes da Apple e do Google e ficam no app.
    public enum ProviderButton {
        public static let height: CGFloat = 54
        public static let radius = "surface"
        public static let fontSize: CGFloat = 17
        public static let verticalPadding: CGFloat = 12
        public enum Apple {
            public static let logoWidth: CGFloat = 18
            public static let logoHeight: CGFloat = 20
            public static let gap: CGFloat = 8
        }
        public enum Google {
            public static let logoSide: CGFloat = 24
            public static let gap: CGFloat = 12
            public static let horizontalPadding: CGFloat = 16
            public static let borderWidth: CGFloat = 1
        }
    }
}

/// Animações (docs/design/assets/animacoes.md do app). Tempos em segundos, distâncias em pt/px. Curvas no formato cubic-bezier(x1, y1, x2, y2).
public enum ToskiMotionTokens {
    public enum Curve {
        public static let easeInOut: [Double] = [0.42, 0, 0.58, 1]
        public static let easeOut: [Double] = [0, 0, 0.58, 1]
        public static let settle: [Double] = [0.2, 0.8, 0.3, 1]
        public static let bounce: [Double] = [0.3, 1.5, 0.5, 1]
        public static let flight: [Double] = [0.2, 0.7, 0.3, 1]
    }
    /// Bolinha da Paçoca: sobe de 0 a 45%, fica no alto até 60% e desce até 100% (ease-in-out em cada trecho). Para com "reduzir movimento".
    public enum Ball {
        public static let keyframes: [Double] = [0, 0.45, 0.6, 1]
        public static let viewBoxWidth: Double = 222
        public enum Slow {
            public static let duration: Double = 1.8
            public static let rise: Double = 14
        }
        public enum Fast {
            public static let duration: Double = 1.2
            public static let rise: Double = 16
        }
    }
    /// Três pontinhos de carregando: opacidade sobe até 40%, desce até 80% e fica baixa até o fim. Continuam com "reduzir movimento".
    public enum Dots {
        public static let duration: Double = 1.2
        public static let delays: [Double] = [0, 0.2, 0.4]
        public static let keyframes: [Double] = [0, 0.4, 0.8, 1]
        public static let low: Double = 0.25
        public static let high: Double = 1
    }
    /// Ícone de sincronizando: uma volta por ciclo. Continua com "reduzir movimento".
    public enum Spinner {
        public static let duration: Double = 0.9
    }
    /// Painel inferior: snappy de 0,3 s; com "reduzir movimento", ease-in-out de 0,2 s. Volta do arrasto: snappy 0,2 s.
    public enum Panel {
        public static let duration: Double = 0.3
        public static let reducedDuration: Double = 0.2
        public static let dragReturnDuration: Double = 0.2
    }
    /// Toast entra deslizando 16 pt com ease-out em 0,25 s (com "reduzir movimento", ease-in-out de 0,2 s). Fica 4 s sem ação, 6 s com ação e 10 s com VoiceOver.
    public enum Toast {
        public static let enterDuration: Double = 0.25
        public static let curve = "easeOut"
        public static let slide: Double = 16
        public static let reducedDuration: Double = 0.2
        public enum Visible {
            public static let withoutAction: Double = 4
            public static let withAction: Double = 6
            public static let voiceOver: Double = 10
        }
    }
    /// Pressionado e desabilitado (opacidade).
    public enum Interaction {
        public static let pressedOpacity: Double = 0.7
        public static let disabledOpacity: Double = 0.5
    }
    /// Momentos do app (vacina feita, tudo em dia, Plus ativado…). Curvas: settle é a "mola" sem rebote (sai rápido e assenta devagar) e bounce é a "mola com rebote" (passa do valor e volta), em motion.curve. Com "reduzir movimento", o estado final aparece com um fade ease-in-out de reducedFade. O coração da dupla pulsa 1 → pulse.scale → 1 a cada pulse.duration (ease-in-out em cada metade) e para com "reduzir movimento". O cão e o gato da dupla respiram: sobem breathe.rise pt e voltam a cada breathe.duration (ease-in-out em cada metade), o gato breathe.offset depois do cão; são breathe.cycles ciclos por aparição da tela, depois cada camada termina o ciclo e para. Com "reduzir movimento", ficam parados.
    /// Confete dos momentos bons (quadro AnVacinaFeita): pieces peças em leque, no sentido horário a partir de cima, que saem do centro do elemento principal e vão até destinations (pt, a partir do centro). A peça i gira i × rotationStep graus no caminho e alterna bolinha (as pares) e retângulo (as ímpares); posição, giro e opacidade (1 → 0) seguem a curva motion.curve.flight. As cores, na ordem: accent, caramelo, checkLine, confettiRose, confettiLilac e confettiSand. Com "reduzir movimento", sem confete.
    public enum Moment {
        public static let reducedFade: Double = 0.2
        public enum Pulse {
            public static let duration: Double = 1.6
            public static let scale: Double = 1.14
        }
        public enum Breathe {
            public static let duration: Double = 2.4
            public static let rise: Double = 4
            public static let offset: Double = 1.2
            public static let cycles: Double = 3
        }
        public enum Confetti {
            public static let pieces: Double = 12
            public static let roundSide: Double = 10
            public enum Rectangle {
                public static let width: Double = 8
                public static let height: Double = 14
                public static let radius: Double = 2
            }
            public static let rotationStep: Double = 47
            public static let destinations: [[Double]] = [[0, -76], [85, -58], [147, -8], [170, 60], [147, 128], [85, 178], [0, 196], [-85, 178], [-147, 128], [-170, 60], [-147, -8], [-85, -58]]
        }
    }
}
