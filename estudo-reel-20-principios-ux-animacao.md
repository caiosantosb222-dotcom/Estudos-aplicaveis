# Estudo 11: reel "20 princípios de UX e animação em menos de 30 segundos"

- **Fonte:** reel do Instagram `DfphRvFBx54` (31,5 s, 1080×1920, 60 fps, com áudio). Enviado pelo usuário em 2026-12-11.
- **Data:** 2026-12-11
- **Como foi estudado:** baixei o arquivo, vi 63 quadros (2 por segundo) e 120 recortes do painel de demonstração (6 por princípio). A fala saiu de transcrição local (faster-whisper); o Gemini estava fora do ar (erro 503 duas vezes). O que está escrito aqui vem dos quadros e da fala. Números de duração só entram quando aparecem na tela.

## Estrutura do vídeo (31,5 s)
| Tempo | O que acontece |
|---|---|
| 0,0–26,9 s | Uma pessoa fala para a câmera, enquanto 20 princípios passam ao ritmo da fala, cerca de 1,3 s cada. |
| 26,9–31,5 s | Sem demonstração. Aparece "Comment 'motion'" e a fala termina com a oferta: mandar a skill que ensina o Claude a fazer tudo isso. |

**Camadas na tela (de cima para baixo):**
1. Título fixo: "20 Principles of UX & Animation (in under 30 seconds)".
2. Lista numerada de 1 a 20 em duas colunas. O item atual aparece em laranja, e os anteriores ficam em branco. A lista vai se preenchendo conforme ele fala.
3. Pessoa no centro (câmera frontal, quarto, luz natural).
4. Cronômetro vermelho de LED (estilo relógio digital) à esquerda. Começa em 00:23 e para em 26,89 quando a fala acaba. Funciona como prova de "em menos de 30 segundos".
5. Barra preta com a frase do princípio atual ("Things squish on impact to show weight") logo acima do painel.
6. Painel branco com duas demonstrações lado a lado: **Before** (esquerda) e **After** (direita), cada uma com um subtítulo cinza ("Rigid" / "Squash & stretch").

**O vídeo é a prova da tese.** A pessoa fala de 20 conceitos em 27 s, e cada um aparece como uma animação mínima, com as mesmas regras do que está ensinando.

## Fala (transcrição)
"Squash and stretch. Anticipation wind-up. Staging the focus. Pose to pose. Follow through. Slow in, slow out. Moving in arcs. Secondary action. Snappy timing. Exaggerated feedback. Solid drawing in 3D. Overall appeal. Fitts's law. Bigger hit areas. Hick's law. Miller's law. Doherty threshold. Postel's law. Jakob's law. Frequency of use. Comment 'motion' and I will send you the skill that teaches Claude to do all of this."

A fala é só a lista, sem explicação. A explicação vem do painel.

