# RelayVoid — demonstração via OpenMontage (19,8 s, 1080x1920, 60 q/s)

**Ideia:** a conversa inteira no WhatsApp, em 3 casos reais do produto: responde na hora; quando não sabe, não inventa e chama a equipe; sai quando o cliente pede uma pessoa. Fecha com a oferta real.

**Pipeline OpenMontage (animation):** research → proposal → script → scene_plan → assets → edit → compose, todos com checkpoint validado (`checkpoint_*.json`, `decision_log.json`). Render: HyperFrames (composição atelier em `comp/index.html`), mix pela ferramenta `audio_mixer` do OpenMontage.

| Cena | Tempo | Compra |
|---|---|---|
| A | 0–7,64 | o robô responde na hora, com dados do negócio |
| B | 7,64–12,64 | ele não inventa: chama a equipe (grifos no que importa) |
| C | 12,64–16,44 | pedido de pessoa: etiqueta "Robô" sai, entra "humano" |
| D | 16,44–19,8 | marca + "Teste 1 mês grátis", sem cartão, R$ 97/mês, botão pressionado |

**Real x ilustrativo:** "Hamburgueria do Zé", entrega no Centro (R$ 5) e a pergunta vegana são exemplo (o negócio é fictício, como a demo do site). Comportamentos do robô, preço, mês grátis, sem cartão e a etiqueta "humano" são do produto real.

**Conferido (números dos scripts):**
- `hyperframes check`: ok (contraste 25/25, movimento e áudio sem achados).
- `look.py`: G0 PASS (19,80 s, áudio); G2 PASS; G3 PASS (pausa final 1,35 s; último plano 17 %). Áudio −14,0 LUFS, pico −1,4 dBFS.
- `lint.mjs` G5: FAIL C1/C6 — aponta só o cabeçalho do chat do WhatsApp (avatar "Z" e nome). É interface do produto, não moldura de página; mantido.
- G1/G4 no olho: texto das bolhas 78 px (0,041 da altura); um destaque por quadro.
- Movimento médio 0,9/255, abaixo da faixa humana: muitos trechos de leitura com câmera lenta.

**Corrigido na conferência:** bolhas de uma 2ª pergunta que tinham ficado paradas no HTML; 2 s desfocados na cena B; conversa toda na metade de cima (desceu ~260 px); contorno do botão aparecendo antes do botão; pausa final de 1,9 s.

**Ainda melhoraria:** mais vida entre as falas (o movimento médio está baixo); cabeçalho do chat menos parecido com barra.
