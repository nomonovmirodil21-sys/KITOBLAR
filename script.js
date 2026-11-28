/* MING BIR DUNYO — script.js (Vanilla JS) */
'use strict';
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const LS={get(k,d){try{const v=JSON.parse(localStorage.getItem(k));return v??d}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
const money=n=>n.toLocaleString('ru-RU')+" so‘m";
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- Ma'lumotlar ---------- */
const CATS=[["Badiiy adabiyot","📖"],["Romantik kitoblar","💞"],["Inson psixologiyasi","🧠"],["Shaxsiy rivojlanish","🌱"],["Tarixiy asarlar","🏛️"],["Sayohat va sarguzasht","🧭"],["Fantastika","🚀"],["Detektiv","🕵️"],["Ilmiy kitoblar","🔬"],["Bolalar adabiyoti","🧸"],["Motivatsion kitoblar","🔥"],["Jahon adabiyoti","🌍"]];
// [nomi, muallif, kategoriya, narx, reyting, sotilgan(demo), yil matni, yil son, tavsif, Open Library qidiruvi]
const RAW=[
["O‘tkan kunlar","Abdulla Qodiriy",0,65000,4.9,1820,"1925",1925,"Otabek va Kumush sevgisi orqali o‘zbek xalqi hayoti tasviri.","Otkan kunlar Abdulla Qodiriy"],
["Mehrobdan chayon","Abdulla Qodiriy",4,60000,4.8,1210,"1929",1929,"Xon saroyidagi fitnalar va halol insonlar taqdiri haqida tarixiy roman.","Mehrobdan chayon Qodiriy"],
["Kecha va kunduz","Cho‘lpon",4,62000,4.8,980,"1936",1936,"Jadidchilik davri va Zebi, Miryoqub taqdirlari.","Kecha va kunduz Cholpon"],
["Dunyoning ishlari","O‘tkir Hoshimov",0,48000,4.9,2100,"XX asr",1980,"Insoniylik va mehr haqidagi samimiy hikoyalar.","Dunyoning ishlari Utkir Hoshimov"],
["Ikki eshik orasi","O‘tkir Hoshimov",0,70000,4.8,1500,"XX asr",1985,"Qamoq va ozodlik, qo‘rquv va mardlik haqida roman.","Ikki eshik orasi Hoshimov"],
["Sarob","Abdulla Qahhor",1,52000,4.7,1100,"1937",1937,"Saidiy obrazi orqali ziyolining ichki kurashi.","Sarob Abdulla Qahhor"],
["Sinchalak","Abdulla Qahhor",0,45000,4.7,900,"1958",1958,"Qishloq hayotini yengil kulgi bilan tasvirlovchi qissa.","Sinchalak Abdulla Qahhor"],
["Ruhlar isyoni","Erkin Vohidov",0,50000,4.6,700,"XX asr",1983,"Erkin Vohidovning mashhur dostoni.","Ruhlar isyoni Erkin Vohidov"],
["Xamsa","Alisher Navoiy",11,95000,4.9,1300,"XV asr",1485,"Besh dostondan iborat buyuk adabiy meros.","Khamsa Alisher Navoi"],
["Layli va Majnun","Alisher Navoiy",1,58000,4.8,1600,"1484",1484,"Sharq adabiyotining abadiy ishq dostoni.","Layli and Majnun Navoi"],
["Jamila","Chingiz Aytmatov",1,40000,4.8,1900,"1958",1958,"Muhabbat haqidagi eng go‘zal qissalardan biri.","Jamilia Aitmatov"],
["Asrga tatigulik kun","Chingiz Aytmatov",11,72000,4.7,950,"1980",1980,"Yedigey va qadriyatlar haqida falsafiy roman.","The Day Lasts More Than a Hundred Years Aitmatov"],
["Anna Karenina","Lev Tolstoy",11,85000,4.8,1700,"1878",1878,"Muhabbat va jamiyat qoidalari to‘qnashuvi.","Anna Karenina Tolstoy"],
["Urush va tinchlik","Lev Tolstoy",4,110000,4.8,1250,"1869",1869,"Napoleon urushlari davridagi rus jamiyati eposi.","War and Peace Tolstoy"],
["Jinoyat va jazo","Fyodor Dostoyevskiy",7,78000,4.9,2000,"1866",1866,"Raskolnikov vijdoni va jinoyat ortidagi azob.","Crime and Punishment Dostoevsky"],
["Aka-uka Karamazovlar","Fyodor Dostoyevskiy",2,120000,4.8,1050,"1880",1880,"Imon, ixtiyor va axloq haqidagi chuqur roman.","The Brothers Karamazov Dostoevsky"],
["Alkimyogar","Paulo Coelho",10,55000,4.7,3200,"1988",1988,"Orzu sari yo‘l tutgan cho‘pon Santyago hikoyasi.","The Alchemist Paulo Coelho"],
["Piligrim kundaligi","Paulo Coelho",5,56000,4.5,800,"1987",1987,"Santyago yo‘lidagi ma'naviy sayohat.","The Pilgrimage Paulo Coelho"],
["1984","Jorj Oruell",6,60000,4.8,2600,"1949",1949,"Totalitar jamiyat haqidagi antiutopiya.","Nineteen Eighty-Four George Orwell"],
["Hayvonlar xo‘jaligi","Jorj Oruell",6,38000,4.7,1500,"1945",1945,"Hokimiyat haqidagi ramziy ertak-qissa.","Animal Farm George Orwell"],
["Kichkina shahzoda","Antuan de Sent-Ekzyuperi",9,42000,4.9,3000,"1943",1943,"Katta yoshlilar ham o‘qiydigan falsafiy ertak.","The Little Prince Saint-Exupery"],
["Yaltirash","Stiven King",6,68000,4.6,1100,"1977",1977,"Yolg‘iz mehmonxonadagi dahshatli voqealar.","The Shining Stephen King"],
["Emotsional intellekt","Daniel Goleman",8,75000,4.7,1400,"1995",1995,"Hissiyotlarni boshqarish muvaffaqiyat kaliti ekanini ilmiy asoslaydi.","Emotional Intelligence Daniel Goleman"],
["Diqqat (Focus)","Daniel Goleman",3,72000,4.5,850,"2013",2013,"Diqqatni jamlash va yutuqqa erishish sirlari.","Focus Daniel Goleman"]
];
const BOOKS=RAW.map((r,i)=>({id:i+1,t:r[0],a:r[1],c:r[2],p:r[3],r:r[4],s:r[5],yl:r[6],y:r[7],d:r[8],q:r[9]}));
const QUIZ=[ // [mavzu, savol, to'g'ri, xato1, xato2, xato3]
["Adabiyot","‘Xamsa’ kimning asari?","Alisher Navoiy","Abdulla Qodiriy","Cho‘lpon","Erkin Vohidov"],
["Adabiyot","Ruboiy necha misradan iborat?","4","2","6","8"],
["Jahon yozuvchilari","‘1984’ romani muallifi kim?","Jorj Oruell","Stiven King","Lev Tolstoy","Paulo Coelho"],
["Jahon yozuvchilari","‘Kichkina shahzoda’ muallifi kim?","Antuan de Sent-Ekzyuperi","Daniel Goleman","Chingiz Aytmatov","Jorj Oruell"],
["O‘zbek adabiyoti","‘O‘tkan kunlar’ muallifi kim?","Abdulla Qodiriy","Abdulla Qahhor","O‘tkir Hoshimov","Cho‘lpon"],
["O‘zbek adabiyoti","‘Kecha va kunduz’ muallifi kim?","Cho‘lpon","Erkin Vohidov","Alisher Navoiy","Abdulla Qahhor"],
["Mashhur asarlar","‘Alkimyogar’ muallifi kim?","Paulo Coelho","Stiven King","Daniel Goleman","Lev Tolstoy"],
["Mashhur asarlar","‘Jinoyat va jazo’ muallifi kim?","Fyodor Dostoyevskiy","Lev Tolstoy","Jorj Oruell","Chingiz Aytmatov"],
["Kitob qahramonlari","Kumush qaysi asar qahramoni?","O‘tkan kunlar","Sarob","Jamila","Anna Karenina"],
["Kitob qahramonlari","Jamila qaysi yozuvchining qahramoni?","Chingiz Aytmatov","Lev Tolstoy","Abdulla Qahhor","Paulo Coelho"]];
const DEMO=[["Madina Karimova",142,3120],["Sardor Aliyev",128,2870],["Nilufar Rahimova",117,2540],["Javohir Tursunov",96,2105],["Zarina Yusupova",83,1760],["Bekzod Ismoilov",71,1430],["Malika Sobirova",58,1120],["Aziz Qodirov",44,870]];
const WIN=[["Oyning eng faol kitobxoni",0],["Haftaning eng faol kitobxoni",1],["Yilning eng yaxshi kitobxoni",2],["Eng ko‘p kitob o‘qigan talaba",3],["Eng faol yosh kitobxon",4]];

/* ---------- Holat ---------- */
let cart=LS.get('mbd_cart',[]),favs=LS.get('mbd_favs',[]),users=LS.get('mbd_users',[]),session=LS.get('mbd_session',null),revs=LS.get('mbd_revs',[]);
const me=()=>users.find(u=>u.email===session)||null;
const stars=n=>'★'.repeat(Math.round(n))+'☆'.repeat(5-Math.round(n));
let toastT;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('show'),2200)}