## Os 20 painéis (Before → After)
| # | Princípio | Before | After |
|---|---|---|---|
| 1 | Squash & stretch | Ícone laranja cai e pousa rígido sobre a barra de ícones | Cai esticado, achata ao bater (o círculo interno vira elipse) e volta |
| 2 | Anticipation | Avião de papel parte direto, com listras de velocidade | Recua antes de disparar (o "wind-up") e depois voa |
| 3 | Staging | 4 cartões iguais, todos competindo | Um cartão sobe em destaque com sombra e os outros ficam borrados e apagados |
| 4 | Pose to pose | Só início e fim | Quadrado laranja com 3 poses (início, pose-chave, fim) sobre uma linha do tempo 0 / 250 / 500 ms. O quadrado deixa um rastro de cópias que somem |
| 5 | Follow through | O cartão "Payment received" para como um bloco | O cartão para e o conteúdo (ícone e texto) assenta depois |
| 6 | Slow in, slow out | Bolinha linear: cópias com o mesmo espaço entre elas ("same speed the whole way") | Bolinha ease-in-out: cópias juntas no começo e no fim, abertas no meio ("slow, fast, slow") |
| 7 | Arcs | Carrinho de compras: o item vai em linha reta | O item sobe em arco, com trilha pontilhada. O carrinho recebe um contador laranja "1" |
| 8 | Secondary action | Botão "Save" vira "Saved" só com o check | O check vem junto de um anel e faíscas laranja que se espalham e somem |
| 9 | Snappy timing | Dica "Notifications" aparece em 500 ms (mostrador mono em ms) | Mesma dica em 150 ms |
| 10 | Exaggerated feedback | Erro de senha sutil | Campo com contorno vermelho forte e glow, mais a mensagem "Wrong password" |
| 11 | Solid drawing in 3D | Cartão de crédito plano (`perspective: none`) | O mesmo cartão com `perspective: 700px`: gira em Y mostrando o verso (tarja e CVV) |
| 12 | Overall appeal | Botão "Download" cinza, simples, vira "Downloading..." | Botão preto com ícone, vira círculo com anel de progresso laranja |
| 13 | Fitts's law | Botão X pequeno e longe, 67 ms a 667 ms de cursor percorrendo | Botão "Close" grande perto do cursor: chega a 330 ms e para |
| 14 | Bigger hit areas | Coração 24×24 ("missed" em vermelho) | Coração 44×44 com a área tracejada laranja: o clique acerta e enche de vermelho |
| 15 | Hick's law | Grade com 16 opções, cursor busca (597 ms) | 4 opções grandes, cursor acha (280 ms) |
| 16 | Miller's law | Número do cartão e telefone sem separação | Em blocos com fundo em destaque: `4532 0151 1283 0366`, `415 555 0132` |
| 17 | Doherty threshold | Botão fica girando 2.000 ms, barra de tempo vermelha passando de 400 ms | Em 100 ms já vira "✓ Saved". A barra fica curta |
| 18 | Postel's law | Campo de data estrito: "15 jan 2026" gera erro vermelho "Use the format YYYY-MM-DD" | O mesmo texto vira "Thursday, 15 January 2026" com check verde |
| 19 | Jakob's law | Layout novo: carrinho embaixo e "shop" no canto, cursor se perde (aparece "?") | Layout familiar: carrinho no canto superior com contador |
| 20 | Frequency of use | Menu de comandos anima a seleção toda vez | A seleção é instantânea (o que se usa muito não deve animar) |

## Detalhes de execução que valem copiar
1. **Painel Before/After sempre igual.** Mesma moldura, mesmo cursor, mesmo gatilho. Só muda o princípio. O olho compara sem esforço.
2. **Números na tela como prova.** Mostradores em fonte mono (0 ms, 150 ms, 2.000 ms, "hit area 44 × 44", "perspective: 700px"). A regra vira uma medida que se enxerga.
3. **Rastro de cópias** (várias cópias do objeto que somem) para mostrar velocidade e espaçamento sem texto. Mostra o princípio 6 e o 4.
4. **Cursor como ator.** O cursor entra, clica e sai de verdade. Quando o princípio é de tempo, o mostrador de ms corre junto.
5. **Cada demonstração dura cerca de 1,3 s e se repete dentro do próprio tempo.** O espectador vê o antes e o depois acontecendo ao mesmo tempo.
6. **Paleta mínima:** fundo cinza-claro, cartões brancos, um laranja de destaque, pastéis (pêssego, azul, verde-sálvia) só nos objetos, preto nos botões, vermelho só para erro, verde só para sucesso.
7. **A frase de cada princípio fica numa barra preta** (fundo preto, texto branco, canto reto) sobre o painel. É a única "legenda" além da lista.
8. **Fecha com o gancho de comentário** ("Comment 'motion'"), sobre a pessoa sem painel, com legenda palavra por palavra grande no centro.

## O que aproveitar no RelayVoid
Ver o registro em `estudos-aplicaveis-em-potencial.md`, estudo 11.

## Resultados
(preencher quando algo disso for aplicado)
