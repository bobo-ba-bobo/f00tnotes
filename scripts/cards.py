"""Regenerate social cards from the repository root using Pillow and Node."""
from PIL import Image, ImageDraw, ImageFont
import json, subprocess, math
terms=json.loads(subprocess.check_output(['node','-e',"global.window={};require('./assets/glossary-data.v3.js');console.log(JSON.stringify(window.F00T_GLOSSARY.terms))"]))
posts=json.load(open('_admin/posts/index.json'))
def font(size,mono=False):
 return ImageFont.truetype('fonts/'+('IBMPlexMono-Regular' if mono else 'Pretendard-SemiBold')+'.ttf',size)
def card(slug,title,section,i):
 im=Image.new('RGB',(1200,630),'#111613')
 d=ImageDraw.Draw(im)
 ink=['#b8c7ff','#ffa681','#ebd38e','#c7f49f','#b4e2cd'][i]
 d.text((64,44),'f00tnotes¹',font=font(42),fill='#f2f3eb')
 d.text((64,544),section.upper(),font=font(24,True),fill=ink)
 d.line((64,513,1136,513),fill='#516156')
 for j in range(24):
  x=817+j*13
  if i==0:d.ellipse((x-32,157,x+32,449),outline=ink,width=2)
  if i==1:
   pts=[(x+68*math.cos(j*.14+k*math.pi/2),310+68*math.sin(j*.14+k*math.pi/2)) for k in range(5)]
   d.line(pts,fill=ink,width=2)
  if i==2:d.line((x,450,x,421-260*math.exp(-j/6)),fill=ink,width=8)
  if i==3:d.line([(800+k,300+(j-12)*11*math.cos(k/110)+44*math.sin(k/100)) for k in range(345)],fill=ink,width=2)
  if i==4:d.arc((805,132+j*6,1130,341+j*6),10,194,fill=ink,width=2)
 for size in range(82,34,-2):
  f=font(size);lines=['']
  for word in title.split():
   if f.getlength(lines[-1]+' '+word)>670 and lines[-1]:lines.append('')
   lines[-1]=(lines[-1]+' '+word).strip()
  if len(lines)*size*1.16<=322 and max(map(f.getlength,lines))<=680:break
 for n,line in enumerate(lines):d.text((63,300+(n-len(lines)/2)*size*1.16),line,font=f,fill='#edf2ea')
 im.save('assets/share/'+slug+'.png',optimize=True)
for i,p in enumerate(posts):card(p['id'],p['title'],'Research   /   '+p['category'],i)
for t in terms:card(t['slug'],t['term'],'Notes   /   '+t['category'],4)
