"""Gera os paper toys originais do site em A4 (PDF para imprimir e SVG para a página). Uso: python3 papertoys.py"""
import math, os
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "paper-toys")
INK = "#1b1b20"
def rgb(h): return [int(h[i:i+2], 16) / 255 for i in (1, 3, 5)]
class Folha:
    def __init__(s): s.svg, s.pdf = [], ["2.83465 0 0 -2.83465 0 841.89 cm 1 j 1 J"]
    def path(s, ops, fill=None, stroke=None, w=.35, dash=None):
        d = " ".join(o[0] + " ".join(f"{v:.2f}" for v in o[1:]) for o in ops)
        s.svg.append(f'<path d="{d}" fill="{fill or "none"}"' + (f' stroke="{stroke}" stroke-width="{w}"' + (f' stroke-dasharray="{dash}"' if dash else "") if stroke else "") + "/>")
        m = {"M": "m", "L": "l", "C": "c", "Z": "h"}; q = "q "
        if fill: q += "%.3f %.3f %.3f rg " % tuple(rgb(fill))
        if stroke: q += "%.3f %.3f %.3f RG %.2f w [%s] 0 d " % (*rgb(stroke), w, (dash or "").replace(",", " "))
        s.pdf.append(q + " ".join(" ".join(f"{v:.2f}" for v in o[1:]) + " " + m[o[0]] for o in ops) + (" B" if fill and stroke else " f" if fill else " S") + " Q")
    def poly(s, pts, *a, **k): s.path([("M", *pts[0])] + [("L", *p) for p in pts[1:]] + [("Z",)], *a, **k)
    def rect(s, x, y, w, h, *a, **k): s.poly([(x, y), (x+w, y), (x+w, y+h), (x, y+h)], *a, **k)
    def line(s, x, y, u, v, c=INK, w=.35, dash=None): s.path([("M", x, y), ("L", u, v)], None, c, w, dash)
    def oval(s, x, y, a, b=None, *r, **k):
        b = b or a; m = .5523
        s.path([("M", x+a, y), ("C", x+a, y+b*m, x+a*m, y+b, x, y+b), ("C", x-a*m, y+b, x-a, y+b*m, x-a, y), ("C", x-a, y-b*m, x-a*m, y-b, x, y-b), ("C", x+a*m, y-b, x+a, y-b*m, x+a, y), ("Z",)], *r, **k)
    def text(s, x, y, size, t, c=INK, bold=False, mid=False): # mid só para números
        if mid: x -= size * .556 * len(t) / 2
        s.svg.append(f'<text x="{x:.2f}" y="{y:.2f}" font-family="Helvetica,Arial,sans-serif" font-size="{size}" font-weight="{700 if bold else 400}" fill="{c}">{t}</text>')
        e = "".join(f"\\{b:03o}" if b > 126 or chr(b) in "()\\" else chr(b) for b in t.encode("cp1252"))
        s.pdf.append("BT %.3f %.3f %.3f rg /%s %.2f Tf 1 0 0 -1 %.2f %.2f Tm (%s) Tj ET" % (*rgb(c), "B" if bold else "R", size, x, y, e))
    def save(s, nome):
        open(f"{OUT}/{nome}.svg", "w", encoding="utf-8").write('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 210 297" width="210mm" height="297mm"><rect width="210" height="297" fill="#fff"/>' + "".join(s.svg) + "</svg>")
        c = "\n".join(s.pdf).encode("ascii")
        fo = "<</Type/Font/Subtype/Type1/BaseFont/Helvetica%s/Encoding/WinAnsiEncoding>>"
        objs = [b"<</Type/Catalog/Pages 2 0 R/ViewerPreferences<</PrintScaling/None>>>>", b"<</Type/Pages/Kids[3 0 R]/Count 1>>", b"<</Type/Page/Parent 2 0 R/MediaBox[0 0 595.28 841.89]/Contents 4 0 R/Resources<</Font<</R 5 0 R/B 6 0 R>>>>>>", b"<</Length %d>>stream\n" % len(c) + c + b"\nendstream", (fo % "").encode(), (fo % "-Bold").encode()]
        b, pos = b"%PDF-1.4\n", []
        for i, o in enumerate(objs, 1): pos.append(len(b)); b += b"%d 0 obj" % i + o + b"endobj\n"
        x = len(b); b += b"xref\n0 7\n0000000000 65535 f \n" + b"".join(b"%010d 00000 n \n" % p for p in pos) + b"trailer<</Size 7/Root 1 0 R>>\nstartxref\n%d\n%%%%EOF" % x
        open(f"{OUT}/{nome}.pdf", "wb").write(b)

