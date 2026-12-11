# Filme completo RelayVoid, mundo azul (35,2 s, 9:16)

## A ideia
O anúncio da squad.com refeito com o RelayVoid: o mesmo movimento, medido quadro a quadro, num mundo só (azul-marinho com luz cobalto e ciano; cenas claras em azul-gelo). A marca entra por um objeto: o balão "E o que resolve?" voa para a lente e vira o balão do RelayVoid, que digita.

Por quê: o usuário aprovou a fluidez da abertura de 4 s (exposição de 1/40 s) e pediu o filme inteiro assim. A avaliação externa (estudo 12) pediu um mundo só, a conversa mostrada e a lista como interface.

## Cenas e o que cada uma compra
| Cena | Tempo | Narração | Compra |
|---|---|---|---|
| A | 0–2,15 | Você respondeu tarde, e o cliente | gancho: "isso é comigo" |
| A3 | 2,15–3,25 | comprou em outro lugar. | a perda (única luz vermelha junto com C) |
| B | 3,25–5,38 | Enquanto você responde as mesmas perguntas | a dor: os balões viram as perguntas reais |
| C | 5,38–7,49 | tem cliente indo embora. | a perda mostrada (cliente gira e sai) |
| D | 7,49–8,51 | E o que resolve? | a virada |
| E | 8,51–11,39 | Um assistente que responde por você | a marca (o balão digita) |
| F | 11,39–12,97 | no WhatsApp do seu negócio. | onde funciona |
| G | 12,97–18,27 | Responde na hora, entende o cliente, passa preço e horário, não inventa e chama você. | prova: lista que vira painel com checks |
| H | 18,27–19,31 | Sozinho, | autonomia |
| I | 19,31–20,98 | vinte e quatro horas por dia, | disponibilidade (ponteiros andam) |
| J | 20,98–22,52 | sem trocar | facilidade |
| K | 22,52–23,23 | de número. | facilidade |
| L/M | 23,23–26,78 | Por noventa e sete reais por mês, e cancela quando quiser. | oferta sem risco (R$ 97 entra direto, sem contar) |
| N/O | 26,78–29,57 | Menos cliente esperando, mais cliente atendido | resultado (barras sem números) |
| P | 29,57–30,78 | e sua equipe atende junto. | equipe |
| Q | 30,78–35,20 | Clique em Saiba mais e teste o primeiro mês grátis. | chamada final |

## Real e ilustrativo
- **Real:** todo o texto (roteiro aprovado), R$ 97 por mês, primeiro mês grátis, 24 h, número continua o mesmo, equipe no mesmo número, não inventa e chama você, o balão do logo.
- **Ilustrativo:** a grade de conversas e as perguntas (horário, preço, entrega, endereço: as dores reais da lista do produto), o ícone do cliente, as barras (sem números).
- Nada gerado por IA de imagem. Voz e mixagem: as aprovadas (`film/audio/mix.wav`).

## Conferência com a referência (quadro a quadro, 24 q/s)
- Comparei o filme a cada 0,5 s com a referência e, nas passagens, quadro a quadro (`tools/rows.py`, referência em cima e o nosso embaixo).
- **Correções desta rodada:**
  - **Passagens curtas (7,5 s, 13,0 s, 19,3 s, 22,5 s, 23,2 s, 30,8 s):** a referência faz corte → mosaico do quadro NOVO (1 q) → o quadro novo chega desfocado e brilhando (1 q) → flash de 1 q (negativo quando vem do escuro; queda escura quando vem do claro) → meio quadro → limpo. Antes eu fazia o mosaico no quadro velho e um flash longo de 4 q. Agora segue a medida.
  - **Lista (G):** cada item chega aceso e esfria para branco em 4 a 9 q (antes, 0,5 a 1 s). Letra 12 % maior e bloco no centro, como na referência.
  - **24h:** 25 % maior, do tamanho da referência.
  - **Barras (O):** depois do chicote o chão inclina até 12,8° e as palavras até 5,4°, medidos na referência. Antes ficava tudo reto.
  - **Preço e cartão:** desceram 110 px para o centro (a referência fica em 0,49 da altura).
  - **Painel da lista (17,6–18,3 s):** antes encolhia para 0,74 e o texto ficava com 0,033 da altura. Agora o texto fica em 0,040 da altura (85 px × 0,91) e o painel tem a altura do da referência (0,27 a 0,64 da altura).
  - **Cartão "Cancela quando" (25,2 s):** a linha já vem impressa no cartão quando ele vira, como na referência. Antes o cartão ficava vazio por 0,5 s.
  - **"Sem trocar" (21,0–21,9 s):** a imagem ficava parada 0,7 s. Agora a luz do fundo anda até 21,9 s; as palavras e o círculo seguem iguais.