/* ---------- Modal ---------- */
function openModal(html){$('#mbody').innerHTML=html;$('#modal').classList.add('open');document.body.style.overflow='hidden'}
function closeModal(){$('#modal').classList.remove('open');document.body.style.overflow=''}
$('#mx').onclick=closeModal;$('#modal').onclick=e=>{if(e.target.id==='modal')closeModal()};
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});

/* ---------- Muqova: local → Open Library → zaxira dizayn ---------- */
const coverCache=LS.get('mbd_covers',{});
function fallbackCover(b){return `<div class="fb"><small>${esc(b.a)}</small><b>${esc(b.t)}</b><small>MING BIR DUNYO</small></div>`}
function coverHTML(b){return `<img data-cid="${b.id}" alt="${esc(b.t)} muqovasi" loading="lazy" src="images/${b.id}.jpg">`}
async function olCover(b){
  if(coverCache[b.id]!==undefined)return coverCache[b.id];
  try{const r=await fetch('https://openlibrary.org/search.json?limit=1&fields=cover_i&q='+encodeURIComponent(b.q));
    const j=await r.json();const id=j.docs&&j.docs[0]&&j.docs[0].cover_i;
    coverCache[b.id]=id?`https://covers.openlibrary.org/b/id/${id}-L.jpg`:null}catch{coverCache[b.id]=null}
  LS.set('mbd_covers',coverCache);return coverCache[b.id];
}
document.addEventListener('error',async e=>{ // rasm xatosini ushlash
  const img=e.target;if(!(img instanceof HTMLImageElement)||!img.dataset.cid)return;
  const b=BOOKS.find(x=>x.id==img.dataset.cid);
  if(!img.dataset.step){img.dataset.step='1';const u=await olCover(b);if(u){img.src=u;return}}
  img.replaceWith(Object.assign(document.createElement('div'),{className:'fb',innerHTML:fallbackCover(b).replace(/^<div class="fb">|<\/div>$/g,'')}));
},true);

