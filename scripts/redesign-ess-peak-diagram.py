"""Replace only the page-02 figure in the current NL/EN ESS brochures.
Vector flow widths encode the 60 kW grid / 90 kW shortfall or storage split.
Run with the same current brochure files; all other pages remain untouched.
"""
from pathlib import Path
from io import BytesIO
import shutil
import pymupdf as fitz
from reportlab.pdfgen import canvas
from reportlab.lib.colors import HexColor
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
ROOT=Path(__file__).resolve().parents[1]
TMP=Path('/private/tmp/stroom-ess-page02');TMP.mkdir(exist_ok=True)
W,H=595.2756,841.8898
PAPER='#f5f4ef';INK='#152f39';MUTED='#526863';GREEN='#637d51';PALE='#e8ecdf';RED='#a65e49';LINE='#d1d8cc'
for name,file in [('Inter','inter-regular.ttf'),('Bold','inter-semibold.ttf')]:pdfmetrics.registerFont(TTFont(name,str(ROOT/'apps/hospitality/assets'/file)))
def text(c,x,y,s,size=10,color=INK,bold=False):
 c.setFillColor(HexColor(color));c.setFont('Bold' if bold else 'Inter',size);c.drawString(x,H-y,s)
def line(c,x,y,xx,yy,color=LINE,width=.7):
 c.setStrokeColor(HexColor(color));c.setLineWidth(width);c.line(x,H-y,xx,H-yy)
def box(c,x,y,w,h,color,r=8):
 c.setFillColor(HexColor(color));c.roundRect(x,H-y-h,w,h,r,fill=1,stroke=0)
def ribbon(c,x0,y0,x1,y1,h,color,dashed=False):
 p=c.beginPath();p.moveTo(x0,H-y0);d=(x1-x0)*.55
 p.curveTo(x0+d,H-y0,x1-d,H-y1,x1,H-y1)
 p.lineTo(x1,H-y1-h)
 p.curveTo(x1-d,H-y1-h,x0+d,H-y0-h,x0,H-y0-h);p.close()
 c.saveState();c.setFillColor(HexColor(color));c.setStrokeColor(HexColor(RED));c.setLineWidth(.8)
 if dashed:c.setDash(3,3)
 c.drawPath(p,fill=1,stroke=1 if dashed else 0);c.restoreState()
def arrow(c,x,y,color):
 c.setStrokeColor(HexColor(color));c.setLineWidth(1.2)
 line(c,x-4,y-4,x,y,color,1.2);line(c,x,y,x-4,y+4,color,1.2)
def tower(c,x,y):
 # A restrained, precise pylon glyph; the diagram carries the visual weight.
 for a,b,aa,bb in [(10,0,2,29),(10,0,18,29),(5,9,15,9),(2,17,18,17),(0,23,20,23),(5,18,16,27),(15,18,4,27),(7,10,14,17),(13,10,6,17)]:
  line(c,x+a,y+b,x+aa,y+bb,MUTED,1)
 for dx in [1,19]:line(c,x+dx,y+23,x+dx,y+27,MUTED,.8)
def building(c,x,y):
 # Filled isometric volumes rather than the old outline-only factory symbol.
 def poly(points,fill):
  p=c.beginPath();p.moveTo(x+points[0][0],H-y-points[0][1])
  for a,b in points[1:]:p.lineTo(x+a,H-y-b)
  p.close();c.setFillColor(HexColor(fill));c.drawPath(p,fill=1,stroke=0)
 poly([(0,8),(21,3),(33,10),(12,15)],'#c6cebe')
 poly([(0,8),(12,15),(12,31),(0,24)],'#809179')
 poly([(12,15),(33,10),(33,26),(12,31)],'#aab89e')
 for dx in [16,23,29]:
  yy=16-(dx-16)*.235
  poly([(dx,yy),(dx+2.6,yy-.6),(dx+2.6,yy+4),(dx,yy+4.6)],INK)
 poly([(18,24),(24,22.6),(24,28.2),(18,29.6)],INK)
def battery(c,x,y):
 # Small dimensional ESS cabinet with the product's distinctive round display.
 def poly(points,fill):
  p=c.beginPath();p.moveTo(x+points[0][0],H-y-points[0][1])
  for a,b in points[1:]:p.lineTo(x+a,H-y-b)
  p.close();c.setFillColor(HexColor(fill));c.drawPath(p,fill=1,stroke=0)
 poly([(0,4),(12,0),(23,3),(11,7)],'#e4e6df')
 poly([(0,4),(11,7),(11,32),(0,29)],'#b9c1b2')
 poly([(11,7),(23,3),(23,28),(11,32)],'#f1f2eb')
 line(c,x+11,y+32,x+23,y+28,INK,1.3)
 c.setStrokeColor(HexColor(GREEN));c.setFillColor(HexColor(INK));c.setLineWidth(1.2);c.circle(x+17,H-y-15,3.2,fill=1,stroke=1)
 for dy in [23,25,27]:line(c,x+13,y+dy,x+21,y+dy-2,MUTED,.45)
