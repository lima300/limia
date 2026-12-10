# LIMIA: generates the "Rodela lapidada" symbol and its versions.
# Usage: python3 scripts/symbol.py  → writes assets/symbol/rodela/final/ and preview.html
import os; os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "assets", "symbol", "rodela")); os.makedirs("final", exist_ok=True)
import math,json
CA="#1C3A29"; LI="#BDE33A"; BG="#FCFAF6"; DK="#07180F"
def P(p): return f"{p[0]:.2f} {p[1]:.2f}"
def gota(cx,cy,n,i,r1,d,bulge,rot):
    """teardrop segment: sides parallel to the radius, inset by d (constant gap), narrowing to the tip where the insets meet"""
    a0=math.radians(rot+i*360/n); a1=math.radians(rot+(i+1)*360/n); am=(a0+a1)/2
    half=math.pi/n
    rt=d/math.sin(half)                      # tip: where the two inset edges cross
    tip=(cx+rt*math.cos(am), cy+rt*math.sin(am))
    def edge(a,s):
        ux,uy=math.cos(a),math.sin(a); nx,ny=-uy*s,ux*s; t=math.sqrt(r1*r1-d*d)
        return (cx+nx*d+ux*t, cy+ny*d+uy*t)
    p0=edge(a0,1); p1=edge(a1,-1)
    # side control: midpoint pushed outward from the segment (belly)
    def ctrl(p,q,a,s):
        mx,my=(p[0]+q[0])/2,(p[1]+q[1])/2; nx,ny=-math.sin(a)*s,math.cos(a)*s
        return (mx-nx*bulge, my-ny*bulge)
    c0=ctrl(tip,p0,a0,1); c1=ctrl(p1,tip,a1,-1)
    return f"M{P(tip)} Q{P(c0)} {P(p0)} A{r1} {r1} 0 0 1 {P(p1)} Q{P(c1)} {P(tip)} Z"
def wheel(n=8,R=54,ring=.075,pith=.06,gap=.05,rr=.035,bulge=0,rot=None,peel=CA,pulp=LI,disk=None,cx=60,cy=60):
    rot=-90 if rot is None else rot
    s=""
    rw=R*ring
    if disk: s+=f'<circle cx="{cx}" cy="{cy}" r="{R}" fill="{disk}"/>'
    else: s+=f'<circle cx="{cx}" cy="{cy}" r="{R-rw/2:.2f}" fill="none" stroke="{peel}" stroke-width="{rw:.2f}"/>'
    r1=R-rw-R*pith; rad=R*rr
    for i in range(n):
        s+=f'<path d="{gota(cx,cy,n,i,r1-rad,R*gap/2+rad,R*bulge,rot)}" fill="{pulp}" stroke="{pulp}" stroke-width="{2*rad:.2f}" stroke-linejoin="round"/>'
    return s
def svg(b): return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">{b}</svg>'
BASE=dict(n=8,gap=.09,rr=.045,bulge=.035,ring=.06,pith=.06)
SMALL=dict(n=6,gap=.13,rr=.05,bulge=.03,pith=.1)
def mono(**k):
    return wheel(**{**BASE,**k})
F={
 "limia-rodela": svg(wheel(**BASE)),
 "limia-rodela-negative": svg(wheel(**BASE,peel=BG)),
 "limia-rodela-mono": svg(wheel(**BASE,peel="currentColor",pulp="currentColor")),
 "limia-rodela-seal": svg(wheel(**{**BASE,"pith":.1},disk=CA)),
 "limia-rodela-seal-small": svg(wheel(**SMALL,disk=CA)),
}
F["favicon"]=F["limia-rodela-seal-small"]
inner=wheel(**{**BASE,"pith":.1},disk=None,peel=BG).replace('stroke="#FCFAF6"','stroke="#FCFAF6"')
F["app-icon"]=('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024"><rect width="1024" height="1024" fill="#1C3A29"/>'
  f'<g transform="translate(212 212) scale(5)">{wheel(**BASE,peel=BG)}</g></svg>')
for k,v in F.items(): open(f"final/{k}.svg","w").write(v)
# loader: segments light up one by one (casca -> polpa) until all are lit
segs="".join(f'<path class="g" style="animation-delay:{i*0.12:.2f}s" d="{gota(60,60,8,i,54-54*.06-54*.06-54*.045,54*.09/2+54*.045,54*.035,-90)}" stroke-width="{2*54*.045:.2f}" stroke-linejoin="round"/>' for i in range(8))
loader=(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" role="img" aria-label="Loading"><style>'
 '.g{fill:#1C3A29;stroke:#1C3A29;opacity:.18;animation:on 1.6s cubic-bezier(.05,.7,.1,1) infinite}'
 '@keyframes on{0%,10%{fill:#1C3A29;stroke:#1C3A29;opacity:.18}35%,80%{fill:#BDE33A;stroke:#BDE33A;opacity:1}100%{opacity:.18}}'
 '@media (prefers-reduced-motion:reduce){.g{animation:none;fill:#BDE33A;stroke:#BDE33A;opacity:1}}</style>'
 f'<circle cx="60" cy="60" r="{54-54*.06/2:.2f}" fill="none" stroke="#1C3A29" stroke-width="{54*.06:.2f}"/>{segs}</svg>')
open("final/loader.svg","w").write(loader)
B="#FCFAF6";D="#07180F"
html=f'''<!doctype html><meta charset="utf-8"><body style="margin:0;font:13px system-ui;color:#07180F">
<div style="display:flex;gap:24px;align-items:end;padding:20px;background:{B}"><img src="final/limia-rodela.svg" width="200"><img src="final/limia-rodela.svg" width="48"><img src="final/limia-rodela.svg" width="24"><img src="final/favicon.svg" width="16"><img src="final/loader.svg" width="64"></div>
<div style="display:flex;gap:24px;align-items:end;padding:20px;background:{D}"><img src="final/limia-rodela-negative.svg" width="120"><img src="final/limia-rodela-negative.svg" width="32"><img src="final/limia-rodela-seal.svg" width="64"><img src="final/favicon.svg" width="16"><img src="final/app-icon.svg" width="96" style="border-radius:22px"></div>
<div style="display:flex;gap:24px;align-items:end;padding:20px;background:{B};color:#07180F"><span style="width:96px;display:inline-block;color:#07180F">{F["limia-rodela-mono"]}</span><img src="final/limia-rodela-seal.svg" width="96"><img src="final/limia-rodela-seal-small.svg" width="32"><img src="final/app-icon.svg" width="60" style="border-radius:14px"></div>
</body>'''
open("preview.html","w").write(html)