- **Diferenças de propósito:**
  - O tempo das palavras segue a nossa narração (0 a 4 q antes da fala), não a da referência.
  - Em 8,4 s o balão voa para a lente e vira a marca; na referência o cartão fica parado até o corte.
  - Sem contagem no preço; cores do mundo azul.

## Portões
Números do `look.py` no 30 q/s final (`final/relayvoid_azul_30fps.mp4`, saída em `look-final/`) e do `lint.mjs` em `filme.html`:
- **G0 render existe: PASS.** 35,20 s (o plano era 35,20 s), 1056 quadros, com áudio. O 120 q/s tem 4224 quadros e o 60 q/s, 2112; os três têm 35,200 s.
- **G1 prova legível (no olho):** o texto da lista e do painel fica em 0,040 da altura ou mais (85 px × 0,92 na lista e 85 px × 0,91 no painel). O painel ocupa 0,87 da largura, como o da referência (0,85). Abaixo de 0,04 ficam só as perguntas nos balões (62 px = 0,032), que são texto de apoio.
- **G2 sem quadro vazio: PASS.** Nenhuma sequência de mais de 3 quadros lisos; 1 queda curta ignorada em 18,27 s (o clarão da passagem).
- **G3 final curto: PASS.** Pausa final de 1,20 s (entre 0,6 e 1,4 s); último plano de 30,80 a 35,20 s = 4,40 s = 13 % do filme (máximo 25 %).
- **G4 um destaque por quadro (no olho):** os 16 quadros da folha têm um destaque cada (frases abaixo).
- **G5 sem enfeite de página: PASS.** Um aviso D1 em 12,22 s: "do seu / negócio.", uma frase partida à esquerda por menos de 1,2 s, como na referência. Mantido.
- **Movimento:** variação média de 6,0/255 entre quadros (filmes feitos por pessoas: 4,4 a 9,8).
- **Trecho parado:** só a pausa final (34,03–35,20 s). Os 0,7 s parados em "Sem trocar" sumiram.
- **Som:** −14,3 LUFS, LRA 5,6 LU, pico real −1,3 dBFS, som em 100 % do filme. 5 de 16 cortes caem a ±80 ms de um ataque de som (31 %; profissionais ~35 %).
- **Emendas dos trechos (120 q/s):** a diferença entre quadros na junção fica no nível dos vizinhos (8,8 s: 1,40 contra 1,30 a 1,33; 17,6 s: 1,36 contra 1,08 a 1,35; nas outras, abaixo de 0,4/255).

## Quadros da folha (uma frase cada)
Folha: `look-final/sheet.jpg` (16 quadros do 30 q/s final).
- **1,1 s:** anel de quadrados girando no azul, "Você respondeu" no centro e "tarde" chegando. Herói: a frase.
- **3,3 s:** clarão azul-gelo com o quadrado do app e a pílula "enquanto". Herói: a pílula.
- **5,5 s:** o cliente em cinza sob o clarão da passagem, "tem cliente" surgindo em cima. Herói: o cliente.
- **7,7 s:** balão branco "E o que" chegando ao centro. Herói: o balão.
- **9,9 s:** o balão do RelayVoid digitando, "que responde". Herói: o balão da marca.
- **12,1 s:** o quadrado do app com "no WhatsApp / do seu negócio.". Herói: a frase.
- **14,3 s:** dois itens da lista, o segundo aceso. Herói: o item aceso.
- **16,5 s:** três itens. Herói: o item novo.
- **18,7 s:** a cápsula "Sozinho". Herói: a palavra.
- **20,9 s:** o relógio com "24h por dia" e os ponteiros andando. Herói: "24h".
- **23,1 s:** o anel grande com "de número.". Herói: a frase.
- **25,3 s:** o cartão de vidro com "Cancela quando". Herói: a frase.
- **27,5 s:** o quadrado pequeno com "Menos cliente". Herói: a frase.
- **29,7 s:** clarão azul-claro com uma pessoa da equipe. Herói: a pessoa.
- **31,9 s:** RelayVoid, "Primeiro mês grátis." e "Saiba mais" com a onda. Herói: o botão.
- **34,1 s:** o mesmo quadro final, parado. Herói: o botão.
- Nenhum quadro parece um slide: todos têm chão com luz e um só destaque.

## O que eu ainda melhoraria
- O primeiro item da lista (13,0 s) brilha menos que o da referência.
- As perguntas nos balões (3,3–5,4 s) têm 62 px (0,032 da altura). Dá para ler, mas estão abaixo de 0,04. São texto de apoio: o destaque é a frase falada.
- Em 5,0 s, na troca rápida de palavras, a exposição longa mostra as duas palavras juntas por 1 a 2 quadros.
- Só 5 de 16 cortes caem a ±80 ms de um som. Os cortes seguem a referência e a narração é a nossa.