/* ---------- Kategoriyalar va katalog ---------- */
const catSel=$('#catSel');catSel.innerHTML='<option value="-1">Barcha kategoriyalar</option>'+CATS.map((c,i)=>`<option value="${i}">${c[0]}</option>`).join('');
$('#cats').innerHTML=CATS.map((c,i)=>`<button class="cat" data-c="${i}"><span>${c[1]}</span>${c[0]}</button>`).join('');
$('#fcats').innerHTML=CATS.map((c,i)=>`<a href="#kitoblar" data-c="${i}">${c[0]}</a>`).join('');
$$('[data-c]').forEach(el=>el.onclick=()=>{catSel.value=el.dataset.c;render();$('#kitoblar').scrollIntoView()});
const maxP=Math.max(...BOOKS.map(b=>b.p)),pMax=$('#pMax');pMax.min=30000;pMax.max=maxP;pMax.step=5000;pMax.value=maxP;
function render(){
  const q=$('#q').value.trim().toLowerCase(),c=+catSel.value,pm=+pMax.value,s=$('#sort').value;
  $('#pOut').textContent=money(pm);
  let l=BOOKS.filter(b=>(c<0||b.c===c)&&b.p<=pm&&(!q||(b.t+' '+b.a+' '+CATS[b.c][0]).toLowerCase().includes(q)));
  const f={pop:(a,b)=>b.s-a.s,rate:(a,b)=>b.r-a.r,new:(a,b)=>b.y-a.y,pa:(a,b)=>a.p-b.p,pd:(a,b)=>b.p-a.p}[s];l.sort(f);
  $('#count').textContent=`${l.length} ta kitob topildi`;
  $('#grid').innerHTML=l.length?l.map(b=>`<article class="card rv in"><div class="cover" data-d="${b.id}">${coverHTML(b)}</div><div class="cb"><span class="tag">${CATS[b.c][0]}</span><h3>${esc(b.t)}</h3><div class="au">${esc(b.a)}</div><div><span class="stars">${stars(b.r)}</span> ${b.r}</div><div class="au">Sotilgan: ${b.s.toLocaleString('ru-RU')} (demo)</div><p>${esc(b.d)}</p><div class="price">${money(b.p)}</div><div class="row"><button class="btn gold sm" data-add="${b.id}">Savatchaga</button><button class="btn sm" data-d="${b.id}">Batafsil</button><button class="heart ${favs.includes(b.id)?'on':''}" data-fav="${b.id}" aria-label="Sevimlilarga">♥</button></div></div></article>`).join(''):'<p class="c">Hech narsa topilmadi. Qidiruv so‘zini o‘zgartiring.</p>';
}
['input','change'].forEach(ev=>[$('#q'),catSel,$('#sort'),pMax].forEach(e=>e.addEventListener(ev,render)));
$('#gsearch').addEventListener('input',e=>{$('#q').value=e.target.value;render();if(e.target.value)$('#kitoblar').scrollIntoView()});
document.addEventListener('click',e=>{
  const t=e.target.closest('[data-add],[data-fav],[data-d],[data-read],[data-auth]');if(!t)return;
  if(t.dataset.add)addCart(+t.dataset.add);
  else if(t.dataset.fav)toggleFav(+t.dataset.fav);
  else if(t.dataset.d&&!t.classList.contains('cat'))detail(+t.dataset.d);
  else if(t.dataset.read)markRead(+t.dataset.read);
  else if(t.dataset.auth)authModal(t.dataset.auth);
});