def figure(lang):
 en=lang=='EN';b=BytesIO();c=canvas.Canvas(b,pagesize=(W,H))
 for n,x in enumerate([38,306]):
  box(c,x,282,251.3,280,'#ffffff')
  text(c,x+17,307,('With ESS 261' if en else 'Met ESS 261') if n else ('Without storage' if en else 'Zonder opslag'),13,bold=True)
  text(c,x+17,324,('Peak demand' if en else 'Piekvraag')+' · 150 kW',9,MUTED)
  line(c,x+17,336,x+234,336)
  # At the output, 24 + 36 = 60 pt: exact 40% grid / 60% storage proportion.
  ribbon(c,x+95,363,x+211,374,24,INK)
  ribbon(c,x+95,446,x+211,398,36,GREEN if n else '#f1e4dc',not n)
  arrow(c,x+181,386,'#ffffff');arrow(c,x+181,419,'#ffffff' if n else RED)
  box(c,x+211,374,8,24,INK,0)
  box(c,x+211,398,8,36,GREEN if n else '#d3a08d',0)
  tower(c,x+17,350)
  text(c,x+44,359,'GRID' if en else 'NET',7.4,MUTED,True)
  text(c,x+44,380,'60',21,bold=True);text(c,x+73,380,'kW',8,MUTED)
  battery(c,x+16,440) if n else None
  text(c,x+44,432,('ESS 261' if n else 'SHORTFALL' if en else 'TEKORT'),7.4,GREEN if n else RED,True)
  text(c,x+44,455,'90',21,GREEN if n else RED,True);text(c,x+73,455,'kW',8,MUTED)
  # Output gauge and outcome are visually aligned between the two panels.
  building(c,x+197,340)
  text(c,x+163,481,'150 kW',12,bold=True)
  text(c,x+17,510,('Demand covered' if en else 'Volledige vraag gedekt') if n else ('90 kW unavailable' if en else '90 kW niet beschikbaar'),10.3,GREEN if n else RED,True)
  # The identical demand bar makes the capacity gap visible without reading.
  box(c,x+17,526,217,9,'#f1e4dc',4)
  box(c,x+17,526,86.8,9,INK,4)
  box(c,x+105.8,526,128.2,9,GREEN if n else '#d3a08d',4)
  if n:
   # Quiet status check, not an ornamental icon.
   line(c,x+217,507,x+222,512,GREEN,1.7);line(c,x+222,512,x+230,501,GREEN,1.7)
  else:
   line(c,x+221,502,x+229,510,RED,1.5);line(c,x+229,502,x+221,510,RED,1.5)
 # Energy requirement, a single quiet calculation strip with generous type spacing.
 box(c,38,580,519.3,65,PALE)
 text(c,53,598,'BATTERY ENERGY' if en else 'ENERGIE UIT DE BATTERIJ',7.2,MUTED,True)
 text(c,53,625,'90 kW',21,bold=True);text(c,152,625,'×',16,MUTED)
 text(c,182,625,'45 min',21,bold=True);text(c,284,625,'=',16,MUTED)
 text(c,314,626,'67.5 kWh' if en else '67,5 kWh',28,GREEN,True)
 text(c,38,658,'Delivered energy; allow extra for conversion losses.' if en else 'Geleverde energie; houd extra ruimte voor omzettingsverlies.',8.8,MUTED)
 c.save();return fitz.open(stream=b.getvalue(),filetype='pdf')
for lang in ['NL','EN']:
 name=f'Stroomlijnen-ESS-261-Brochure-{lang}.pdf';path=ROOT/'apps/docs/static/brochures'/name
 backup=TMP/name
 shutil.copyfile(path,backup)
 doc=fitz.open(backup);page=doc[1]
 page.add_redact_annot(fitz.Rect(37,280,558,662),fill=tuple(int(PAPER[i:i+2],16)/255 for i in [1,3,5]));page.apply_redactions(images=2,graphics=1,text=0)
 overlay=figure(lang);page.show_pdf_page(page.rect,overlay,0)
 out=TMP/f'updated-{name}';doc.save(out,garbage=4,deflate=True);doc.close()
 updated=fitz.open(out);original=fitz.open(backup)
 for i in range(len(original)):
  if i!=1:assert original[i].get_pixmap().samples==updated[i].get_pixmap().samples,(lang,i)
 assert all(v in updated[1].get_text() for v in ['60','90','150 kW','45 min','67.5 kWh' if lang=='EN' else '67,5 kWh'])
 updated[1].get_pixmap(matrix=fitz.Matrix(1.8,1.8)).save(TMP/f'page02-{lang}.png')
 shutil.copyfile(out,path)
 print('Updated',lang,'page 02; other seven pages unchanged')
