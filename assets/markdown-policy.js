/* Single tildes are literal in Korean number ranges; use ~~ for deletion.
   Apply this policy to the browser renderer and prerenderer alike. */
(function(root,factory){
  if(typeof module==='object'&&module.exports)module.exports=factory;
  else if(root.marked)factory(root.marked);
})(typeof globalThis!=='undefined'?globalThis:this,function(marked){
  marked.use({tokenizer:{del:function(src){
    if(!src.startsWith('~~'))return undefined;
    return false; // fall back to Marked's normal double-tilde tokenizer
  }}});
  return marked;
});
