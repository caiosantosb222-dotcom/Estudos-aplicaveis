# Estudo: movimentos do anúncio da squad.com medidos quadro a quadro (24 fps)

- **Fonte:** anúncio da squad.com no Instagram, arquivo enviado pelo usuário (720×1280, 23,976 fps, 36,7 s).
- **Data:** 2026-12-10
- **Aplicado em:** filme do RelayVoid (`/home/user/relayvoid-maxx/film/`), estudo 8 do registro.
- **Como foi medido:** cada quadro da referência foi lido com máscaras de cor, ângulo pelos eixos principais e raio médio, e depois as curvas foram ajustadas por mínimos quadrados. Os tempos estão em segundos do vídeo.

## Curvas medidas e como reproduzir

| Movimento | O que a referência faz | Curva para reproduzir |
|---|---|---|
| Anel girando (0,24–1,30 s) | Gira no sentido horário, quase de frente, com o lado mais perto em cima. A velocidade cai até um ritmo constante. | Velocidade v = 1 + 4,6·e^(−(t−0,24)/0,35). O ângulo é a integral disso (180° no plano). |
| Câmera chegando (0,20–0,70 s) | Os cartões vão de 1,82× a 1×, o texto de 1,2× a 1×. | Exponencial com τ = 0,17 s (expoOut 5,1 em 26 quadros a 30 fps). |
| Zoom pelo anel (1,59–2,13 s) | O anel abre acelerando; o texto cresce 1,16×, desce 8 % da altura e apaga em 2,09 s; clarão em 2,134 s. | Abertura s = 1 + 2,43·(t−1,59)^1,6. Escalar profundidade e tamanho juntos, não só a imagem. |
| Batida "igual" (2,30–3,13 s) | Cartão em 0,80 e 0,86; na batida (2,417 s) vai a 1,01; recua para 0,95, 0,99 e 1,0; fica parado até 2,71 s; encolhe até 0,73 em 3,126 s. A palavra entra pela direita: a 0,183 da largura em 2,417 s, 0,06 em 2,459 s e 0,008 em 2,50 s. A cor vai de branco a rosa e a vermelho em 0,2 s. | Palavra: expoOut 3,6 em 4 quadros, a partir de +0,29 da largura. Encolhimento: t^1,4. Fundo clareia de 0,10 a 0,29 e volta a 0,16. |
| Relógio (19,30–20,97 s) | O texto gira devagar e a câmera "respira": 1,057, 1,089, 0,923, 1,0, 0,97 e 0,897 em 19,425, 19,467, 19,717, 19,967, 20,30 e 20,927 s. | Ângulo θ = −17,27 + 24,50·d − 5,096·d², com d = t − 19,467 (erro de 0,08°). |
| Giro do cartão (24,88–25,25 s) | A face velha cai para trás pelo topo: 0, 12, 30, 51, ~80 e 88° de 24,90 a 25,11 s, girando pela base. A face nova entra: 77, 49, 35, 18, 8 e 0° de 25,025 a 25,234 s, vindo de cima (−16 % da altura). | Face velha: pIn 1,6. Face nova: powerOut 1,7. |
| Linha e bloco (26,79–27,29 s) | A linha gira de −45° para quase 0° (−21,1, …, −4,9 em 26,959 s, …, +0,33° em 27,292 s). O bloco cresce de 0,26 a 1,0 na proporção. | Giro: expoOut 2,5 até −5,5° e depois powerOut 2,2. Bloco: pIn 2,4 e depois expoOut 4,2. |
| Barra alta e panorâmica (28,05–28,85 s) | A panorâmica é uma curva em S com a maior velocidade em 28,50 s e anda 0,46 da largura. A barra vai de 0,115 a 0,68, 0,91 e 0,99. A câmera sobe e aproxima 1,33×. | Panorâmica: pIn 4,25 até o pico e depois expoOut 3,8. Barra: pIn 2,6 e depois expoOut 4,5. |

## Regras que saíram do estudo
- Medir em vez de estimar. O primeiro ajuste "no olho" do anel errava o dobro (0,178 contra 0,082).
- Curvas que sobem e descem (batida e respiração da câmera) se comparam pelo valor; o erro de tempo só vale em curvas que só sobem ou só descem.
- O texto chega 0,18–0,24 s antes da palavra falada, como na referência.
- Animar por segundos, e não por quadros. Assim o filme sai igual em 30, 60 e 120 fps.
- Desfoque de movimento: obturador de 360° a 120 fps. A versão de 60 fps são os quadros pares, com a mesma exposição de 1/120 s (igual a 60 fps a 180°).

## Resultado no filme do RelayVoid
- **Tempo:** erro mediano de 1 a 12 ms por movimento, com máximo de 79 ms (limite de ±80 ms).
- **Valores:** anel 0,082; zoom 0,027; cartão 0,006; relógio 0,055°; giro do cartão 1,6–2,1°; barra 0,011–0,016.
- **Cortes:** 21 de 26 no mesmo quadro da referência; os outros 5 foram conferidos à mão.
