# Estudo 10: abertura fluida de 4 s (anel 3D, cartão e grade)

- **Fonte:** primeiros 4 s do anúncio da squad.com (referência do estudo 8) e a crítica do usuário ao filme do estudo 9: "muito dura", "a da referência é impecável". Pedido: refazer só a primeira cena, o mais fluida possível, com desfoque em cada quadrado que se mexe.
- **Data:** 2026-12-11
- **Projeto:** `/home/user/relayvoid-maxx/film/abertura/`
  - `abertura.html`: a cena (1 arquivo, 3 temas por `data-theme`).
  - `render_exposure.mjs`: renderizador com exposição longa. Cópia no repositório de estudos: `ferramentas/render_exposure.mjs` (usa o `_cdp.mjs` do motionmaxxing para abrir o Chrome).
  - `final/render.sh` e `final/finish.sh`: render, som, comparativo e portões.

## Por que a versão anterior parecia dura
1. **Desfoque curto demais.** Obturador de 360° a 120 fps = exposição de 1/120 s. Visto a 60 ou 30 fps, o movimento rápido vira "degraus" (estrobo).
   - Medido na referência: o borrão dos quadrados equivale a uma exposição de cerca de 1/48 s a 1/27 s (borrão ÷ velocidade medida).
2. **Trechos quase parados seguidos de arranques secos.**
3. **Anel errado.** Usei uma inclinação fixa de 75°. Na referência, o anel chega muito inclinado (quadrados perto grandes, longe pequenos), gira o lado próximo em volta e fica de frente por volta de 0,9 s.
4. **Material errado.** Balões em traço fino, em vez de quadrados de vidro com ícone cheio.

## O que foi medido (quadro a quadro, 23,976 fps)
- **Giro (horário):**
  - ω = 35 + 101·e^(−(t−0,334)/0,449) °/s;
  - a partir de 1,38 s, + 373,5·(t−1,38)^1,5;
  - a partir de 1,95 s, + 2600·(t−1,95)^1,5 (o "chicote" antes do corte).
  - Medido no fim: 190, 237, 286, 319 e 457 °/s em 1,94, 1,98, 2,02, 2,06 e 2,11 s.
- **Raio:**
  - 549 px em 0,29 s, assentando em 461 px (τ = 0,269 s);
  - empurrão da câmera: 1 + 0,678·(t−1,1)^2,95 + 3·(t−1,95)^1,6;
  - o raio chega a 1,96× no corte.
- **Centro:** de (446, 918) para (525, 960), τ = 0,27 s.
- **Inclinação:** cerca de 55° em 0,29 s, que despenca para cerca de 18° em 0,42 s, balança perto de 15° até 0,67 s e zera em cerca de 1,2 s. O lado próximo gira no sentido horário: esquerda (0,21 s), alto (0,33 s), direita (0,42 s), baixo (0,5 s), alto-esquerda (0,67 s).
- **Título:** centro, giro e escala ponto a ponto (sobe rápido, flutua, gira de −7,6° a +1,2°). As linhas saem em ordem: a palavra grande em 0,92–1,10 s, a segunda linha em 1,06–1,18 s e a primeira em 1,12–1,24 s.
- **Cartão:**
  - nasce da palavra pequena no fim do anel, com 0,29 da largura;
  - cresce 0,43, 0,56, 0,64, 0,72, 0,80, 0,86, 0,91 e 0,95 do tamanho final entre 2,17 e 2,46 s, chegando a 1,0 em 2,54 s;
  - a palavra grande bate vindo da direita: 0,29 W fora em 2,40 s, 0,18 W em 2,417 s, 0,06 W em 2,459 s e 0,008 W em 2,50 s.
- **Grade:**
  - câmera recua de 1,29× para 0,80×;
  - o rótulo sobe de 0,82 H para 0,70 H e não escala com a câmera;
  - os quadrados vizinhos aparecem fracos e fora de ordem (cantos de cima primeiro).

## Técnicas que funcionaram
1. **Anel 3D com quadrados sempre de frente ("billboards").**
   - Cada quadrado está a um ângulo φ = θ(t) + 45°·k no plano do anel.
   - O plano inclina α na direção n. A distância ao longo de n encurta por cos α e ganha profundidade z = (u·n)·sen α.
   - Escala = 1 / (1/empurrão − z/P), com P = 1100.
   - Ordem de desenho por z.
   - Desfoque de foco: fraco para quem chega perto, forte para quem vai longe.
