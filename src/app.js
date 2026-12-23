const kalaam = [
  {id:1,title:'Demo Naat — Mere Aaqa',poet:'Sample entry',category:'Naat',lyrics:'Yahan apni ijazat-shuda Naat ke lyrics add karein.\n\nThis is placeholder text for the website preview.'},
  {id:2,title:'Demo Hamd — Allah Ki Hamd',poet:'Sample entry',category:'Hamd',lyrics:'Yahan apni ijazat-shuda Hamd ke lyrics add karein.\n\nThis is placeholder text for the website preview.'},
  {id:3,title:'Demo Manqabat',poet:'Sample entry',category:'Manqabat',lyrics:'Yahan apni ijazat-shuda Manqabat ke lyrics add karein.\n\nThis is placeholder text for the website preview.'},
  {id:4,title:'Demo Kalam',poet:'Sample entry',category:'Kalam',lyrics:'Yahan apne ijazat-shuda Kalam ke lyrics add karein.\n\nThis is placeholder text for the website preview.'},
  {id:5,title:'Demo Salam',poet:'Sample entry',category:'Salam',lyrics:'Yahan apne ijazat-shuda Salam ke lyrics add karein.\n\nThis is placeholder text for the website preview.'},
  {id:6,title:'Demo Qaseeda',poet:'Sample entry',category:'Qaseeda',lyrics:'Yahan apne ijazat-shuda Qaseeda ke lyrics add karein.\n\nThis is placeholder text for the website preview.'}
];
const translations={
 roman:{searchButton:'Search',eyebrow:'A BEAUTIFUL COLLECTION OF ISLAMIC KALAAM',heroCopy:'Naat, Hamd, Manqabat aur Islamic kalaam dhoondhne ki ek khoobsurat jagah.',searchHint:'Title, poet, category ya lyrics ki kisi line se search karein',trending:'Trendings',appearance:'Appearance',lightMode:'Light mode',darkMode:'Dark mode',language:'Language',aboutCopy:'Naat, Hamd, Manqabat aur har khoobsurat Islamic kalaam ke liye ek jagah.'},
 hi:{searchButton:'खोजें',eyebrow:'इस्लामी कलाम का खूबसूरत संग्रह',heroCopy:'नात, हम्द, मनक़बत और इस्लामी कलाम खोजने की एक खूबसूरत जगह।',searchHint:'शीर्षक, शायर, श्रेणी या कलाम की किसी पंक्ति से खोजें',trending:'ट्रेंडिंग',appearance:'दिखावट',lightMode:'लाइट मोड',darkMode:'डार्क मोड',language:'भाषा',aboutCopy:'नात, हम्द, मनक़बत और खूबसूरत इस्लामी कलाम के लिए एक जगह।'},
 ur:{searchButton:'تلاش',eyebrow:'اسلامی کلام کا خوبصورت مجموعہ',heroCopy:'نعت، حمد، منقبت اور اسلامی کلام تلاش کرنے کی ایک خوبصورت جگہ۔',searchHint:'عنوان، شاعر، قسم یا کلام کی کسی سطر سے تلاش کریں',trending:'ٹرینڈنگ',appearance:'ظاہری انداز',lightMode:'لائٹ موڈ',darkMode:'ڈارک موڈ',language:'زبان',aboutCopy:'نعت، حمد، منقبت اور خوبصورت اسلامی کلام کے لیے ایک جگہ۔'}
};
let category='All',query='',lang='roman';
let favorites=[];try{favorites=JSON.parse(localStorage.getItem('fyn-favorites')||'[]')}catch{}
const $=s=>document.querySelector(s);
function render(){
 const list=kalaam.filter(k=>(category==='All'||(category==='Others'?!['Naat','Hamd','Manqabat','Seharh Bar','Kalam','Salam','Qaseeda'].includes(k.category):k.category===category))&&`${k.title} ${k.poet} ${k.category} ${k.lyrics}`.toLowerCase().includes(query.toLowerCase()));
 $('#resultCount').textContent=`${list.length} entries`;
 $('#emptyState').hidden=list.length>0;
 $('#results').innerHTML=list.map(k=>`<article class="kalaam-card"><div class="card-art" aria-hidden="true">☪</div><div class="card-body"><h3 class="card-title">${escapeHtml(k.title)}</h3><p class="card-poet">— ${escapeHtml(k.poet)}</p><div class="card-meta"><span class="tag">${escapeHtml(k.category)}</span><div><button class="open-card" data-open="${k.id}" type="button">Read lyrics</button> <button class="heart-btn ${favorites.includes(k.id)?'saved':''}" data-fav="${k.id}" aria-label="Toggle favourite" type="button">${favorites.includes(k.id)?'♥':'♡'}</button></div></div></div></article>`).join('');
}
function escapeHtml(value){return String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function openSearch(){
 const hero=$('#heroPanel');
 if(hero.classList.contains('search-active')){ $('#searchInput').focus({preventScroll:true}); return; }
 $('#categoryMenu').hidden=true;
 $('#categoryToggle').setAttribute('aria-expanded','false');
 hero.classList.add('search-active');
 $('#searchPanel').setAttribute('aria-hidden','false');
 window.setTimeout(()=>$('#searchInput').focus({preventScroll:true}),260);
}
function closeSearch(){
 const hero=$('#heroPanel');
 $('#categoryMenu').hidden=true;
 $('#categoryToggle').setAttribute('aria-expanded','false');
 hero.classList.remove('search-active');
 $('#searchPanel').setAttribute('aria-hidden','true');
}
function setLanguage(value){
 lang=value;document.documentElement.lang=value==='hi'?'hi':value==='ur'?'ur':'en';document.body.setAttribute('lang-view',value);
 document.querySelectorAll('[data-i18n]').forEach(el=>{const key=el.dataset.i18n;if(translations[value][key])el.textContent=translations[value][key]});
 $('#searchInput').placeholder=value==='hi'?'नात, हम्द, मनक़बत या कलाम खोजें...':value==='ur'?'نعت، حمد، منقبت یا کلام تلاش کریں...':'Search Naat, Hamd, Manqabat or a line...';
 $('#themeToggle span').textContent=document.body.dataset.theme==='dark'?translations[value].lightMode:translations[value].darkMode;
}
$('#searchOpen').addEventListener('click',openSearch);$('#heroSearch').addEventListener('click',openSearch);$('#searchClose').addEventListener('click',closeSearch);
$('#searchInput').addEventListener('input',e=>{query=e.target.value;render()});
$('#clearSearch').addEventListener('click',()=>{$('#searchInput').value='';query='';render();$('#searchInput').focus()});
$('#categoryToggle').addEventListener('click',()=>{const menu=$('#categoryMenu');menu.hidden=!menu.hidden;$('#categoryToggle').setAttribute('aria-expanded',String(!menu.hidden))});
$('#categoryMenu').addEventListener('click',e=>{const button=e.target.closest('[data-category]');if(!button)return;category=button.dataset.category;$('#selectedCategory').textContent=category==='All'?'All':category;$('#categoryMenu').hidden=true;$('#categoryToggle').setAttribute('aria-expanded','false');$('#categoryMenu').querySelectorAll('button').forEach(b=>b.classList.toggle('active',b===button));render()});
document.addEventListener('click',e=>{if(!e.target.closest('.category-select-wrap')){$('#categoryMenu').hidden=true;$('#categoryToggle').setAttribute('aria-expanded','false')}});
$('#themeToggle').addEventListener('click',()=>{const next=document.body.dataset.theme==='dark'?'light':'dark';document.body.dataset.theme=next;$('#themeToggle span').textContent=translations[lang][next==='dark'?'lightMode':'darkMode'];$('#themeToggle').firstChild.textContent=next==='dark'?'☀ ':'☾ '});
$('#languageSelect').addEventListener('change',e=>setLanguage(e.target.value));
document.addEventListener('click',e=>{
 const fav=e.target.closest('[data-fav]');if(fav){const id=Number(fav.dataset.fav);favorites=favorites.includes(id)?favorites.filter(x=>x!==id):[...favorites,id];try{localStorage.setItem('fyn-favorites',JSON.stringify(favorites))}catch{}render();}
 const open=e.target.closest('[data-open]');if(open){const item=kalaam.find(k=>k.id===Number(open.dataset.open));$('#detailCategory').textContent=item.category;$('#detailTitle').textContent=item.title;$('#detailPoet').textContent=item.poet;$('#detailLyrics').textContent=item.lyrics;$('#detailDialog').showModal();$('#copyLyrics').onclick=()=>{if(navigator.clipboard?.writeText)navigator.clipboard.writeText(`${item.title}\n${item.lyrics}`)}}
});
$('#closeDialog').addEventListener('click',()=>$('#detailDialog').close());$('#year').textContent=new Date().getFullYear();setLanguage('roman');render();
