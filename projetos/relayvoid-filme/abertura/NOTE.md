# Abertura de 4 s do RelayVoid: nota

## O que é
Refiz só os primeiros 4 s da referência (squad.com), com o texto e a identidade do RelayVoid, para ser o mais fluido possível.
- **0–2,15 s:** anel 3D de 8 quadrados de vidro com o balão do logo. Entra inclinado, endireita com balanço, gira e acelera até a câmera atravessar o anel. Texto: "Você respondeu tarde." e depois "e o cliente".
- **2,15–3,25 s:** um cartão nasce da palavra "e o", abre girando no flash de luz e cresce. "outro lugar." bate vindo da direita e o cartão balança. Depois o cartão recua para um clarão branco.
- **3,25–4,0 s:** o ícone do app cresce na tela, a câmera recua sobre a grade de conversas esperando e o rótulo sobe ("enquanto" e depois "você responde").

O áudio são os primeiros 4 s da mixagem do filme, com 0,1 s de fade no fim. O corte cai na pausa entre "você" e "responde".

## Como o movimento foi feito
- **Curvas medidas quadro a quadro na referência:**
  - giro do anel, raio e centro;
  - inclinação e direção do lado próximo;
  - posição, giro e escala do título;
  - tamanho do cartão em 9 quadros;
  - batida da palavra;
  - recuo da câmera e subida do rótulo.
  As fórmulas e chaves estão comentadas em `abertura.html`.
- **Spline monotônica entre as chaves:** passa por todos os pontos medidos, sem ultrapassar e sem quinas.
- **Desfoque de movimento com exposição de 1/40 s:**
  - Amostro a cena 960 vezes por segundo e cada quadro é a média de 24 amostras.
  - Todo quadrado, palavra e cartão que se mexe ganha o rastro do tamanho exato do movimento, como no obturador de filme da referência.
  - Cada quadrado do anel também recebe um desfoque do tamanho do seu próprio passo entre duas amostras. Assim o rastro fica contínuo, sem cópias em degrau, mesmo no giro mais rápido.
  - A versão anterior tinha só 1/120 s, por isso "travava".
  - Por cima entram desfoque de foco (quadrados longe ou perto demais) e o borrão lateral da batida.

## Arquivos
- `abertura_v1-cobalto_{120,60,30}fps.mp4`, `abertura_v2-por-do-sol_…`, `abertura_v3-lilas-pop_…`.
  - 60 fps: para o celular.
  - 30 fps: para o Instagram.
- `abertura_comparativo_referencia.mp4`: referência à esquerda, Cobalto à direita, a 60 fps.
- **Para editar:**
  - `abertura.html`: troque `data-theme` para v1, v2 ou v3.
  - `render_exposure.mjs`: o renderizador.
  - `final/render.sh` e `final/finish.sh`.

## O que é real e o que é ilustrativo
- **Real:**
  - o texto (do roteiro aprovado: "Você respondeu tarde, e o cliente comprou em outro lugar. Enquanto você responde…");
  - o balão do logo do RelayVoid;
  - as cores dos 3 temas.
- **Ilustrativo:** os quadrados da grade (conversas esperando), sem nome nem número.

## Portões (look.py nos arquivos de 30 fps; lint.mjs na página)
- **G0 (render existe):** passa nas três. 4,00 s, com áudio.
- **G2 (sem quadro vazio):** passa nas três. No Pôr do sol, uma queda curta em 3,23 s (o clarão branco) foi ignorada pelo script.
- **G3 (pausa final):** reprova pelo script nas três.
  - Pausa final: 0,00 s ("termina em movimento").
  - Último plano: 46 % do filme (Cobalto e Pôr do sol) e 95 % (Lilás Pop, porque o detector não vê o corte escondido pelo flash).
  - Mantido de propósito: o pedido foi exatamente os 4 s iniciais. A referência também está em movimento aos 4 s e não tem cartão final.
- **G5 (sem elementos de página):** passa.
- **G1 e G4 (no olho, nas folhas de contato):**
  - O texto tem mais de 0,04 da altura.
  - Há um herói por quadro: o anel com o título, depois o cartão, depois o ícone com o rótulo.
- **Movimento médio:** 9,9 (Cobalto), 8,4 (Pôr do sol) e 13,7 (Lilás Pop), numa escala de 0 a 255 por quadro.
  - A faixa de filmes feitos por pessoas vai de 4,4 a 9,8.
  - Cobalto e Lilás Pop ficam acima. É o gancho, o trecho mais agitado da referência também.
- **Rastro sem degraus:** conferido a 120 fps em 0,30, 0,333, 2,10, 2,20 e 2,41 s (giro mais rápido, chicote, flash e batida). O rastro é contínuo, sem cópias.
- **Render:** 3.856 amostras por versão, cerca de 15 min para as três em paralelo.

## O que se vê (Cobalto, 60 fps)
| Tempo | Quadro |
|---|---|
| 0,06 s | Flash claro e invertido, com o título e os quadrados escuros. |
| 0,30–0,33 s | Anel inclinado de quadrados de vidro azul com o balão branco. Os quadrados rápidos deixam rastro. Título branco "Você respondeu tarde.". |
| 0,60–1,00 s | O anel endireita e gira em volta do título. "tarde." começa a sair. |
| 1,50 s | "e o cliente" no centro do anel. |
| 1,98–2,10 s | Chicote: os quadrados crescem, borram e saem pelos cantos. "e o" vira o cartão. |
| 2,20 s | Flash: o cartão abre girando. |
| 2,41 s | "outro lugar." bate vindo da direita, com borrão lateral, no cartão de vidro. O fundo é escuro com brilho vermelho. |
| 2,80–3,10 s | O cartão balança, perde a cor e recua. |
| 3,30 s | Clarão branco, o ícone do app e o rótulo subindo, borrado. |
| 3,60–3,95 s | Grade de conversas esperando em volta do ícone. O rótulo passa de "enquanto" para "você responde". |

## O que ainda melhoraria
- O "mais." da referência tem um brilho branco quente. O "tarde." aqui é branco limpo.
- Conferi por amostras de quadros e pelo comparativo. Quem decide se ficou fluido é você.
