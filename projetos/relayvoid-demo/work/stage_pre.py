import json, sys
sys.path.insert(0, '.')
from pathlib import Path
from lib.checkpoint import write_checkpoint
P = Path('projects'); PID = 'relayvoid-demo'
POLICY = "Regra permanente do usuário (CLAUDE.md): 'Em todo vídeo, escolher sozinho as skills e ferramentas mais eficientes para cada parte, sem perguntar.' Pedido: 'faça o vídeo do RelayVoid usando o OpenMontage, uma demonstração'."
research = {
 "version": "1.0", "topic": "RelayVoid: demonstração do robô respondendo no WhatsApp", "research_date": "2026-12-11",
 "landscape": {
  "existing_content": [
   {"title": "Anúncio squad.com (referência medida)", "source": "estudo-movimentos-squad-24fps.md", "angle": "gancho com número, dor, prova, marca, chamada", "what_it_covers": "ritmo e passagens de um anúncio de SaaS 9:16"},
   {"title": "Filme RelayVoid mundo azul (estudo 13)", "source": "projetos/relayvoid-filme", "angle": "dor de responder tarde e lista de funções", "what_it_covers": "promessa do produto falada, sem mostrar uma conversa inteira"},
   {"title": "Demo 'Teste o robô' do relayvoid.com", "source": "https://relayvoid.com", "angle": "pergunte como cliente", "what_it_covers": "respostas reais da IA para a Hamburgueria do Zé (dados fictícios do site)"}],
  "saturated_angles": ["lista de funções com checks", "contador de tempo de resposta"],
  "underserved_gaps": ["mostrar a conversa real: pergunta, resposta, o 'não sei' honesto e a passagem para uma pessoa"]},
 "data_points": [
  {"claim": "Resposta real: 'Sim, entregamos no Centro! A taxa de entrega para o bairro é de R$ 5. 🚚 Precisa fazer o pedido?'", "source_url": "https://relayvoid.com/assets/landing-BGpKiOt5.js", "credibility": "primary_source"},
  {"claim": "Resposta real quando não sabe: 'Essa eu não sei dizer com certeza 😕 Quer que eu chame alguém da equipe pra confirmar?'", "source_url": "https://relayvoid.com/assets/landing-BGpKiOt5.js", "credibility": "primary_source"},
  {"claim": "Pedido de pessoa: 'Claro! Um atendente vai continuar a conversa com você.' e a conversa vai para a equipe", "source_url": "https://relayvoid.com/assets/landing-BGpKiOt5.js", "credibility": "primary_source"},
  {"claim": "1 mês grátis, sem cartão; depois R$ 97 por mês, sem fidelidade", "source_url": "https://relayvoid.com", "credibility": "primary_source"}],
 "audience_insights": {
  "common_questions": ["Ele responde certo?", "E se ele não souber?", "Posso assumir a conversa?"],
  "misconceptions": [{"myth": "robô de WhatsApp inventa resposta", "reality": "quando não sabe, diz que vai confirmar e chama a equipe"}],
  "knowledge_level": "dono de pequeno negócio, sem conhecimento técnico"},
 "angles_discovered": [
  {"name": "A conversa inteira", "hook": "Um cliente pergunta no WhatsApp.", "type": "narrative", "why_now": "o filme anterior falou da promessa; falta mostrar a conversa", "grounded_in": ["data_points[0]"]},
  {"name": "O 'não sei' honesto", "hook": "Quando não sabe, não inventa.", "type": "contrarian", "why_now": "medo comum de IA inventar"},
  {"name": "Passa para a equipe", "hook": "O robô sai da conversa.", "type": "evergreen", "why_now": "dono quer controle"}],
 "sources": [
  {"url": "https://relayvoid.com", "title": "RelayVoid landing", "used_for": "oferta, preço e textos"},
  {"url": "https://relayvoid.com/assets/landing-BGpKiOt5.js", "title": "Dados da demo 'Teste o robô'", "used_for": "falas reais do robô"},
  {"url": "https://github.com/caiosantosb222-dotcom/Estudos-aplicaveis/blob/main/estudo-filme-completo-azul.md", "title": "Estudo 13", "used_for": "mundo azul e gramática de passagens"},
  {"url": "https://github.com/caiosantosb222-dotcom/Estudos-aplicaveis/blob/main/estudo-critica-relayvoid-vs-squad.md", "title": "Estudo 12", "used_for": "mostrar a conversa, um acento, movimento motivado"},
  {"url": "https://github.com/caiosantosb222-dotcom/Estudos-aplicaveis/blob/main/estudo-abertura-fluida-4s.md", "title": "Estudo 10", "used_for": "fluidez e desfoque de movimento"}]}
