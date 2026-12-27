"""Run with Pillow and Node from repository root."""
import json, subprocess, math, hashlib
from PIL import Image, ImageDraw, ImageFont
from pathlib import Path
ink='#151514'
cream='#fff7e7'
coral='#ff5139'
def f(n,mono=False):
    return ImageFont.truetype('fonts/'+('IBMPlexMono-Regular' if mono else 'Pretendard-Bold')+'.ttf',n)
def mark(d,x,y,s):
    d.text((x,y),'f',font=f(s),fill=cream,anchor='lt')
    d.text((x+s*.37,y),'1',font=f(int(s*.4)),fill=coral,anchor='lt')
avatar=Image.new('RGB',(1080,1080),ink)
mark(ImageDraw.Draw(avatar),276,228,825)
avatar.save('assets/avatar.png')
terms=json.loads(subprocess.check_output(['node','-e',"global.window={};require('./assets/glossary-data.v3.js');console.log(JSON.stringify(window.F00T_GLOSSARY.terms))"]))
headlines={'the-90-percent-margin-is-dead':'What happens when AI usage doubles?', 'the-forgetting-problem':'Why do AI agents forget?', 'robots-cant-read-the-internet':'Where do robots get training data?', 'top-30-unicorns':'Inside the top 30 unicorns', 'post-money-valuation':'What does a $10M check buy?', 'databricks':'How Databricks makes money'}
def card(slug,title,section):
    home=slug=='home'
    k=int(hashlib.sha256(slug.encode()).hexdigest()[:4],16)
    bg,fg=(ink,cream) if home or k%2 else (cream,ink)
    im=Image.new('RGB',(1200,630),bg)
    d=ImageDraw.Draw(im)
    d.text((66,53),'f00tnotes',font=f(47),fill=fg,anchor='lt')
    d.text((283,48),'1',font=f(23),fill=coral,anchor='lt')
    d.line((66,130,1134,130),fill=fg,width=2)
    title=headlines.get(slug,title)
    for size in range(91,25,-1):
        lines=['']
        for word in title.split():
            if f(size).getlength((lines[-1]+' '+word).strip())>657 and lines[-1]: lines.append('')
            lines[-1]=(lines[-1]+' '+word).strip()
        if len(lines)*size*1.07<=326 and all(f(size).getlength(l)<=657 for l in lines): break
    for j,line in enumerate(lines):
        d.text((62,335+(j-len(lines)/2)*size*1.07),line,font=f(size),fill=fg,anchor='lt')
    d.text((66,554),section.upper(),font=f(23,True),fill=fg,anchor='lt')
    if home:
        for j in range(6):
            d.polygon([(756,418-j*45),(940,344-j*45),(1130,418-j*45),(940,492-j*45)],fill=coral if j==2 else cream,outline=ink,width=5)
    elif slug=='post-money-valuation':
        for j,p in enumerate([.2,1/6]):
            y=174+j*199
            d.ellipse((770,y,929,y+159),fill=fg)
            d.pieslice((770,y,929,y+159),-90,-90+360*p,fill=coral)
            d.ellipse((802,y+32,897,y+127),fill=bg)
            d.text((953,y+58),['20%','16.7%'][j],font=f(54),fill=fg,anchor='lt')
        d.text((776,556),'ILLUSTRATIVE',font=f(20,True),fill=fg,anchor='lt')
    else:
        for j in range(16):
            t=j/15
            color=coral if j in (5,6,7) else fg
            x=756+23*j
            h=42+int(250*(.5+.5*math.cos(5*t+k%9))**2)
            d.rounded_rectangle((x,350-h/2,x+15,350+h/2),7,fill=color)
    im.save('assets/og-image.png' if home else 'assets/share/'+slug+'.png')
card('home','The numbers behind tech headlines.','Research for founders and investors')
for p in json.loads(Path('_admin/posts/index.json').read_text()):
    card(p['id'],p['title'],'Research  /  '+p['category'])
for t in terms:
    card(t['slug'],t['term'],'Notes  /  '+t['category'])
card('databricks','','Company research')
