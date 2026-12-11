import sys; sys.path.insert(0,'.')
from pathlib import Path
from lib.checkpoint import write_checkpoint
P=Path('projects'); N='relayvoid-demo'
S=[('A',0.0,7.64,'Um cliente pergunta no WhatsApp. O Relay Void responde na hora, com as informações do seu negócio.'),
   ('B',7.64,12.64,'Quando não sabe, não inventa: chama a sua equipe.'),
   ('C',12.64,16.44,'E se o cliente pede uma pessoa, o robô sai da conversa.'),
   ('D',16.44,19.8,'Teste um mês grátis.')]
desc={'A':'Pergunta "Vocês entregam no Centro?" chega grande e encolhe para a conversa; o robô responde na hora (taxa R$ 5).',
      'B':'Fundo claro: "Tem opção vegana?"; o robô diz que não sabe com certeza e chama a equipe (grifos).',
      'C':'"Quero falar com uma pessoa": o robô confirma, a etiqueta Robô sai e entra a etiqueta "humano".',
      'D':'Marca RelayVoid chega de 3.4x; "Teste 1 mês grátis.", "Sem cartão. Depois, R$ 97 por mês.", botão pressionado.'}
ok=lambda st,a,req=True: write_checkpoint(P,N,st,'completed',a,human_approval_required=req,human_approved=True)
ok('script',{'script':{'version':'1.0','title':'RelayVoid: o robô na conversa','total_duration_seconds':19.8,
  'sections':[{'id':i,'text':t,'start_seconds':a,'end_seconds':b} for i,a,b,t in S]}})
ok('scene_plan',{'scene_plan':{'version':'1.0','scenes':[{'id':i,'type':'animation','description':desc[i],'start_seconds':a,'end_seconds':b} for i,a,b,t in S]}})
A=[('vo','narration','projects/relayvoid-demo/assets/audio/vo.mp3','elevenlabs_mcp_v4','A'),
   ('music','music','projects/relayvoid-demo/assets/audio/music/music.wav','reuse_approved_film','A'),
   ('sfx','sfx','projects/relayvoid-demo/assets/audio/sfx','reuse_approved_film','B'),
   ('mix','audio','projects/relayvoid-demo/comp/assets/mix.wav','audio_mixer','A'),
   ('font','font','projects/relayvoid-demo/comp/assets/InterVariable.woff2','reuse_approved_film','A'),
   ('comp','animation','projects/relayvoid-demo/comp/index.html','hyperframes','A')]
ok('assets',{'asset_manifest':{'version':'1.0','total_cost_usd':0,'assets':[{'id':i,'type':t,'path':p,'source_tool':s,'scene_id':sc} for i,t,p,s,sc in A]}})
ok('edit',{'edit_decisions':{'version':'1.0','render_runtime':'hyperframes','composition_mode':'atelier',
  'cuts':[{'id':i,'source':'comp/index.html#s'+i,'in_seconds':a,'out_seconds':b} for i,a,b,t in S]}},req=False)
ok('compose',{'render_report':{'version':'1.0','outputs':[{'path':'projects/relayvoid-demo/renders/final.mp4','format':'mp4','resolution':'1080x1920','duration_seconds':19.8}],
  'render_time_seconds':124.5,'verification_notes':['look.py: G0 PASS, G2 PASS, G3 PASS (end hold 1.35 s); -14.0 LUFS, TP -1.4 dBFS; hyperframes check ok; lint G5 flags only the WhatsApp chat header (product UI).']}},req=False)
print('ok')
