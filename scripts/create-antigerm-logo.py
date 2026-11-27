"""Reconstruct the client's mark as editable vector geometry and font outlines."""
from pathlib import Path
import sys
sys.path.insert(0,str(Path('tmp/antigerm-tools').resolve()))
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.transformPen import TransformPen

root=Path(__file__).resolve().parents[1]
out=root/'public/brand/antigerm'
font=TTFont(root/'tmp/antigerm-regular.woff')
glyphs=font.getGlyphSet(); cmap=font.getBestCmap()
def text(value,x,y,width,height,fill='#ffffff'):
    pen=SVGPathPen(glyphs); bounds=BoundsPen(glyphs); cursor=0
    for char in value:
        name=cmap.get(ord(char),'space')
        transform=(1,0,0,1,cursor,0)
        glyphs[name].draw(TransformPen(pen,transform))
        glyphs[name].draw(TransformPen(bounds,transform))
        cursor+=font['hmtx'][name][0]
    a,b,c,d=bounds.bounds
    return f'<path fill="{fill}" transform="translate({x} {y}) scale({width/(c-a):.7f} {-height/(d-b):.7f}) translate({-a} {-d})" d="{pen.getCommands()}"/>'

sofa='''<g fill="#FFBA00">
<path d="M137 73h97q13 0 13 14v43q-43-1-88 5v-27q0-20-22-31Z"/>
<path d="M266 73h98q-22 10-22 35v27q-45-6-89-5V87q0-14 13-14Z"/>
<path d="M125 81c-16 0-28 11-28 26 0 12 7 21 19 27l7 44q2 13 15 13h225q13 0 15-13l7-44c12-6 18-15 18-27 0-15-12-26-28-26-16 0-27 13-27 31v28q-96-11-196 0v-28c0-18-11-31-27-31Z"/>
<path d="M152 198h13l-12 10q-10 5-7-2Zm184 0h13l6 8q2 7-8 2Z"/>
</g><g fill="#fff">
<path d="M79 148q4 13 17 17-13 4-17 17-4-13-17-17 13-4 17-17Zm20-6q2 6 8 8-6 2-8 8-2-6-8-8 6-2 8-8Zm3 30q3 8 11 11-8 3-11 11-3-8-11-11 8-3 11-11Z"/>
<path d="M421 148q4 13 17 17-13 4-17 17-4-13-17-17 13-4 17-17Zm-20-6q2 6 8 8-6 2-8 8-2-6-8-8 6-2 8-8Zm-3 30q3 8 11 11-8 3-11 11-3-8-11-11 8-3 11-11Z"/>
</g>'''
register='<circle cx="461" cy="246" r="14" fill="none" stroke="#fff" stroke-width="3"/><path d="M455 254v-16h6c7 0 7 8 0 8h-6m6 0 6 8" fill="none" stroke="#fff" stroke-width="2.5" stroke-linejoin="round"/>'
def svg(box,content,title):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{box}" role="img" aria-label="{title}"><title>{title}</title>{content}</svg>'
master=sofa+text('ANTI GERM',59,230,377,70)+register+'<path d="M79 328h342" fill="none" stroke="#FFBA00" stroke-width="8" stroke-linecap="round"/>'+text('LIMPEZA PROFISSIONAL',88,361,324,28)+text('DE ESTOFOS',168,409,164,28)
(out/'antigerm-logo.svg').write_text(svg('45 60 440 390',master,'AntiGerm — Limpeza profissional de estofos'),encoding='utf-8')
header='<g transform="translate(-17 23) scale(.48)">'+sofa+'</g>'+text('ANTI GERM',220,29,390,65)+'<circle cx="628" cy="40" r="11" fill="none" stroke="#fff" stroke-width="2"/>'+text('R',623,34,10,13)+'<path d="M220 111h420" stroke="#FFBA00" stroke-width="4" stroke-linecap="round"/>'+text('LIMPEZA PROFISSIONAL DE ESTOFOS',222,129,418,23)
(out/'antigerm-header.svg').write_text(svg('5 5 650 155',header,'AntiGerm — Limpeza profissional de estofos'),encoding='utf-8')
(out/'antigerm-simbolo.svg').write_text(svg('65 -35 370 370',sofa,'AntiGerm'),encoding='utf-8')
print('Created AntiGerm master, horizontal header and symbol: SVG outlines only.')