def aba(f, x, y, l, t, lado):  # aba de cola, com cantos chanfrados
    c = 3
    p = {"c": [(x, y), (x+c, y-t), (x+l-c, y-t), (x+l, y)], "b": [(x, y), (x+c, y+t), (x+l-c, y+t), (x+l, y)], "e": [(x, y), (x-t, y+c), (x-t, y+l-c), (x, y+l)], "d": [(x, y), (x+t, y+c), (x+t, y+l-c), (x, y+l)]}[lado]
    f.poly(p, "#f1efe9", INK)
def caixa(f, x, y, w, h, d, t, pinta):
    """Planificação: lado, frente, lado, costas, com tampa e fundo presos à frente. y é o alto da tira."""
    aba(f, x+2*d+2*w, y, h, t, "d")
    for yy, b in ((y-d, "c"), (y+h, "b")):
        aba(f, x+d, yy if b == "c" else yy+d, w, t, b); aba(f, x+d, yy, d, t, "e"); aba(f, x+d+w, yy, d, t, "d")
    faces = {"esq": (x, y, d, h), "frente": (x+d, y, w, h), "dir": (x+d+w, y, d, h), "costas": (x+2*d+w, y, w, h), "topo": (x+d, y-d, w, d), "base": (x+d, y+h, w, d)}
    for n, (a, b, c, e) in faces.items(): pinta(n, a, b, c, e)
    for a, b, c, e in faces.values(): f.rect(a, b, c, e, None, INK, .4)
    for a, b, u, v in [(x+d, y, x+d, y+h), (x+d+w, y, x+d+w, y+h), (x+2*d+w, y, x+2*d+w, y+h), (x+2*d+2*w, y, x+2*d+2*w, y+h), (x+d, y, x+d+w, y), (x+d, y+h, x+d+w, y+h)]:
        f.line(a, b, u, v, "#ffffff", .7); f.line(a, b, u, v, INK, .4, "1.6,1.2")

