# Estudo: identidade do RelayVoid no filme (3 temas a partir do logo)

- **Fonte:** pedido do usuário com o logo do RelayVoid (balão de conversa em traço branco sobre preto), sobre o filme do estudo 8.
- **Data:** 2026-12-11
- **Projeto:** `/home/user/relayvoid-maxx/film/` (`base.html`, `build.sh`, `v1-cobalto.html`, `v2-por-do-sol.html`, `v3-lilas-pop.html`).

## 1. O logo como sistema do filme
O logo é um balão de conversa vazio. Cada uso no filme tem um sentido:
- **Balão vazio:** mensagem sem resposta (o anel do começo; os balões que voam quando o cliente vai embora).
- **Cartões:** têm o desenho do logo (mesmos cantos, mesmo rabicho). Assim o filme todo "fala" na língua da marca.
- **Virada:** a pergunta "E o que resolve?" fica dentro do balão. O balão se esvazia e vira o logo do RelayVoid. A resposta é a marca.
- **"Sozinho":** o balão se desenha em volta da palavra, pelo próprio traço.
- **Fim:** o logo ao lado do nome, no lugar do endereço do site.

Teste usado: tapar o logo. Sem o balão, a virada e o anel perdem o sentido. Ou seja, a ideia pertence à marca.

## 2. Como vetorizar um logo de traço (sem ferramenta de vetor)
1. Medir no PNG a espessura do traço (aqui, cerca de 51 px) e as retas principais.
2. Escrever o caminho SVG com raios de canto como variáveis.
3. Testar vários raios: renderizar no Chrome, comparar com o PNG e medir a sobreposição (IoU).
4. Ficar com o melhor. Aqui: 97,8 %, com canto de cima 68, canto de baixo 50, junção do rabicho 22 e ponta 19.

Caminho final (viewBox "306 336 642 614", traço 51, junção redonda):
`M331.5 429.5 A68 68 0 0 1 399.5 361.5 H854 A68 68 0 0 1 922 429.5 V784.5 A50 50 0 0 1 872 834.5 H456.61 Q447.5 834.5 441.06 840.94 L363.94 918.06 A19 19 0 0 1 331.5 904.63 Z`

Balão de qualquer tamanho com as mesmas proporções (altura h do corpo):
- canto de cima 0,144·h; canto de baixo 0,106·h;
- rabicho de 0,245·h, a 45°;
- junção do rabicho 0,19 do rabicho; ponta 0,164 do rabicho.

## 3. Um arquivo, três identidades
- Um único `base.html` com `<html data-theme="v1|v2|v3">`.
- Cada tema define variáveis CSS: fundos, cor de texto, destaque, cor da perda, brilho ou sombra dura, fontes e materiais.
- O JavaScript lê as mesmas variáveis para as cores animadas.
- `build.sh` gera os 3 arquivos mudando só o `data-theme`.
- Vantagem: tempos, voz e som são idênticos. O usuário compara só a identidade.

| | Cobalto | Pôr do sol | Lilás Pop |
|---|---|---|---|
| Ideia visual | traço fino do logo, luz branca | vidro e brilho quente, letra serifada | chapado: contorno grosso e sombra dura |
| Destaque | branco com halo azul | dourado | amarelo |
| Perda | coral | ardósia fria (o cliente "esfria") | vermelho |

Regra que ajudou: uma cor de destaque com um sentido só ("respondido") e outra só para a perda.

## 4. Curvas: um movimento atravessando o corte
Para o balão virar o logo sem tranco, o movimento começa antes do corte e termina depois, com a mesma velocidade dos dois lados:
- antes do corte: aceleração `a·(u/uc)^p`;
- depois do corte: freada exponencial `a + (1 − a)·(1 − e^(−k·v))/(1 − e^(−k))`;
- `a = (K/(1−uc)) / (p/uc + K/(1−uc))`, com `K = k/(1 − e^(−k))`. Isso iguala as velocidades no corte.
- Usado: uc = 5/32 (5 quadros antes do corte, 27 depois), p = 2,2, k = 3. Cerca de 21 % do movimento acontece antes do corte.

## 5. Varredura de trancos (como achar curvas ruins)
- Amostrar cada canal de movimento (escala, posição, giro) a 120 fps pelo próprio filme (seek exato).
- Marcar onde a velocidade muda muito de um passo para o outro dentro do mesmo plano.
- Separar o que é de propósito (batidas, cliques, entradas que começam rápidas) do que é defeito (arranque seco no meio do plano).
- Resultado aqui: 7 arranques secos corrigidos. Empurrões de câmera passaram a acelerar até o corte. Duas curvas emendadas passaram a ter a mesma velocidade na emenda.

## 6. Armadilhas encontradas
- **GSAP e sombra de texto:** números com zero no fim ("18.0px") ou cor com alfa 1 (que o navegador escreve como `rgb()`) fazem a sombra pular em vez de animar. Usar números sem zeros no fim e alfa no máximo 0,99.
- **SVG:** `fill="var(--cor)"` em atributo não é confiável. Usar `style="fill:var(--cor)"`.
- **Desfoque herdado:** a variável CSS do desfoque passa do pai para o filho. Um texto dentro de um cartão desfocado precisa de `--b:0px` próprio.
- **Portão G3 (pausa final):** letra fina (serifada) quase não muda a imagem quando a câmera se move devagar. O medidor achou 3,5 s de "quadro parado".
  - Primeira correção: "grátis" crescendo 8 % e a câmera recuando até 0,94. Passou no rascunho, mas reprovou no render final no Pôr do sol (3,50 s) e no Lilás Pop (1,70 s).
  - Correção final: "grátis" cresce 10 % e a câmera recua até 0,86, junto com a última sílaba. Resultado a 30 fps: 1,10 s, 1,23 s e 1,17 s (passa; o limite é 0,6 a 1,4 s).
  - Lição: medir o gesto final no render final, não só no rascunho. Antes de renderizar tudo, conferir a diferença entre quadros do fim (o limite é 0,35/255 por quadro, a 30 fps).
- **Emendar o fim sem renderizar tudo de novo:** se só o fim mudou, renderize a partir de um quadro-chave do vídeo antigo e emende.
  - Ache um quadro-chave (IDR) antes da primeira mudança. Aqui: 32,85 s, o quadro 3942 a 120 fps.
  - Confira que nenhum pacote antes dele aparece depois dele na tela.
  - Corte a parte antiga pelos primeiros 3942 pacotes, sem recodificar (`-frames:v 3942 -c copy`). Cortar por tempo (`-t` ou `outpoint`) pode levar quadros a mais, por causa da ordem dos quadros B.
  - Emende com o concat do ffmpeg (`-c copy`).
  - Prove com o md5 de cada quadro: o vídeo emendado tem que ser igual a parte antiga + parte nova. Aqui deu 4224 de 4224 nas três versões.
  - Economia: 282 quadros em vez de 4224, cerca de 2 minutos em vez de 40.
- **Tema chapado:** escurecer os balões do fundo pela profundidade deixa o amarelo com cor de oliva. No tema chapado, escurecer bem menos.