2. **Curvas por chaves medidas, com spline monotônica (Fritsch–Butland).** Passa por todos os pontos medidos, sem ultrapassar e sem quinas. Cada canal (x, y, giro, escala, desfoque) é uma função pura do tempo.
3. **Exposição longa de verdade (`render_exposure.mjs`).**
   - Amostra a página 960 vezes por segundo.
   - Cada quadro é a média de 24 amostras centradas nele: 1/40 s, como o obturador de filme da referência.
   - Captura em JPEG (qualidade 94): cerca de 5× mais rápido que PNG, e a média de 24 amostras some com os artefatos.
   - A página recebe a taxa de amostragem (`window.__sampleRate`). Cada quadrado calcula a própria velocidade (diferença de posição e escala em ±1/960 s) e ganha um desfoque de 0,55 × o passo entre amostras, no máximo 14 px. Isso preenche o vão entre as cópias.
   - As janelas se sobrepõem, então uma passada gera 120, 60 e 30 fps com o mesmo borrão.
   - O `render.mjs` do motionmaxxing limita o obturador a 360° (exposição ≤ 1 quadro), por isso precisei de um renderizador próprio.
4. **Flash de luz "negativo" sem estragar a cor.**
   - A referência mostra a cena invertida sob o flash (texto escuro em fundo claro).
   - `mix-blend-mode: difference` inverte também o matiz: o azul vira amarelo sujo.
   - Use `backdrop-filter: invert(1) hue-rotate(180deg)`: inverte a luz e mantém o matiz. Por cima vai a cor do flash do tema, com 30 % de opacidade.
5. **Continuidade no corte.**
   - O cartão nasce em volta da palavra pequena ("e o") no último quadro do anel.
   - No flash, o cartão abre girando no eixo vertical (de −58° a −7°). Isso dá o borrão lateral da referência.

## Armadilhas
- O `render.mjs` precisa de `data-composition-id="main"`, `data-width` e `data-height` no elemento principal. Sem isso, renderiza em 1920×1080 e espreme o quadro.
- O desfoque de foco forte no quadrado mais próximo vira uma mancha branca (brilho + borrão). Limite o brilho a 1,0 e use um desfoque fraco para quem está perto.
- O "pill" que vira cartão estava errado: na referência, o cartão já tem forma de cartão e só cresce.
- **Exposição longa com poucas amostras vira "pente".**
  - A 480 amostras/s, um quadrado que anda 10 px por amostra deixa 12 cópias nítidas em vez de um rastro (visível em 0,3 s, quando a inclinação despenca).
  - Fica pior em temas de borda dura (Lilás Pop).
  - Correção: dobrar a amostragem (960/s) e dar a cada objeto rápido um desfoque do tamanho do seu passo entre amostras.
  - Teste num trecho curto (`--from 0.2 --to 0.5`) antes do render inteiro.

## Resultados
- **Render:**
  - 3 versões × 3.856 amostras (960/s; média de 24 = 1/40 s).
  - Cerca de 15 min para as três em paralelo, com captura em JPEG. A primeira tentativa em PNG fazia cerca de 1,5 amostra/s; em JPEG, de 4 a 7/s.
  - Uma passada gera 120, 60 e 30 fps.
- **Degraus:**
  - A 480/s apareciam até 12 cópias nítidas dos quadrados rápidos em 0,3 s.
  - A 960/s, com o desfoque pela velocidade, o rastro ficou contínuo. Conferido a 120 fps no giro, no chicote, no flash e na batida.
- **Portões (look.py e lint.mjs):**
  - G0, G2 e G5 passam nas três.
  - G3 reprova pelo script porque o vídeo termina em movimento. É de propósito: foi pedido o trecho exato de 4 s.
- **Movimento médio a 30 fps:** 9,9 (Cobalto), 8,4 (Pôr do sol) e 13,7 (Lilás Pop). A faixa humana vai de 4,4 a 9,8; o gancho é agitado de propósito.
- **Comparativo:** `abertura_comparativo_referencia.mp4`, com a referência ao lado da versão Cobalto. Posição do anel, título, cartão, batida, grade e rótulo batem nos mesmos tempos.
- **Opinião do usuário:** (preencher)
