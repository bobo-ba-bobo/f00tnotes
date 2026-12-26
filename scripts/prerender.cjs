// Run from the repository root after editing the glossary or English Markdown.
const fs=require('fs'),marked=require('../assets/marked.min.js');
global.window={};
require('../assets/glossary-data.v3.js');
const posts=require('../_admin/posts/index.json');
const terms=window.F00T_GLOSSARY.terms;
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const base='https://www.f00tnotes1.com';
function render(route,title,desc,body,post){
  const id=route.split('/').pop();
  const path=route.slice(1)+'.html';
  const image=base+'/assets/share/'+id+'.png';
  if(!fs.existsSync('assets/share/'+id+'.png')) throw Error('Missing share image for '+id);
  const schema={'@context':'https://schema.org','@type':post?'Article':'DefinedTerm',name:title,description:desc,url:base+route,image,inLanguage:'en'};
  if(post)Object.assign(schema,{headline:title,datePublished:post.createdAt,author:{'@type':'Organization',name:'f00tnotes¹',url:base+'/about'}});
  const block='<!-- prerender -->'+body+'<!-- /prerender -->';
  const html=fs.readFileSync(path,'utf8')
    .replace(/<script type="application\/ld\+json">.*?<\/script>\n/g,'')
    .replace('</head>',()=>'<script type="application/ld+json">'+JSON.stringify(schema).replaceAll('<','\\u003c')+'</script>\n</head>')
    .replace(/(<meta (?:property="og:image"|name="twitter:image") content=")[^"]+/g,(_,prefix)=>prefix+image)
    .replace(/<h1 ([^>]*id="(?:g-title|art-title)"[^>]*)>.*?<\/h1>/,(_,attrs)=>'<h1 '+attrs+'>'+esc(title)+'</h1>')
    .replace(/<p>Loading…<\/p>|<!-- prerender -->[\s\S]*?<!-- \/prerender -->/,()=>block);
  if(!html.includes(block))throw Error(path);
  fs.writeFileSync(path,html);
}
for(const t of terms){
 const body=[t.hover,...(t.body||[]),...(t.sections||[]).flatMap(s=>[s.heading,...s.paragraphs])].map(p=>'<p>'+esc(p)+'</p>').join('');
 render('/notes/'+t.slug,t.term,t.hover,body+'<a href="'+esc(t.research.url)+'">'+esc(t.research.label)+'</a>');
}
for(const post of posts.filter(p=>p.status==='published'&&p.id!=='top-30-unicorns')){
 const md=fs.readFileSync('research/posts/'+post.id+'.en.md','utf8');
 render(post.url,md.split('\n')[0].slice(2),post.description,marked.parse(md.slice(md.indexOf('\n---\n')+5)),post);
}
