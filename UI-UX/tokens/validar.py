import json,re,pathlib,subprocess,sys
p=pathlib.Path(__file__).parent
j=json.loads((p/'teamtalk.tokens.json').read_text())
t={k:v for g in j['globais'].values() for k,v in g.items()}
c=dict(re.findall(r'(--[\w-]+):\s*([^;]+);',(p/'teamtalk.css').read_text()))
assert t==c and len(t)==54
subprocess.run([sys.executable,str(p/'gerar_css.py'),'--check'],check=True)
def lum(h):
 a=[int(h[i:i+2],16)/255 for i in (1,3,5)];return sum(w*(v/12.92 if v<=.04045 else ((v+.055)/1.055)**2.4) for w,v in zip((.2126,.7152,.0722),a))
for a,b in [('texto','superficie'),('secundaria','superficie'),('sobre-primaria','primaria'),('sobre-primaria','primaria-hover'),('link','superficie'),('link','selecionada'),('primaria','superficie'),('primaria','selecionada'),('borda-controle','superficie'),('foco','superficie')]:
 x,y=sorted([lum(t['--cor-'+a]),lum(t['--cor-'+b])]);print(a,b,round((y+.05)/(x+.05),3))
