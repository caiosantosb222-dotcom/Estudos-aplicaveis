# Estudo 13: filme completo do RelayVoid no mundo azul (aplica os estudos 8, 10 e 12)

- **Fonte:** o anúncio da squad.com (o mesmo dos estudos 8 e 10), medido quadro a quadro a 24 q/s; a abertura fluida aprovada (estudo 10); a avaliação externa (estudo 12).
- **Data:** 2026-12-11
- **Pedido:** "faça o vídeo dnv completo", com o movimento fiel à referência, a fluidez da abertura e as correções da avaliação.
- **Projeto:** `/home/user/relayvoid-maxx/film/completo/` (`filme.html`, `core.js`, `s1.js`, `s2.js`, `s3.js`, `main.js`, `STORYBOARD.md`, `NOTE.md`).

## O que foi feito
- Um mundo só: chão azul-marinho com luz cobalto e ciano; cenas claras em azul-gelo; um acento (azul-ciano claro = "atendido"); vermelho só como luz da perda (A3 e C). Sem verde e sem preto.
- A conversa mostrada: os balões da grade viram as perguntas repetidas (horário, preço, entrega, endereço).
- A lista como interface: um item por vez, cada um chega aceso e esfria; o painel de vidro entra da direita e os checks marcam um a um.
- Movimento motivado: os ponteiros do relógio andam; o balão da marca digita; o preço entra direto (R$ 97, sem contar).
- Passagem por objeto: o balão "E o que resolve?" voa para a lente e vira o balão do RelayVoid.
- Chamada final maior, pausa final de 1,2 s.
- Render de exposição longa (480 amostras/s, média de 12 = 1/40 s), em 4 trechos paralelos.

## Medidas novas da referência (quadro a quadro)
### Passagem curta "mosaico → brilho → flash"
Aparece seis vezes (7,5 s, 13,0 s, 19,3 s, 22,5 s, 23,2 s e 30,8 s). Quadro a quadro, a 24 q/s:
1. **q0 (corte):** mosaico do quadro NOVO, blocos de ~0,1 da largura. O conteúdo novo já está lá (o mosaico mostra blocos claros onde está a palavra).
2. **q1:** o quadro novo chega muito desfocado (~20 px) e brilhando.
3. **q2:** flash de 1 quadro. Vindo de cena escura, é o negativo (fundo claro, texto escuro). Vindo de cena clara, é uma queda escura com a cor girada.
4. **q3:** meia lavagem.
5. **q4:** limpo e quase nítido.

Antes eu fazia o mosaico no quadro velho e um flash de 4 quadros. Ficava lento e "de programa".

### Item de lista que chega aceso
A palavra entra na cor de destaque com brilho forte e esfria para branco entre 4 e 9 quadros depois (0,16 a 0,38 s). Antes eu deixava acesa 0,5 a 1 s.

### Chão que inclina depois do chicote
Entre 28,6 e 29,1 s, a linha do chão inclina até ~12° (desce para a direita) e as barras continuam de pé, com os pés seguindo o chão. As palavras inclinam só ~5°. É um cisalhamento (skewY) no mundo das barras e uma rotação pequena no texto, não uma rotação de tudo.

## Técnicas
- **Mosaico com média por bloco:** desfocar antes de amostrar o centro de cada bloco (`feGaussianBlur` → `feFlood`/`feTile` → `feComposite in` → `feMorphology dilate`). Sem o desfoque, o mosaico de texto fino sai quase vazio.
- **Conteúdo já presente no corte:** a palavra começa 1 a 2 quadros antes do corte (a cena ainda está escondida), para o mosaico mostrar algo.
- **Comparação em duas linhas** (referência em cima, o nosso embaixo) nos tempos exatos dos quadros da referência: t = (n − 1) / 23,976. Mostra a ordem dos eventos melhor que pares soltos.
- **Medir caixas de texto claras** (limiar de brilho) para comparar posição e largura com números, não no olho.
- **Render em trechos paralelos:** cada trecho com `--from`/`--to` em múltiplos de 1/30 s; os trechos se juntam sem emenda nas três taxas (120, 60 e 30 q/s).
- **Visibilidade `inherit`, não `visible`:** senão um filho continua aparecendo quando a cena some.
- **Imagens com nome único** a cada visualização (o leitor guarda a imagem pelo caminho).

## Resultados
(preencher com os números do render final)
