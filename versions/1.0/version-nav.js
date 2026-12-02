(function(){
 const current=document.documentElement.dataset.materialVersion||'1.0';
 const root=new URL(document.documentElement.dataset.siteRoot||'./',location.href);
 const file=location.pathname.split('/').pop()||'index.html';
 document.querySelectorAll('[data-material-label]').forEach(el=>el.textContent='材料版本 '+current);
 const nav=document.querySelector('.workspace-switcher');if(!nav)return;
 const menu=document.createElement('details');menu.className='material-versions';
 const summary=document.createElement('summary');summary.textContent='版本 '+current;menu.append(summary);
 const panel=document.createElement('div');panel.className='version-options';menu.append(panel);nav.append(menu);
 function render(manifest){
  panel.replaceChildren();const title=document.createElement('p');title.textContent='材料版本 · 保留每次改版';panel.append(title);
  for(const item of [...manifest.versions].reverse()){
   const link=document.createElement('a');link.textContent=item.id+' · '+item.title;link.href=new URL(item.path+file,root).href+location.hash;
   if(item.id===current)link.setAttribute('aria-current','page');
   link.addEventListener('click',()=>{link.hash=location.hash});panel.append(link);
  }
  const latest=document.createElement('a');latest.textContent='打开最新版 '+manifest.latest;latest.href=new URL(file,root).href+location.hash;latest.addEventListener('click',()=>{latest.hash=location.hash});panel.append(latest);
 }
 render({latest:current,versions:[{id:current,title:'当前材料',path:'versions/'+current+'/'}]});
 fetch(new URL('versions.json',root)).then(r=>{if(!r.ok)throw Error();return r.json()}).then(render).catch(()=>{});
 document.addEventListener('click',e=>{if(!menu.contains(e.target))menu.open=false});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')menu.open=false});
})();