/* ---------- Savatcha ---------- */
function saveCart(){LS.set('mbd_cart',cart);$('#cartN').textContent=cart.reduce((s,i)=>s+i.n,0)}
function addCart(id){const i=cart.find(x=>x.id===id);i?i.n++:cart.push({id,n:1});saveCart();toast('Savatchaga qo‘shildi')}
$('#cartBtn').onclick=cartModal;
function cartModal(){
  if(!cart.length){openModal('<h3>Savatcha bo‘sh</h3><p>Katalogdan kitob tanlang.</p>');return}
  const tot=cart.reduce((s,i)=>s+BOOKS.find(b=>b.id===i.id).p*i.n,0);
  openModal(`<h2>Savatcha</h2>${cart.map(i=>{const b=BOOKS.find(x=>x.id===i.id);return `<div class="ci"><div class="info"><b>${esc(b.t)}</b><br><small>${money(b.p)}</small></div><span class="qty"><button data-q="-1" data-id="${b.id}">−</button> ${i.n} <button data-q="1" data-id="${b.id}">+</button></span><button class="btn sm" data-rm="${b.id}">O‘chirish</button></div>`}).join('')}<h3 style="margin:1rem 0">Jami: ${money(tot)}</h3><button class="btn gold" id="order">Buyurtma berish</button>`);
  $$('[data-q]').forEach(b=>b.onclick=()=>{const i=cart.find(x=>x.id==b.dataset.id);i.n+=+b.dataset.q;if(i.n<1)cart=cart.filter(x=>x!==i);saveCart();cart.length?cartModal():closeModal()});
  $$('[data-rm]').forEach(b=>b.onclick=()=>{cart=cart.filter(x=>x.id!=b.dataset.rm);saveCart();cart.length?cartModal():closeModal()});
  $('#order').onclick=()=>orderModal(tot);
}
function orderModal(tot){
  const txt='Assalomu alaykum! MING BIR DUNYO saytidan buyurtma:\n'+cart.map(i=>{const b=BOOKS.find(x=>x.id===i.id);return `• ${b.t} — ${b.a} × ${i.n}`}).join('\n')+`\nJami: ${money(tot)}`;
  openModal(`<h2>Buyurtma</h2><p>Onlayn to‘lov hozircha ulanmagan. Buyurtmani Telegram orqali tasdiqlaymiz: matnni nusxalab, quyidagi havola orqali yuboring.</p><pre style="white-space:pre-wrap;background:#f3ead8;padding:1rem;border-radius:10px;margin:1rem 0">${esc(txt)}</pre><div class="row"><button class="btn sm" id="cp">Matnni nusxalash</button><a class="btn gold sm" href="https://t.me/F_1_07" target="_blank" rel="noopener">Telegramda bog‘lanish</a></div>`);
  $('#cp').onclick=()=>navigator.clipboard?.writeText(txt).then(()=>toast('Nusxalandi'),()=>toast('Nusxalab bo‘lmadi'));
}

