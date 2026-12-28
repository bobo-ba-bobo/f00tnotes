"""Run with Pillow and Node from repository root."""
import json, subprocess, math, hashlib
from PIL import Image, ImageDraw, ImageFont
from pathlib import Path
ink='#151514'
cream='#fff7e7'
coral='#ff5139'
def f(n,mono=False):
    return ImageFont.truetype('fonts/'+('IBMPlexMono-Regular' if mono else 'Pretendard-Bold')+'.ttf',n)
# Reuse the original lettering and superscript from the site wordmark.
logo=Image.open('assets/f00tnotes-logo.png').convert('RGB')
red='#fa3030'
r,g,b=logo.split()
def mask(channel,box,peak):
    part=channel.crop(box).point(lambda v:max(0,(v-17)*255/(peak-17)))
    return part.crop(part.getbbox())
letter=mask(g,(0,0,51,115),255)
one=mask(r,(507,0,538,115),250)
wordmark=mask(g,(0,0,506,115),255)
def stamp(im,m,x,y,h,color):
    m=m.resize((round(m.width*h/m.height),h),Image.Resampling.LANCZOS)
    im.paste(color,(x,y,x+m.width,y+h),m)
    return x+m.width
avatar=Image.new('RGB',(1080,1080),ink)
edge=stamp(avatar,letter,350,244,604,cream)
stamp(avatar,one,edge+30,229,204,red)
avatar.save('assets/avatar.png')
terms=json.loads(subprocess.check_output(['node','-e',"global.window={};require('./assets/glossary-data.v3.js');console.log(JSON.stringify(window.F00T_GLOSSARY.terms))"]))
headlines={'the-90-percent-margin-is-dead':'인공지능 사용량이 두 배가 되면?', 'the-forgetting-problem':'인공지능은 왜 어제의 일을 잊을까?', 'robots-cant-read-the-internet':'로봇은 어디서 배울까?', 'top-30-unicorns':'세계 비상장 기업 가치 상위 30곳', 'post-money-valuation':'천만 달러를 투자하면 지분은 얼마일까?', 'databricks':'데이터브릭스는 어떻게 돈을 벌까?'}
def card(slug,title,section):
    home=slug=='home'
    k=int(hashlib.sha256(slug.encode()).hexdigest()[:4],16)
    bg,fg=(ink,cream) if home or k%2 else (cream,ink)
    im=Image.new('RGB',(1200,630),bg)
    d=ImageDraw.Draw(im)
    edge=stamp(im,wordmark,66,53,44,fg)
    stamp(im,one,edge+3,51,15,red)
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
    d.text((66,554),section,font=f(23),fill=fg,anchor='lt')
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
        d.text((776,556),'가상 사례',font=f(20),fill=fg,anchor='lt')
    else:
        for j in range(16):
            t=j/15
            color=coral if j in (5,6,7) else fg
            x=756+23*j
            h=42+int(250*(.5+.5*math.cos(5*t+k%9))**2)
            d.rounded_rectangle((x,350-h/2,x+15,350+h/2),7,fill=color)
    im.save('assets/og-image.png' if home else 'assets/share/'+slug+'.png')
card('home','기술과 비즈니스, 숫자 뒤의 이야기','리서치  /  개념 사전  /  벤처투자 수업')
for p in json.loads(Path('_admin/posts/index.json').read_text()):
    card(p['id'],p['title'],'리서치')
for t in terms:
    card(t['slug'],t.get('term_ko') or t['term'],'개념 사전')
card('databricks','','기업 분석')
card('venture','그때, 당신이라면 투자했을까요?','벤처투자 수업  /  사례와 공시 분석')
