"""Dimensioned vector axonometric view of the user's 160 kW chassis.
Source: Attachment 3, 40–480 kW DC charger user manual, figures 2.1.2
(100–180 kW chassis, printed p16) and 2.4.1 (clearances, printed p26).
Only brochure p05 figures and the corresponding p04 dimensions row change.
"""
from pathlib import Path
from io import BytesIO
import math,shutil,hashlib
import pymupdf as fitz
from reportlab.pdfgen import canvas
from reportlab.lib.colors import HexColor
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
ROOT=Path(__file__).resolve().parents[1];TMP=Path('/private/tmp/stroom-dc-chassis');TMP.mkdir(exist_ok=True)
W,H=595.2756,841.8898
INK='#152f39';GREEN='#637d51';MUTED='#526863';PAPER='#f5f4ef';LINE='#bac4b3';PANEL='#efede7'
for name,file in [('Inter','inter-regular.ttf'),('Bold','inter-semibold.ttf')]:pdfmetrics.registerFont(TTFont(name,str(ROOT/'apps/hospitality/assets'/file)))
def text(c,x,y,s,size=9,color=INK,bold=False):
 c.setFillColor(HexColor(color));c.setFont('Bold' if bold else 'Inter',size);c.drawString(x,H-y,s)
def line(c,a,b,color=LINE,width=.55):
 c.setStrokeColor(HexColor(color));c.setLineWidth(width);c.line(a[0],H-a[1],b[0],H-b[1])
def poly(c,points,fill,stroke=LINE,width=.5):
 p=c.beginPath();p.moveTo(points[0][0],H-points[0][1])
 for x,y in points[1:]:p.lineTo(x,H-y)
 p.close();c.setFillColor(HexColor(fill));c.setStrokeColor(HexColor(stroke));c.setLineWidth(width);c.drawPath(p,fill=1,stroke=1)
def panel(c,x,y,w,h,fill):
 c.setFillColor(HexColor(fill));c.roundRect(x,H-y-h,w,h,8,fill=1,stroke=0)
def projection(ox,oy,s):return lambda x,y,z:(ox+s*.866*(x+y),oy+s*.35*(x-y)-s*z)
def cuboid(c,P,x0,y0,z0,x1,y1,z1,front='#f8f8f3',side='#d8ddd1',top='#e8ecdf',edge='#879482'):
 poly(c,[P(x1,y0,z0),P(x1,y1,z0),P(x1,y1,z1),P(x1,y0,z1)],side,edge)
 poly(c,[P(x0,y0,z0),P(x1,y0,z0),P(x1,y0,z1),P(x0,y0,z1)],front,edge)
 poly(c,[P(x0,y0,z1),P(x1,y0,z1),P(x1,y1,z1),P(x0,y1,z1)],top,edge)
def charger(c,P):
 # Ground footprint is centred beneath the 750 × 600 cabinet.
 cuboid(c,P,61,18,0,689,582,90,front='#35494a',side='#263b3d',top='#657770')
 cuboid(c,P,0,0,90,750,600,1800)
 # Central fascia and screen, connector holsters, door seam and side ventilation.
 poly(c,[P(250,-1,90),P(500,-1,90),P(500,-1,1800),P(250,-1,1800)],'#465858','#465858')
 for x0,x1,z0,z1 in [(280,470,790,1110),(74,210,630,900),(540,676,630,900)]:
  poly(c,[P(x0,-4,z0),P(x1,-4,z0),P(x1,-4,z1),P(x0,-4,z1)],'#172f36','#89948b')
 poly(c,[P(301,-6,840),P(449,-6,840),P(449,-6,1085),P(301,-6,1085)],'#a5c1bd','#a5c1bd')
 for x in [142,608]:
  poly(c,[P(x-20,-9,640),P(x+25,-9,640),P(x+38,-9,810),P(x-12,-9,820)],'#aeb9af',INK)
 for z in range(230,390,25):line(c,P(751,155,z),P(751,480,z),MUTED,.45)
 line(c,P(751,70,130),P(751,70,1720),LINE,.5)
 # Mounts and 910 × 700 overhead frame; top at 2000, cabinet top at 1800.
 for x in [80,610]:cuboid(c,P,x,150,1800,x+60,450,1950,front='#77877a',side='#546659')
 cuboid(c,P,-80,-50,1950,830,650,2000,front='#42574d',side='#32483f',top='#aab89d',edge='#64795e')
def dimension(c,a,b,label,color=INK,offset=0,size=8.5,background=PANEL):
 line(c,a,b,color,.6);angle=math.atan2(b[1]-a[1],b[0]-a[0])
 for pt,ang in [(a,angle),(b,angle+math.pi)]:
  for off in [-.42,.42]:line(c,pt,(pt[0]+3.6*math.cos(ang+off),pt[1]+3.6*math.sin(ang+off)),color,.6)
 deg=-math.degrees(angle)
 if deg>90:deg-=180
 if deg<-90:deg+=180
 mid=((a[0]+b[0])/2,(a[1]+b[1])/2)
 c.saveState();c.translate(mid[0],H-mid[1]);c.rotate(deg)
 width=pdfmetrics.stringWidth(label,'Bold',size)
 c.setFillColor(HexColor(background));c.rect(-width/2-3,offset-2,width+6,size+4,fill=1,stroke=0)
 c.setFillColor(HexColor(color));c.setFont('Bold',size);c.drawCentredString(0,offset,label);c.restoreState()