/* ---------- Sevimlilar ---------- */
function saveFavs(){LS.set('mbd_favs',favs);$('#favN').textContent=favs.length;$$('.heart').forEach(h=>h.classList.toggle('on',favs.includes(+h.dataset.fav)))}
function toggleFav(id){favs=favs.includes(id)?favs.filter(x=>x!==id):[...favs,id];saveFavs()}
$('#favBtn').onclick=()=>openModal('<h2>Sevimli kitoblar</h2>'+(favs.length?favs.map(id=>{const b=BOOKS.find(x=>x.id===id);return `<div class="ci"><div class="info"><b>${esc(b.t)}</b><br><small>${esc(b.a)}</small></div><button class="btn gold sm" data-add="${id}">Savatchaga</button><button class="btn sm" data-fav="${id}" onclick="setTimeout(()=>$('#favBtn').click())">Olib tashlash</button></div>`}).join(''):'<p>Hali sevimli kitob yo‘q. Kitob kartochkasidagi ♥ tugmasini bosing.</p>'));

/* ---------- Batafsil ---------- */
function detail(id){const b=BOOKS.find(x=>x.id===id);
  openModal(`<div class="det"><div class="cover">${coverHTML(b)}</div><div><span class="tag">${CATS[b.c][0]}</span><h2>${esc(b.t)}</h2><p><b>Muallif:</b> ${esc(b.a)}<br><b>Nashr yili:</b> ${b.yl}<br><b>Janri:</b> ${CATS[b.c][0]}</p><p style="margin:.8rem 0">${esc(b.d)}</p><p class="stars">${stars(b.r)} <span style="color:#555">${b.r} / 5</span></p><p class="price" style="font-size:1.4rem">${money(b.p)}</p><div class="row"><button class="btn gold" data-add="${b.id}">Savatchaga qo‘shish</button><button class="btn" data-read="${b.id}">O‘qidim (+10 ball)</button></div></div></div>`)}
function markRead(id){const u=me();if(!u){authModal('login');return}u.read=u.read||[];if(u.read.includes(id)){toast('Bu kitob allaqachon hisoblangan');return}u.read.push(id);u.pts+=10;LS.set('mbd_users',users);renderLB();toast('+10 ball!')}

/* ---------- Auth (demo: localStorage) ---------- */
// BACKEND: register/login funksiyalarini fetch('/api/auth/...') bilan almashtiring; parol serverda hash qilinadi.
async function hash(s){if(!(window.crypto&&crypto.subtle))return btoa(unescape(encodeURIComponent(s)));const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('mbd:'+s));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
function authBar(){const u=me();$('#authBox').innerHTML=u?`<span style="font-size:.85rem">${esc(u.name)}</span> <button class="btn sm ghost" id="lo">Chiqish</button>`:'<button class="btn sm ghost" data-auth="login">Kirish</button> <button class="btn sm gold" data-auth="reg">Ro‘yxatdan o‘tish</button>';
  if(u)$('#lo').onclick=()=>{session=null;LS.set('mbd_session',null);authBar();renderLB();toast('Tizimdan chiqdingiz')}}