def boneco(p):
    f = Folha(); pele, cab, cam, det, cal = p["pele"], p["cabelo"], p["camisa"], p["detalhe"], p["calcao"]; bicho = p.get("bicho")
    f.text(112, 28, 13, p["nome"], INK, True); f.text(112, 35, 4.6, p["papel"]); f.text(112, 41, 3.4, "Prancheta HQ: paper toy original, para montar"); f.rect(112, 44, 60, 1.6, cam); f.rect(172, 44, 20, 1.6, det)
    f.line(112, 51, 122, 51, INK, .4); f.text(124, 52.1, 3.4, "corte"); f.line(140, 51, 150, 51, INK, .4, "1.6,1.2"); f.text(152, 52.1, 3.4, "dobre"); f.rect(168, 49, 7, 4, "#f1efe9", INK, .3); f.text(177, 52.1, 3.4, "cola")
    def franja(x, y, w, a, n):
        pts = [(x, y), (x+w, y)]; s = w / n
        for i in range(n): pts += [(x+w-s*i, y+a*.55), (x+w-s*(i+.6), y+a)]
        f.poly(pts + [(x, y+a*.55)], cab)
    def cabeca(n, x, y, w, h):
        f.rect(x, y, w, h, cab if n in ("topo", "costas") and not bicho else pele)
        cx = x + w/2
        if not bicho:
            if n == "costas": f.rect(x, y+h*.82, w, h*.18, pele)
            if n in ("esq", "dir"):
                f.rect(x, y, w, h*.4, cab); f.rect(x if n == "esq" else x+w*.62, y, w*.38, h*.82, cab)
                e = x+w*.56 if n == "esq" else x+w*.44; f.oval(e, y+h*.58, 4, 5.2, pele, INK, .4); f.oval(e, y+h*.59, 1.8, 2.8, p["blush"])
            if n == "frente": franja(x, y, w, p.get("franja", 12), p.get("mechas", 5))
            if p.get("faixa") and n in ("frente", "esq", "dir", "costas"): f.rect(x, y+h*.2, w, 5, det); f.rect(x, y+h*.2+1.8, w, 1.4, cam)
        else:
            if n in ("topo", "costas", "esq", "dir") and p.get("manto"): f.rect(x, y, w, h, p["manto"])
        if n == "frente":
            ey = y + h*.55
            if bicho == "tucano": f.rect(x, y, w, h, p["manto"]); f.oval(cx-10.5, ey, 9, 11, "#fff3d6"); f.oval(cx+10.5, ey, 9, 11, "#fff3d6"); f.oval(cx, ey+10, 13, 10, "#fff3d6")
            if bicho == "capivara": f.oval(cx, y+h*.74, 14, 9.5, "#c99a6b"); f.oval(cx-4, y+h*.66, 1.5, 1.1, INK); f.oval(cx+4, y+h*.66, 1.5, 1.1, INK)
            for s in (-1, 1):
                f.oval(cx+s*10.5, ey, 2.7, 3.7, INK); f.oval(cx+s*10.5+.9, ey-1.3, 1, 1.2, "#ffffff")
                if bicho != "tucano": f.oval(cx+s*16, ey+7, 3, 1.8, p["blush"])
                if not bicho: f.line(cx+s*7.5, ey-6.6, cx+s*13.5, ey-6.6-p.get("sobr", .6), cab, 1.1)
            my = y + h*(.84 if bicho == "capivara" else .79)
            if bicho == "tucano": f.line(cx-5, ey+3, cx+5, ey+3, INK, .3, "1,1"); f.text(cx-4, ey+7, 2.4, "cole o bico", "#777777")
            elif p.get("boca") == "aberta": f.path([("M", cx-4.5, my-1), ("L", cx+4.5, my-1), ("C", cx+4, my+4.5, cx-4, my+4.5, cx-4.5, my-1), ("Z",)], "#8e2f35", INK, .4)
            else: f.path([("M", cx-4.5, my), ("C", cx-2, my+2.6, cx+2, my+2.6, cx+4.5, my)], None, INK, .8)
    caixa(f, 15, 68, 46, 42, 40, 8, cabeca)
    def corpo(n, x, y, w, h):
        if n == "topo": f.rect(x, y, w, h, cam); f.oval(x+w/2, y+h/2, 8, 6, pele); return
        if n == "base": f.rect(x, y, w, h, p["tenis"]); f.line(x+w/2, y, x+w/2, y+h, INK, .4); return
        f.rect(x, y, w, h, pele); f.rect(x, y+h-5, w, 5, p["tenis"]); f.rect(x, y+h-8.5, w, 3.5, "#ffffff"); f.rect(x, y+22, w, 6.5, cal); f.rect(x, y, w, 22, cam); f.rect(x, y+19.6, w, 2.4, det)
        if n in ("frente", "costas"):
            f.line(x+w/2, y+25.5, x+w/2, y+h, INK, .5)
            f.poly([(x+w/2-6, y), (x+w/2+6, y), (x+w/2, y+(6 if n == "frente" else 2))], det)
            f.text(x+w/2, y+(16.5 if n == "frente" else 17.5), 11 if n == "frente" else 15, p["num"], p["cor_num"], True, True)
        else: f.rect(x+w/2-1.6, y, 3.2, 28.5, det)
    caixa(f, 15, 192, 32, 40, 22, 6, corpo)
    for x in (140, 157):  # braços: a aba cola no lado do corpo, perto do ombro
        aba(f, x, 172, 12, 6, "c"); f.rect(x, 172, 12, 32, pele); f.rect(x, 172, 12, 12, cam); f.rect(x, 182, 12, 2, det); f.oval(x+6, 201, 3.4, 2.2, p["blush"]); f.rect(x, 172, 12, 32, None, INK, .4); f.line(x, 172, x+12, 172, INK, .4, "1.6,1.2")
    f.text(140, 209, 3, "braços")
    aba(f, 178, 178, 10, 5, "c"); f.oval(183, 189, 11, 11, "#ffffff", INK, .4)  # bola
    for a in (0, 1, 2):
        t = a*2.094; q = lambda r, o: (183+math.cos(t+o)*r, 189+math.sin(t+o)*r)
        f.path([("M", 183, 189), ("C", *q(5, .1), *q(8, .1), *q(11, .35)), ("L", *q(11, .7)), ("L", *q(11, 1.1)), ("C", *q(8, .9), *q(5, 1), 183, 189), ("Z",)], (cam, det, cal)[a], INK, .3)
    f.text(180, 209, 3, "bola")
    p["extra"](f, p)
    for i, t in enumerate(["Como montar", "1. Imprima em 100%, sem ajustar à página.", "2. Papel de 180 g deixa o boneco firme.", "3. Recorte por fora e vinque as dobras.", "4. Cole a cabeça e depois o corpo.", "5. Junte os dois e cole braços e detalhes."]): f.text(138, 222+i*5.4, 4.2 if i == 0 else 2.9, t, INK, i == 0)
    f.line(15, 278, 65, 278, INK, .5); f.line(15, 276.5, 15, 279.5, INK, .5); f.line(65, 276.5, 65, 279.5, INK, .5); f.text(68, 279, 3, "Confira a escala: esta linha deve medir 5 cm.")
    f.text(15, 285, 2.8, "Personagem original do site de fã Prancheta HQ. Uso pessoal. Crianças: peçam ajuda a um adulto com a tesoura.", "#666666")
    f.save(p["id"])