write_checkpoint(P, PID, 'research', 'completed', {'research_brief': research})
tools = lambda *t: [{"tool_name": n, "role": r, "available": True} for n, r in t]
proposal = {
 "version": "1.0",
 "concept_options": [
  {"id": "c1", "title": "A conversa inteira", "hook": "Um cliente pergunta no WhatsApp.", "narrative_structure": "story", "visual_approach": "bolhas reais da demo, ampliadas no mundo azul; uma pergunta por cena", "target_duration_seconds": 18, "why_this_works": "mostra o produto agindo, com falas reais"},
  {"id": "c2", "title": "Mito x realidade", "hook": "Robô de WhatsApp inventa?", "narrative_structure": "myth_busting", "visual_approach": "tipografia cinética sobre o 'não sei' honesto", "target_duration_seconds": 15, "why_this_works": "ataca o medo principal"},
  {"id": "c3", "title": "Painel da equipe", "hook": "Quem atende quando você não pode?", "narrative_structure": "problem_solution", "visual_approach": "caixa de entrada com etiquetas", "target_duration_seconds": 20, "why_this_works": "mostra controle do dono"}],
 "selected_concept": {"concept_id": "c1", "rationale": "Demonstração pedida pelo usuário; mostra as quatro falas reais em ordem. Modo: motion_graphics; áudio: single_narrator; reuso: mesmo mundo do filme aprovado (chão azul-marinho, luz cobalto e ciano, acento #6ecdff = atendido, Geist, passagens por objeto)."},
 "production_plan": {"pipeline": "animation", "render_runtime": "hyperframes", "composition_mode": "atelier", "stages": [
  {"stage": "script", "tools": tools(("transcriber", "tempo por palavra da narração")), "approach": "narração curta no ritmo da fala, uma ideia por cena"},
  {"stage": "assets", "tools": tools(("audio_mixer", "mixagem")), "approach": "voz ElevenLabs (conector do usuário, voz aprovada); música e efeitos do filme aprovado"},
  {"stage": "compose", "tools": tools(("video_compose", "render HyperFrames")), "approach": "composição HTML/GSAP feita à mão, desfoque de movimento"}]},
 "cost_estimate": {"total_estimated_usd": 0, "line_items": [
  {"tool": "elevenlabs (conector)", "operation": "narração, 2 tomadas", "estimated_usd": 0},
  {"tool": "hyperframes", "operation": "render local", "estimated_usd": 0}],
  
  "budget_verdict": "no_budget_set"},
 "approval": {"status": "approved"}}
dec = lambda i, st, cat, subj, opts, sel, why: {"decision_id": i, "stage": st, "category": cat, "subject": subj, "options_considered": [{"option_id": o, "label": l, "score": s, "reason": r} for o, l, s, r in opts], "selected": sel, "reason": why}
dlog = {"version": "1.0", "project_id": PID, "decisions": [
 dec("d1", "proposal", "approval_policy", "Aprovação dos portões", [("auto", "Agente decide sem perguntar", 1, POLICY), ("gates", "Parar em cada portão", 0, "o usuário pediu para não perguntar")], "auto", POLICY),
 dec("d2", "proposal", "render_runtime_selection", "Runtime de composição", [("hyperframes", "HyperFrames (HTML/GSAP)", .9, "mesmo idioma do filme aprovado (HTML puro, GSAP), desfoque de movimento nativo"), ("remotion", "Remotion (React)", .6, "bom para cenas prontas; trocaria o idioma visual aprovado"), ("ffmpeg", "FFmpeg", .1, "só cortes")], "hyperframes", "Manter o mesmo mundo; regra do usuário"),
 dec("d3", "proposal", "composition_mode", "Modo de autoria", [("atelier", "Feito à mão", 1, "peça de marca"), ("templated", "Cenas prontas", .2, "aparência genérica")], "atelier", "peça de marca"),
 dec("d4", "proposal", "voice_selection", "Narração", [("elevenlabs_v4_BEC", "ElevenLabs eleven_v4, voz aprovada no filme", 1, "mesma voz do filme"), ("piper", "Piper local", .3, "sem voz pt-BR instalada")], "elevenlabs_v4_BEC", "mesmo mundo sonoro"),
 dec("d5", "proposal", "music_source", "Música", [("filme", "music.mp3 do filme aprovado", 1, "mesmo mundo"), ("pixabay", "busca Pixabay", .4, "outra cor sonora"), ("none", "sem música", .1, "")], "filme", "mesmo mundo"),
 dec("d6", "proposal", "concept_selection", "Conceito", [("c1", "A conversa inteira", 1, "demonstração"), ("c2", "Mito x realidade", .6, ""), ("c3", "Painel", .5, "")], "c1", "pedido de demonstração")]}
write_checkpoint(P, PID, 'proposal', 'completed', {'proposal_packet': proposal, 'decision_log': dlog}, human_approval_required=True, human_approved=True)
print('ok')
