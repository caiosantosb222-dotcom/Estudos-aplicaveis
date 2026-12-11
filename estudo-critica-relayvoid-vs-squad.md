# Estudo 12: avaliação externa do filme do RelayVoid comparado ao da Squad

- **Fonte:** avaliação colada pelo usuário em 2026-12-11. Compara o filme azul do RelayVoid (estudo 9, versão Cobalto, 35,2 s) com o anúncio da Squad (estudo 8, fundo verde, 36,7 s). Tem duas partes: uma análise geral e uma análise segundo a segundo.
- **Data:** 2026-12-11
- **Arquivos avaliados:**
  - `/home/user/relayvoid-maxx/film/v1-cobalto_120fps.mp4`, conferido: 35,2 s e 3,42 Mbps, como a avaliação diz.
  - A referência da Squad, enviada pelo usuário.

## O que a avaliação diz (resumo)
1. **Direção de arte:** a Squad tem um mundo só (fundo escuro, verde como luz, partículas, profundidade). O RelayVoid alterna azul forte, branco estourado e cinza, e parece uma sequência de cartões animados.
2. **Narrativa:** o RelayVoid fala do problema ("tem cliente indo embora"), mas não mostra. Falta uma conversa de WhatsApp real no centro da história: cliente pergunta, RelayVoid responde, equipe assume.
3. **Tipografia:** blocos de frase com o mesmo peso. A Squad dá a cada palavra importante a própria cena ("24h" como protagonista).
4. **Movimento:** o RelayVoid usa demais entrada por opacidade e desfoque. A Squad usa escala, posição, entrada em sequência, movimento secundário (partículas e luz continuam vivas) e transições em que um objeto vira o próximo.
5. **Trecho mais fraco: 12–18 s.** Mesmo fundo azul, mesmo enquadramento, as frases só vão se somando. A Squad transforma a lista numa interface construída na frente do espectador, com os checks entrando um a um.
6. **Relógio de 24 h:** no RelayVoid, ele aparece e fica parado. Na Squad, o ponteiro anda (movimento motivado: o objeto se comporta como ele é).
7. **Preço:** por volta de 24 s, aparece um preço errado por um instante.
8. **Marca entre 9 e 11,25 s:** fica parada tempo demais.
9. **Técnica:** o RelayVoid tem mais resolução, bitrate e fps, e mesmo assim parece menos profissional. "Resolução não é direção de arte."
10. **Copy:** "Responde na hora. Entende o cliente." descreve o produto. Uma frase como "Enquanto você atende um cliente, outros três continuam sendo atendidos" coloca o dono do negócio numa cena que ele reconhece.
11. **Chamada final:** a marca e o botão ocupam pouco espaço. Sugestão: "Pare de perder clientes pelo WhatsApp" com um botão grande.
12. **Notas da avaliação (opinião dela):** RelayVoid 6/10, Squad 8,7/10.

## Conferido nos arquivos
- **Preço errado: confirmado.**
  - Nos quadros 697–705 (23,23–23,5 s), o número passava por R$ 91, R$ 94 e R$ 96 antes de parar em R$ 97.
  - Eu tinha copiado a contagem da Squad (97 % → 100 %). Mas um preço não pode contar: cada número intermediário vira um preço falso.
  - **Corrigido na fonte** (`film/base.html`, que gera as 3 cores, e `film/index.html`, o filme verde): agora o R$ 97 entra direto, com foco e escala. Conferi em stills de 23,25 a 24,1 s.
  - Os MP4 antigos ainda têm a contagem; só mudam num novo render.
- **Duração, resolução, fps e bitrate:** batem com os arquivos.
- **Trecho de 12–18 s parado e trecho da marca parado:** concordo. São as mesmas falhas que o usuário chamou de "duro" (estudo 10).
- **"Não é 3D avançado, é 2D/2,5D com camadas, luz e desfoque":** concordo. A abertura do estudo 10 já segue isso: anel 2,5D com quadrados sempre de frente, desfoque de foco e exposição longa.

## O que concordo e o que muda no meu jeito de fazer
1. **Um mundo só por filme.** Um fundo escuro com a cor da marca como luz. Não alternar azul forte e branco estourado entre cenas.
2. **Mostrar, não dizer.** A dor e a prova precisam de uma conversa de WhatsApp que acontece na tela: a mensagem chega, ninguém responde, o relógio anda e o cliente vai embora. Depois a mesma conversa respondida na hora pelo RelayVoid. Só com textos que o produto realmente faz (lista "Produto: RelayVoid").
3. **Lista vira interface.** Cada função entra como um acontecimento separado (check, linha, brilho), com 4–8 quadros entre eles. Nunca frases somadas no mesmo lugar por 5 s.
4. **Movimento secundário sempre ligado,** fraco: partículas, luz respirando, deriva da câmera. Nada parado por mais de 1 s sem uma razão.
5. **Movimento motivado:** relógio com ponteiro que anda, contador que conta só o que pode contar (nunca preço), balão que digita.
6. **Transições por objeto:** o balão vira a marca (o que a avaliação elogiou), a notificação vira um indicador, a conversa abre e mostra o painel.
7. **Uma palavra-herói por cena:** "Seu cliente" pequeno, depois "NÃO ESPERA" grande.
8. **Copy de situação, não de função.** Exemplo: "Enquanto você atende um, os outros também estão sendo atendidos". Conferir com o usuário antes de usar.
9. **Chamada final maior,** sem quebrar a regra de 0,6–1,4 s de pausa final.

## Onde discordo ou tomo cuidado
- **A avaliação comparou o filme do estudo 9, não a abertura de 4 s do estudo 10.** A abertura já trata o movimento (exposição de 1/40 s, curvas medidas, anel 2,5D), mas não a narrativa nem a demonstração.
- **Imagens de referência da avaliação** (bancos de imagem e Behance) são só direção de clima, não quadros dos vídeos. Não uso nada delas.
- **"Quantos clientes você perde...?" e frases parecidas** são sugestões da avaliação, não fatos do produto. Números, se aparecerem, só os reais (R$ 97, primeiro mês grátis, 24 h).
- **A pergunta final da avaliação** (estética "cinematográfica como a Squad" ou "Apple/Stripe") é uma decisão do usuário.

## Resultados
- Preço corrigido na fonte dos 4 filmes (verde e as 3 cores). Sem novo render ainda.
- O resto vira plano para o próximo filme completo: um mundo escuro azul, conversa de WhatsApp como herói, lista construída como interface, movimento secundário, exposição longa (estudo 10).
