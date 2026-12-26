// Vercel runtime logs. Only emit allowlisted fields, never raw input.
const essays = require('../_admin/posts/index.json').filter(p=>p.status==='published').map(p=>p.url);
global.window = {};
require('../assets/glossary-data.v3.js');
const pages = new Set(['/','/about','/notes','/research','/startupdb','/startupdb/databricks',
  ...essays,...window.F00T_GLOSSARY.terms.map(t=>'/notes/'+t.slug)]);
delete global.window;
const events = ['view','visible_30s','half','near_end','note_to_essay','rss_click','substack_click','instagram_click','copy_link','share_return','next_essay','calculator_used'];
const sources = ['instagram','threads','x','newsletter','linkedin','search','rss','direct','internal','other'];
module.exports = (req,res)=>{
  if(req.method!=='POST') return res.status(405).end();
  if(req.headers.origin!=='https://www.f00tnotes1.com' || req.headers['content-type']!=='application/json') return res.status(403).end();
  const {event,path,source}=req.body||{};
  if(!events.includes(event)||!pages.has(path)||!sources.includes(source)) return res.status(400).end();
  console.log('readership',JSON.stringify({event,path,source}));
  return res.status(204).end();
};