# Detalhes de cada personagem, na área livre à direita da cabeça
def nuvem(f, p):
    pts, cx, cy = [], 150, 138
    f.path([("M", 124, 156)] + [o for i in range(9) for o in [("C", *(lambda a, b: (cx+30*math.cos(a), cy+25*math.sin(a), cx+30*math.cos(b), cy+25*math.sin(b)))(math.pi*(.84+i*.147+.01), math.pi*(.84+i*.147+.13)), cx+25*math.cos(math.pi*(.84+(i+1)*.147)), cy+20*math.sin(math.pi*(.84+(i+1)*.147)))]] + [("L", 176, 156), ("Z",)], p["cabelo"], INK, .4)
    f.text(124, 161, 3, "cabelo: cole atrás da cabeça, aparecendo por cima")
def rabo(f, p):
    aba(f, 118, 120, 10, 6, "c"); f.path([("M", 118, 120), ("L", 128, 120), ("C", 140, 126, 140, 142, 126, 156), ("C", 128, 146, 122, 142, 116, 136), ("C", 112, 130, 114, 124, 118, 120), ("Z",)], p["cabelo"], INK, .4); f.rect(118, 120, 10, 3, p["detalhe"], INK, .3)
    f.text(144, 138, 3, "rabo de cavalo: cole atrás")
def coques(f, p):
    for x in (124, 152): aba(f, x-5, 146, 10, 6, "b"); f.oval(x, 136, 11, 11, p["cabelo"], INK, .4); f.oval(x-2, 134, 5, 5, None, p["detalhe"], .8); f.line(x-5, 146, x+5, 146, INK, .4, "1.6,1.2")
    f.text(168, 138, 3, "coques: cole"); f.text(168, 142, 3, "em cima")
