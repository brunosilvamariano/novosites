"""Prepare the presentation SVG from the downloaded brand reference."""
from pathlib import Path
import xml.etree.ElementTree as ET
import json, re

folder = Path(__file__).resolve().parents[1] / 'public/brand/wooplimp'
source = ET.parse(folder/'wooplimp-tracado-original.svg').getroot()
symbol = []
for node in source:
    if node.tag.endswith('path'):
        transform = re.search(r'translate\(([-\d.]+)',node.get('transform',''))
        if transform and float(transform[1]) < 80:
            symbol.append(ET.tostring(node,encoding='unicode').replace('ns0:','').replace(' xmlns:ns0="http://www.w3.org/2000/svg"',''))

wordmark = '''<g fill="#283F80">
<path transform="translate(83 47) scale(.9474 1)" d="M0 0H7L12 19 17 0H22L27 19 31 0H38L29 30H23L19 16 15 30H9Z"/>
<path fill-rule="evenodd" d="M150 62a14 15 0 1 1-28 0 14 15 0 1 1 28 0ZM143 62a7 8 0 1 0-14 0 7 8 0 1 0 14 0Z"/>
<path fill-rule="evenodd" d="M181 62a14 15 0 1 1-28 0 14 15 0 1 1 28 0ZM174 62a7 8 0 1 0-14 0 7 8 0 1 0 14 0Z"/>
<path fill-rule="evenodd" d="M185 47h10c15 0 15 22 0 22h-3v8h-7V47Zm7 7v8h3c6 0 6-8 0-8h-3Z"/>
</g><g fill="#639ACB"><path d="M209 47h7v24h8v6h-15V47Zm17 0h6v30h-6V47Zm11 30V47h7l8 14 8-14h7v30h-7V60l-8 13-8-13v17h-7Z"/><path fill-rule="evenodd" d="M272 47h10c15 0 15 22 0 22h-3v8h-7V47Zm7 7v8h3c6 0 6-8 0-8h-3Z"/></g>'''

def lettering(data, x, y, width, height):
    points = data['points']
    if isinstance(points[0], (int,float)):
        points = list(zip(points[::2],points[1::2]))
    types = data['types']
    commands = []
    index = 0
    point = lambda value: f'{value[0]:.4f} {value[1]:.4f}'
    while index < len(types):
        kind = types[index] & 7
        if kind == 0:
            commands.append('M'+point(points[index])); index += 1
        elif kind == 1:
            commands.append('L'+point(points[index]))
            if types[index] & 128: commands.append('Z')
            index += 1
        elif kind == 3:
            commands.append('C'+' '.join(point(p) for p in points[index:index+3]))
            if types[index+2] & 128: commands.append('Z')
            index += 3
        else: index += 1
    bx,by,bw,bh = data['bounds']
    return f'<path fill="#F7AD53" fill-rule="evenodd" transform="translate({x} {y}) scale({width/bw:.6f} {height/bh:.6f}) translate({-bx} {-by})" d="{" ".join(commands)}"/>'

fonts = json.loads((folder/'lettering-paths.json').read_text(encoding='utf-8-sig'))
header = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="3 25 294 85" width="1176" height="340" role="img" aria-labelledby="logo-title"><title id="logo-title">WOOPLIMP — reprodução vetorial baseada na marca original</title>'
svg = header + ''.join(symbol) + wordmark + lettering(fonts[0],85,83,192,8) + lettering(fonts[1],85,96,160,8) + '</svg>'
(folder/'wooplimp-vetorial.svg').write_text(svg,encoding='utf-8')
icon_header = header.replace('viewBox="3 25 294 85" width="1176" height="340"','viewBox="3 25 76 85" width="304" height="340"')
(folder/'wooplimp-simbolo.svg').write_text(icon_header+''.join(symbol)+'</svg>',encoding='utf-8')
print('Saved outlined SVG logo and symbol; no bitmap or font dependency.')