const fld=(id,l,t='text',ph='')=>`<div class="fld"><label for="${id}">${l}</label>${t==='password'?`<div class="pw"><input id="${id}" type="password" placeholder="${ph}" autocomplete="off"><button type="button" data-eye="${id}" aria-label="Parolni ko‘rsatish">👁</button></div>`:`<input id="${id}" type="${t}" placeholder="${ph}">`}<div class="err" id="e_${id}"></div></div>`;
function authModal(mode){
  const reg=mode==='reg';
  openModal(`<h2>${reg?'Ro‘yxatdan o‘tish':'Kirish'}</h2><form id="af" novalidate>${reg?fld('fn','Ism')+fld('ln','Familiya')+fld('ph','Telefon raqam','tel','+998 90 123 45 67'):''}${fld('em','Email','email')}${fld('pw','Parol','password')}${reg?fld('pw2','Parolni tasdiqlang','password'):''}<div class="err" id="e_form"></div><button class="btn gold">${reg?'Ro‘yxatdan o‘tish':'Kirish'}</button> <button type="button" class="btn sm" id="sw">${reg?'Akkauntim bor':'Yangi akkaunt'}</button></form>`);
  $$('[data-eye]').forEach(b=>b.onclick=()=>{const i=$('#'+b.dataset.eye);i.type=i.type==='password'?'text':'password'});
  $('#sw').onclick=()=>authModal(reg?'login':'reg');
  $('#af').onsubmit=async e=>{e.preventDefault();$$('.err').forEach(x=>x.textContent='');const v=id=>($('#'+id)?.value||'').trim();let ok=true;
    const bad=(id,m)=>{$('#e_'+id).textContent=m;ok=false};
    if(!/^\S+@\S+\.\S+$/.test(v('em')))bad('em','To‘g‘ri email kiriting');
    if(v('pw').length<6)bad('pw','Parol kamida 6 ta belgi bo‘lsin');
    if(reg){if(v('fn').length<2)bad('fn','Ismni kiriting');if(v('ln').length<2)bad('ln','Familiyani kiriting');
      if(!/^\+?[0-9\s-]{9,15}$/.test(v('ph')))bad('ph','Telefon raqamni to‘g‘ri kiriting');
      if(v('pw')!==v('pw2'))bad('pw2','Parollar mos kelmadi');
      if(ok&&users.some(u=>u.email===v('em').toLowerCase()))bad('em','Bu email ro‘yxatdan o‘tgan')}
    if(!ok)return;const h=await hash(v('pw'));const email=v('em').toLowerCase();
    if(reg){users.push({name:v('fn')+' '+v('ln'),phone:v('ph'),email,h,pts:0,read:[]});LS.set('mbd_users',users);session=email;LS.set('mbd_session',email);authBar();renderLB();openModal('<h2>Muvaffaqiyatli!</h2><p>Ro‘yxatdan o‘tdingiz va reytingga qo‘shildingiz. Bellashuvda qatnashib ball to‘plang.</p>')}
    else{const u=users.find(x=>x.email===email&&x.h===h);if(!u){$('#e_form').textContent='Email yoki parol noto‘g‘ri';return}session=email;LS.set('mbd_session',email);authBar();renderLB();closeModal();toast('Xush kelibsiz, '+u.name)}};
}

/* ---------- Reyting va g'oliblar ---------- */
const lvl=p=>p>=2500?'Ustoz':p>=1500?'Bilimdon':p>=500?'Faol':p>=100?'Havaskor':'Yangi';
function renderLB(){
  const rows=[...DEMO.map(d=>({n:d[0],b:d[1],p:d[2],demo:1})),...users.map(u=>({n:u.name,b:(u.read||[]).length,p:u.pts,me:u.email===session}))].sort((a,b)=>b.p-a.p||b.b-a.b);
  $('#lb').innerHTML=rows.map((r,i)=>`<tr class="${r.me?'me':''}"><td>${i+1}</td><td>${esc(r.n)}${r.demo?' <small class="muted">(demo)</small>':''}${r.me?' <small>(siz)</small>':''}</td><td>${r.b}</td><td>${r.p}</td><td>${lvl(r.p)}</td></tr>`).join('');
  $('#podium').innerHTML=[1,0,2].map(i=>rows[i]?`<div class="pod p${i+1}"><span class="medal m${i+1}">${i+1}</span><h3>${esc(rows[i].n)}</h3><p>${rows[i].p} ball</p><small>${rows[i].b} kitob</small></div>`:'').join('');
}
$('#wins').innerHTML=WIN.map((w,i)=>{const d=DEMO[w[1]];return `<div class="win"><span class="medal m${i%3+1}">${i%3+1}</span><div class="av">${d[0][0]}</div><h4>${w[0]}</h4><b>${d[0]}</b><p>${d[1]} kitob · ${d[2]} ball</p></div>`}).join('');