def topete(f, p):
    aba(f, 114, 148, 40, 6, "b"); f.path([("M", 114, 148), ("C", 112, 134, 122, 126, 134, 130), ("C", 142, 122, 158, 126, 160, 134), ("C", 154, 134, 156, 142, 154, 148), ("Z",)], p["cabelo"], INK, .4); f.line(114, 148, 154, 148, INK, .4, "1.6,1.2")
    f.text(164, 142, 3, "topete: cole"); f.text(164, 146, 3, "em cima")
def capi(f, p):
    for x in (122, 142): aba(f, x-5, 146, 10, 6, "b"); f.oval(x, 139, 7, 8, p["pele"], INK, .4); f.oval(x, 140, 3.6, 4.6, "#6b4630"); f.line(x-5, 146, x+5, 146, INK, .4, "1.6,1.2")
    aba(f, 163, 148, 8, 5, "b"); f.oval(167, 139, 9, 9, "#f08a24", INK, .4); f.path([("M", 167, 130), ("C", 170, 124, 176, 124, 178, 127), ("C", 175, 131, 171, 132, 167, 130), ("Z",)], "#4f8f3a", INK, .4)
    f.text(114, 159, 3, "orelhas e tangerina: cole em cima da cabeça")
def bico(f, p):
    f.poly([(122, 124), (170, 137), (122, 150)], "#f59a23", INK, .4); f.poly([(150, 131.6), (170, 137), (150, 142.4)], INK); aba(f, 122, 124, 13, 6, "e"); aba(f, 122, 137, 13, 6, "e"); f.line(122, 137, 170, 137, "#ffffff", .7); f.line(122, 137, 170, 137, INK, .4, "1.6,1.2"); f.line(122, 124, 122, 150, INK, .4, "1.6,1.2")
    f.text(114, 158, 3, "bico: dobre ao meio e cole as duas abas no rosto")
B = "#eda08f"
TOYS = [
 dict(id="nina", nome="Nina", papel="Levantadora, camisa 3", num="3", cor_num="#ffffff", pele="#f0c3a0", blush=B, cabelo="#5a3423", camisa="#2f6fb0", detalhe="#ffd9a0", calcao="#20344f", tenis="#f7e9c8", mechas=4, franja=13, extra=rabo),
 dict(id="teo", nome="Téo", papel="Líbero, camisa 5", num="5", cor_num="#2b4162", pele="#d9a27a", blush="#c97e62", cabelo="#2a2430", camisa="#f2c14e", detalhe="#e2574c", calcao="#2b4162", tenis="#ffffff", mechas=3, franja=15, boca="aberta", extra=topete),
 dict(id="caio", nome="Caio", papel="Central, camisa 14", num="14", cor_num="#ffffff", pele="#8a5a3c", blush="#a9644a", cabelo="#211a1a", camisa="#3f9c86", detalhe="#fff3d0", calcao="#17343a", tenis="#e8e3d6", mechas=8, franja=8, faixa=True, extra=nuvem),
 dict(id="bia", nome="Bia", papel="Ponteira, camisa 8", num="8", cor_num="#ffffff", pele="#b97a50", blush="#d17c62", cabelo="#2b1a1c", camisa="#7a5cc0", detalhe="#ffd166", calcao="#2a2140", tenis="#ffffff", mechas=6, franja=11, sobr=1.6, boca="aberta", extra=coques),
 dict(id="capi", nome="Capi", papel="Capivara, técnica da equipe", num="1", cor_num="#17343a", bicho="capivara", pele="#a8744a", blush="#d08a66", cabelo="#6b4630", camisa="#9fd3c7", detalhe="#f08a24", calcao="#385170", tenis="#6b4630", extra=capi),
 dict(id="tuco", nome="Tuco", papel="Tucano, mascote da torcida", num="10", cor_num="#ffffff", bicho="tucano", manto="#24242c", pele="#24242c", blush="#f59a23", cabelo="#24242c", camisa="#c8375d", detalhe="#8fd6d2", calcao="#33334a", tenis="#f59a23", extra=bico)]
if __name__ == "__main__":
    os.makedirs(OUT, exist_ok=True)
    for t in TOYS: boneco(t)
