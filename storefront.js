const $ = s => document.querySelector(s), main = $("main");
const esc = s => String(s).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(String.fromCharCode(34),"&quot;");
const fields = ["Shop name","Public address","Opening hours","Licence number","Licence type","Holder","Issue date","Valid through","Issuing authority","Pharmacist","Registration","Licensed premises","Record status","Phone","Email","Show contact details","Hero heading","Hero emphasis","Hero introduction","Browse button","Medicines heading","About heading","About emphasis","About text","Records heading","Footer about","Caution","Copyright credit","Home link","Licence link","Pharmacist link","Medicines link","Contact link","Record heading","Staff heading","Stock note","About navigation","Visit button","Credentials button","Hero label","Stock label","Records label","Quick links heading","Contact heading","Search button","Search placeholder","Hero image description","Portrait description","Pharmacist note","Qualification","Registering authority","Verification note","Second licence","Licence number","Form / type","Holder","Licensed premises","Issuing authority","Issue date","Valid through","Record status"];
const data = {"profile":["Fern & Field Pharmacy","12 Fern Walk, Lucknow","Daily · 8 am – 10 pm","ILSTR-UP-F20-58473","Form 20","Fern & Field Pharmacy","2025-01-01","2030-01-01","Not issued","A. Fern","Not provided","12 Fern Walk, Lucknow","Illustrative record · Not valid","","","Yes","Everyday care,","close to home.","Find medicines by name or strength and check availability before visiting.","Browse all medicines","Medicine availability","A familiar face","at the counter.","Bring your prescription or the medicine pack when you visit. Our pharmacy team can check the name, strength and pack size with you.","Licence & registration","A sample storefront by Evolix Studio. Pharmacy details, licence records and stock shown here are illustrative.","Stock shown on this preview is illustrative. Prescription medicines are dispensed only with a valid prescription from a registered medical practitioner.","Evolix Studio","Home","Licence","Pharmacist","Medicines","Contact","Retail pharmacy licence","Registered pharmacist","Quantities refer to packs where shown.","Our pharmacy","Visit us","View pharmacy credentials","Community pharmacy","In store","Pharmacy records","Quick links","Contact","Search","Medicine name or strength","Illustrative scene of a pharmacist helping a visitor","Illustrative portrait of a fictional doctor","Fictional record","Not provided","Not provided","Illustrative licence and pharmacist records. Not valid credentials.","Shown","ILSTR-UP-F21-58474","Form 21","Fern & Field Pharmacy","12 Fern Walk, Lucknow","Not issued","2025-02-12","2030-02-11","Illustrative record · Not valid"],"time":1797638400000,"items":[{"name":"Paracetamol","pack":"500 mg · 10 tablets","status":"In stock"},{"name":"Cetirizine","pack":"10 mg · 10 tablets","status":"Low stock"},{"name":"Oral rehydration salts","pack":"21.8 g · Sachet","status":"In stock"},{"name":"Vitamin C","pack":"500 mg · 15 tablets","status":"Out of stock"},{"name":"Saline nasal spray","pack":"0.65% · 20 ml","status":"In stock"},{"name":"Calcium carbonate","pack":"500 mg · 10 tablets","status":"In stock"},{"name":"Antiseptic solution","pack":"100 ml · Bottle","status":"Out of stock"},{"name":"Digital thermometer","pack":"1 unit","status":"In stock"}]};
function storefront(p){
 const dateFor=k=>new Date(data[k]||data.time).toLocaleDateString('en-IN',{timeZone:'Asia/Kolkata',dateStyle:'medium'})
 const changed=new Date(data.updated||data.time).toLocaleString('en-IN',{timeZone:'Asia/Kolkata',dateStyle:'medium',timeStyle:'short'})+' IST'
 const status=p[12]==='Awaiting verification'?'Licence details awaiting verification':p[12]
 const updated=new Date(data.time).toLocaleString('en-IN',{timeZone:'Asia/Kolkata',dateStyle:'medium',timeStyle:'short'})+' IST'
 const glass='<svg width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.8"><circle cx="10" cy="10" r="7"/><path d="M15 15L22 22"/></svg>'
 const lens='<svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/></svg>'
 const mark='<a class="word" href="/"><span class="cross"></span>'+p[0]+'</a>'
 const search=(id,label)=>'<form class="find" role="search">'+glass+'<input type="search" id="'+id+'" aria-label="'+label+'" placeholder="'+p[45]+'" ><button aria-label="Search medicines">'+p[44]+' <span>↗</span></button></form>'
 const rows=(indices)=>indices.map(j=>'<div><dt>'+fields[j]+'</dt><dd>'+p[j]+'</dd></div>').join('')
 const paths=['/','/license-details','/registered-pharmacists','/medicines','/contact'],at=paths.indexOf(location.pathname.replace(/(?:\/index\.html|\.html|\/)$/, "") || "/")
 const link=i=>'<a href="'+paths[i]+'"'+(at===i?' aria-current="page"':'')+'>'+p[28+i]+'</a>'
 document.title=data.profile[28+at]+' | '+data.profile[0]
 const top=`<div id="home"></div><div class="top">${mark}<nav class="links" aria-label="Main">${[0,3,1,2,4].map(link).join("")}</nav><a class="visit" href="/contact">${p[37]} <span>↗</span></a></div>`
 const bottom=`<div id="visit" class="rise"><div class="columns"><div>${mark}<p>${p[25]}</p></div><div><strong>${p[42]}</strong>${paths.map((_,i)=>link(i)).join("")}</div><div><strong>${p[33]}</strong><p>${p[3]}</p><p>Valid through · ${p[7]}</p><p>${status}</p><p>${p[11]}</p></div><div class="addresses"><strong>${p[43]}</strong><p>${p[1]}</p><p>${p[2]}</p>${p[15]==='Yes'?(p[13]?'<a href="tel:'+p[13].replace(/[^+0-9]/g,'')+'">'+p[13]+'</a>':'')+(p[14]?'<a href="mailto:'+p[14]+'">'+p[14]+'</a>':''):''}</div></div>
 <div class="caution">${p[51]}</div><div class="credits"><span>© ${new Date().getFullYear()} ${p[0]} · ${p[27]}</span><span>Last updated ${changed}</span><a href="#home">Back to top ↑</a></div></div>`
 let content
 if(at===0)content=`<div class="hero"><div class="pitch"><div class="kicker"><b></b> ${p[39]}</div><h1><span><span>${p[16]}</span></span><span><em>${p[17]}</em></span></h1><p>${p[18]}</p>${search('query','Find a medicine')}<a class="browse" href="/medicines">${p[19]}　↗</a></div>
 <div class="photo"><div class="frame"><img src="${data.pictures?.hero||'/pharmacy.png'}" alt="${p[46]}"></div><div class="hours">${lens}<div><small>Opening hours</small><strong>${p[2]}</strong><span class="stockline">${data.items.filter(x=>x.status!=='Out of stock').length} of ${data.items.length} items available</span></div></div></div></div>
 
 <div class="preview"><div><div class="kicker">${p[40]}</div><h2>${p[20]}</h2><p>Updated ${updated}</p><a class="browse" href="/medicines">${p[19]}　↗</a></div><div class="picks">${data.items.slice(0,3).map(x=>'<a href="/medicines#q='+encodeURIComponent(x.name)+'"><strong>'+esc(x.name)+'</strong><span class="tag '+(x.status==='Out of stock'?'out':x.status==='Low stock'?'low':'')+'">'+x.status+'</span></a>').join('')||'<p>Check availability at the counter.</p>'}</div></div>
 <div id="about" class="feature"><figure><img loading="eager" src="${data.pictures?.portrait||'/clinician.png'}" alt="${p[47]}"><figcaption>Illustrative image</figcaption></figure><div class="story"><div class="kicker">${p[36]}</div><h2>${p[21]}<br><em>${p[22]}</em></h2><p>${p[23]}</p><a class="browse" href="/license-details">${p[38]}　↗</a><br><a class="browse" href="/registered-pharmacists">${p[34]}　↗</a></div></div>
 
 <div class="tiles"><a href="/license-details"><small>${p[41]}</small><h3>${p[33]} ↗</h3><span>${status}</span></a><a href="/contact"><small>${p[43]}</small><h3>${p[1]} ↗</h3><span>${p[2]}</span></a></div>`
 if(at===3)content=`<div id="medicines" class="block rise"><div class="kicker">${p[40]}</div><div class="bar"><h1>${p[20]}</h1><span>Updated ${updated} <a class="jump" href="#caution">Caution ↓</a></span></div><div class="filters">${search('filter','Filter stock')}<label><input type="checkbox" id="available"> Available only</label><select id="sort" aria-label="Sort medicines"><option value="">Listed order</option><option value="name">Name A–Z</option><option value="stock">Availability</option></select><span id="total" aria-live="polite"></span></div><div id="results"></div><div class="warning" id="caution"><h3>Caution</h3><p>${p[26]}</p><small>${p[35]}</small></div></div>
 `
 if(at===1)content=`<div id="licence" class="block rise"><div class="kicker">${p[41]}</div><h1>${p[24]}</h1><p>${p[51]}</p><div class="records licences"><div class="paper"><div class="bar"><h3>${p[33]} · ${p[4]}</h3><small>${status}</small></div><dl>${rows([0,3,4,5,8,6,7,11])}</dl><p>Updated ${dateFor("primary")}</p></div>${p[52]==='Shown'?'<div class="paper"><div class="bar"><h3>'+p[54]+'</h3><small>'+p[60]+'</small></div><dl>'+rows([0,53,54,55,56,57,58,59])+'</dl><p>Updated '+dateFor("secondary")+'</p></div>':''}</div></div>
 `
 if(at===2)content=`<div class="block personnel"><div class="kicker">${p[41]}</div><h1>${p[34]}</h1><div class="records"><div class="staff" id="pharmacist"><h3>${p[34]}</h3><p>${p[48]}</p>${data.pictures?.staff?'<img width="115" style="border-radius:14px" alt="'+p[9]+'" src="'+data.pictures.staff+'">':''}<dl>${rows([9,49,10,50])}</dl><p>Updated ${dateFor("staff")}</p></div><div class="paper"><h3>${p[24]}</h3><p>${p[51]}</p><a class="browse" href="/license-details">${p[38]} ↗</a></div></div></div>`
 if(at===4)content=`<div class="block contact"><div class="kicker">${p[0]}</div><h1>${p[43]}</h1><div class="records"><div class="paper"><h3>${p[1]}</h3><dl>${rows([2,11])}</dl><div class="channels">${p[15]==='Yes'?(p[13]?'<a href="tel:'+p[13].replace(/[^+0-9]/g,'')+'">'+p[13]+'</a>':'')+(p[14]?'<a href="mailto:'+p[14]+'">'+p[14]+'</a>':''):''}</div><a class="browse" href="/medicines">${p[19]} ↗</a></div><img src="${data.pictures?.hero||'/pharmacy.png'}" alt="${p[46]}"></div></div>`
 main.innerHTML=top+'<div class="'+(at?'detail':'overview')+'">'+content+'</div>'+bottom
 function filter(){
 const q=$('#filter').value.trim().toLowerCase()
 const items=data.items.filter(x=>(x.name+' '+x.pack).toLowerCase().includes(q)&&(!$('#available').checked||x.status!=='Out of stock'))
 if($('#sort').value==='name')items.sort((a,b)=>a.name.localeCompare(b.name))
 if($('#sort').value==='stock')items.sort((a,b)=>a.status.localeCompare(b.status))
 $('#total').textContent=items.length+' result'+(items.length===1?'':'s')
 $('#results').innerHTML=items.map(x=>'<article><span class="icon"><i></i></span><div><strong>'+esc(x.name)+'</strong><p>'+esc(x.pack)+(x.mrp!=null?' · MRP ₹'+x.mrp.toFixed(2):'')+(x.quantity!=null?' · '+x.quantity+' packs':'')+'</p></div><aside><span class="tag '+(x.status.startsWith('Out')?'out':x.status.startsWith('Low')?'low':'')+'">'+x.status+'</span></aside></article>').join('')||'<p role="status">No matches. Check the spelling or change the filter.</p>'
 }
 if(at===3){
 const fill=()=>{$('#filter').value=new URLSearchParams(location.hash.slice(1)).get('q')||'';filter()}
 fill()
 addEventListener('hashchange',()=>{if(location.hash!=='#caution')fill()})
 $('#filter').oninput=filter
 $('#available').onchange=$('#sort').onchange=filter
 $('.find').onsubmit=e=>{e.preventDefault();const query=$('#filter').value.trim();history.replaceState(null,'',query?'/medicines#q='+encodeURIComponent(query):'/medicines');filter()}
 }
 if(at!==0){if(location.hash==='#caution')$('#caution')?.scrollIntoView();return}
 $('.pitch .find').onsubmit=e=>{e.preventDefault();const q=$('#query').value.trim();location.assign('/medicines'+(q?'#q='+encodeURIComponent(q):''))}
 const feature=$('#about'),pic=feature.querySelector('figure'),story=feature.querySelector('.story')
 const quiet=matchMedia('(prefers-reduced-motion: reduce)')
 let frame=0
 function updateScene(){
 frame=0
 if(quiet.matches){feature.removeAttribute('style');return}
 const mobile=innerWidth<=760,H=innerHeight
 const start=pic.getBoundingClientRect().top
 const copy=story.getBoundingClientRect().top
 const ramp=(x,a,b)=>{const n=Math.max(0,Math.min(1,(x-a)/(b-a)));return n*n*(3-2*n)}
 const phase=1-start/H
 const t=1-ramp(phase,.04,.86)
 const words=mobile?1-copy/H+.25:phase+.09
 const set=(key,val)=>feature.style.setProperty('--'+key,val.toFixed(4))
 set('crop',t)
 set('pull',1-ramp(phase,.18,.79))
 set('label',1-ramp(words,.24,.62))
 set('title',1-ramp(words,.32,.72))
 set('body',1-ramp(words,.4,.80))
 set('link',1-ramp(words,.5,.86))
 }
 function requestScene(){if(!frame)frame=requestAnimationFrame(updateScene)}
 addEventListener('scroll',requestScene,{passive:true})
 addEventListener('resize',requestScene)
 quiet.addEventListener('change',requestScene)
 new ResizeObserver(requestScene).observe(main)
 updateScene()
 if(location.hash)document.getElementById(location.hash.slice(1))?.scrollIntoView()
}
storefront(data.profile.map(esc));