def ext(c,P,a,b):line(c,P(*a),P(*b),LINE,.5)
def figure(lang):
 en=lang=='EN';b=BytesIO();c=canvas.Canvas(b,pagesize=(W,H))
 panel(c,38,276,330,270,PANEL);panel(c,382,276,175.3,270,'#eceee6')
 text(c,53,297,'160 kW CHASSIS / MM' if en else '160 kW-CHASSIS / MM',8,GREEN)
 P=projection(146,505,.08);charger(c,P)
 # Overall height and cabinet height, separate left-side dimension lines.
 for xoff,z,label,color in [(-40,2000,'2,000' if en else '2.000',INK),(-18,1800,'1,800' if en else '1.800',GREEN)]:
  a=P(-80,-50,0) if z==2000 else P(0,0,0);b1=P(-80,-50,z) if z==2000 else P(0,0,z)
  aa=(a[0]+xoff,a[1]);bb=(b1[0]+xoff,b1[1]);line(c,a,aa);line(c,b1,bb);dimension(c,aa,bb,label,color,3)
 # Width / depth of canopy, cabinet and mounting base are measured in their own planes.
 for a,b1,aa,bb,label,color in [
  ((-80,-50,2000),(830,-50,2000),(-80,-50,2380),(830,-50,2380),'910',INK),
  ((830,-50,2000),(830,650,2000),(830,-50,2380),(830,650,2380),'700',INK),
  ((0,0,90),(750,0,90),(0,-210,0),(750,-210,0),'750',GREEN),
  ((750,0,90),(750,600,90),(950,0,0),(950,600,0),'600',GREEN),
  ((61,18,0),(689,18,0),(61,-480,0),(689,-480,0),'628',MUTED),
  ((689,18,0),(689,582,0),(1170,18,0),(1170,582,0),'564',MUTED)]:
  ext(c,P,a,aa);ext(c,P,b1,bb);dimension(c,P(*aa),P(*bb),label,color,3)
 # Compact, accurate 3D service-clearance plane (no front/top 2D plan).
 text(c,397,297,'FREE SPACE / MM' if en else 'VRIJE RUIMTE / MM',7.6,GREEN)
 Q=projection(434,438,.028)
 poly(c,[Q(-850,-900,0),Q(1600,-900,0),Q(1600,900,0),Q(-850,900,0)],'#dce4d3',LINE,.6)
 charger(c,Q)
 for a,b1,label in [((0,260,0),(-850,260,0),'850'),((750,260,0),(1600,260,0),'850'),((375,0,0),(375,-900,0),'900'),((375,600,0),(375,900,0),'300')]:
  dimension(c,Q(*a),Q(*b1),label,GREEN,4,8,'#eceee6')
 text(c,397,486,'Front 900 · rear 300' if en else 'Voor 900 · achter 300',8.4,MUTED)
 text(c,397,501,'Each side 850' if en else 'Elke zijkant 850',8.4,MUTED)
 text(c,397,524,'Door and service access' if en else 'Deur- en onderhoudsruimte',7.2,MUTED)
 c.save();return fitz.open(stream=b.getvalue(),filetype='pdf')
def replace_row(page,lang):
 en=lang=='EN';needles=['Dimensions (L × W × H)' if en else 'Afmetingen (L × B × H)','720 × 401 × 2,000 mm' if en else '720 × 401 × 2.000 mm']
 replacements=['Overall (W × D × H)' if en else 'Buitenmaat (B × D × H)','910 × 700 × 2,000 mm' if en else '910 × 700 × 2.000 mm']
 changes=[]
 for old,new in zip(needles,replacements):
  rects=page.search_for(old) or page.search_for(new);assert len(rects)==1,(lang,old,rects)
  rect=rects[0];changes.append((rect,new));page.add_redact_annot(rect+(-.5,-.4,1,.4),fill=tuple(int(PAPER[i:i+2],16)/255 for i in [1,3,5]))
 page.apply_redactions(images=0,graphics=0,text=0)
 page.insert_font(fontname='Inter',fontfile=str(ROOT/'apps/hospitality/assets/inter-regular.ttf'))
 page.insert_font(fontname='InterBold',fontfile=str(ROOT/'apps/hospitality/assets/inter-semibold.ttf'))
 for i,(rect,new) in enumerate(changes):page.insert_text((rect.x0,rect.y1-2.4121),new,fontname='InterBold' if i else 'Inter',fontsize=10,color=(.082,.184,.224) if i else (.318,.388,.373))
for lang in ['NL','EN']:
 name=f'Stroomlijnen-120kW-DC-snellader-Brochure-{lang}.pdf';path=ROOT/'apps/docs/static/brochures'/name
 backup=TMP/f'{hashlib.sha256(path.read_bytes()).hexdigest()[:12]}-{name}'
 if not backup.exists():shutil.copyfile(path,backup)
 doc=fitz.open(backup);p=doc[4]
 p.add_redact_annot(fitz.Rect(37,275,558,547),fill=tuple(int(PAPER[i:i+2],16)/255 for i in [1,3,5]));p.apply_redactions(images=2,graphics=1,text=0)
 overlay=figure(lang);p.show_pdf_page(p.rect,overlay,0);replace_row(doc[3],lang)
 out=TMP/f'updated-{name}';doc.save(out,garbage=4,deflate=True);doc.close()
 new=fitz.open(out);old=fitz.open(backup)
 for i in [0,1,2,5]:assert new[i].get_pixmap().samples==old[i].get_pixmap().samples,(lang,i)
 for i in [3,4]:new[i].get_pixmap(matrix=fitz.Matrix(1.8,1.8)).save(TMP/f'page{i+1}-{lang}.png')
 assert all(v in new[4].get_text() for v in ['910','700','750','600','628','564','850','900','300'])
 shutil.copyfile(out,path);print('Updated',lang,'dimensions and 3D installation figure')