/* ---------- Bellashuv ---------- */
const TOPICS=[...new Set(QUIZ.map(q=>q[0]))];
$('#topics').innerHTML=TOPICS.map(t=>`<button class="btn ghost" data-topic="${t}">${t}</button>`).join('');
$$('[data-topic]').forEach(b=>b.onclick=()=>{if(!me()){authModal('login');toast('Avval tizimga kiring');return}startQuiz(b.dataset.topic)});
const shuf=a=>a.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
function startQuiz(topic){
  const qs=QUIZ.filter(q=>q[0]===topic);let i=0,score=0;
  const show=()=>{const q=qs[i];const opts=shuf(q.slice(2));
    openModal(`<h2>${topic}</h2><p class="muted">Savol ${i+1} / ${qs.length}</p><h3 style="margin:.8rem 0">${q[1]}</h3>${opts.map(o=>`<button class="opt">${o}</button>`).join('')}`);
    $$('.opt').forEach(b=>b.onclick=()=>{const right=b.textContent===q[2];if(right)score+=50;$$('.opt').forEach(x=>{x.disabled=true;if(x.textContent===q[2])x.classList.add('ok')});if(!right)b.classList.add('bad');
      setTimeout(()=>{++i<qs.length?show():finish()},900)})};
  const finish=()=>{const u=me();u.pts+=score;LS.set('mbd_users',users);renderLB();openModal(`<h2>Natija</h2><p style="font-size:1.4rem">To‘g‘ri javoblar: ${score/50} / ${qs.length}. Qo‘shilgan ball: <b>+${score}</b></p><p>Jami ballaringiz: ${u.pts}</p><a class="btn gold" href="#reyting" onclick="closeModal()">Reytingni ko‘rish</a>`)};
  show();
}

/* ---------- Fikrlar ---------- */
function renderRevs(){$('#revs').innerHTML=revs.length?revs.map(r=>`<div class="rev"><div class="stars">${stars(r.s)}</div><p>${esc(r.t)}</p><b>${esc(r.n)}</b></div>`).join(''):'<p class="c" style="grid-column:1/-1">Hali fikr yo‘q. Birinchi bo‘lib fikr qoldiring!</p>'}
$('#revForm').onsubmit=e=>{e.preventDefault();revs.unshift({n:$('#rName').value.trim(),s:+$('#rStar').value,t:$('#rText').value.trim()});LS.set('mbd_revs',revs.slice(0,30));e.target.reset();renderRevs();toast('Fikringiz uchun rahmat!')};

/* ---------- Statistika, animatsiyalar, menyu ---------- */
const ST=[["Kitoblar soni",BOOKS.length],["Kitobxonlar (demo)",1250],["Sotilgan kitoblar (demo)",8400],["Bellashuvlar (demo)",96]];
$('#stats').innerHTML=ST.map(s=>`<div class="stat"><b data-to="${s[1]}">0</b>${s[0]}</div>`).join('');
const io=new IntersectionObserver(es=>es.forEach(en=>{if(!en.isIntersecting)return;en.target.classList.add('in');
  $$('[data-to]',en.target).forEach(el=>{const to=+el.dataset.to,t0=performance.now();(function f(t){const k=Math.min(1,(t-t0)/1400);el.textContent=Math.round(to*k).toLocaleString('ru-RU');k<1&&requestAnimationFrame(f)})(t0)});io.unobserve(en.target)}),{threshold:.2});
$$('.sec').forEach(s=>{s.classList.add('rv');io.observe(s)});
$('#burger').onclick=()=>$('#menu').classList.toggle('open');
$$('#menu a').forEach(a=>a.onclick=()=>$('#menu').classList.remove('open'));
const shelf=$('#shelf');shelf.innerHTML=Array.from({length:44},(_,i)=>`<i style="height:${40+(i*37%55)}%;background:hsl(${[220,230,40,210][i%4]} ${[55,45,60,40][i%4]}% ${[22,16,34,28][i%4]}%)"></i>`).join('');
addEventListener('scroll',()=>{shelf.style.transform=`translateY(${Math.min(scrollY,700)*.15}px)`},{passive:true});
$('#yr').textContent=new Date().getFullYear();

/* ---------- Boshlash ---------- */
saveCart();saveFavs();authBar();renderLB();renderRevs();render();
