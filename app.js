"use strict";
const $ = id => document.getElementById(id);
const statuses={soft:"Plutôt doux",test:"À tester",trigger:"Déclencheur possible"};
const icons={"Féculents":"🍚","Viandes, poissons & œufs":"🍗","Légumes & légumineuses":"🥕","Fruits":"🍐","Produits laitiers":"🥛","Desserts & en-cas":"🍪","Boissons":"💧","Sauces & condiments":"🌿","Plats préparés":"🍽️"};
const normalize=s=>String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/œ/g,"oe").replace(/[^a-z0-9]+/g," ").trim();
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const foodIndex=new Map(FOODS.map(f=>[f.id,f]));
const findFood=name=>FOODS.find(f=>normalize(f.name)===normalize(name));
const storageKey="doux.personal.v1";
let profile={favorites:[],notes:{}},storageOk=true;
try{const saved=localStorage.getItem(storageKey);if(saved)profile=sanitize(JSON.parse(saved));}catch(e){storageOk=false;}
function sanitize(raw){
  if(!raw||typeof raw!=="object"||Array.isArray(raw))throw Error("Fichier non valide");
  const favorites=Array.isArray(raw.favorites)?[...new Set(raw.favorites.filter(id=>typeof id==="string"&&foodIndex.has(id)))]:[];
  const notes={};
  if(raw.notes&&typeof raw.notes==="object")for(const [id,n] of Object.entries(raw.notes))if(foodIndex.has(id)&&n&&typeof n==="object"){
    const tolerance=["good","mixed","bad"].includes(n.tolerance)?n.tolerance:"";
    const text=typeof n.text==="string"?n.text.slice(0,2000):"";
    if(tolerance||text)notes[id]={tolerance,text};
  }
  return {favorites,notes};
}
function save(){
  try{localStorage.setItem(storageKey,JSON.stringify(profile));storageOk=true;return true;}catch(e){storageOk=false;toast("Stockage indisponible : exporte tes données avant de fermer.");return false;}
}
let toastTimer;
function toast(message){$("toast").textContent=message;$("toast").hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$("toast").hidden=true,3200);}
const preferredNames=["Riz blanc","Poulet nature","Purée de pommes de terre","Banane mûre","Pâtes nature","Poisson blanc","Yaourt nature peu gras","Pain blanc","Œuf dur","Eau plate","Poisson pané","Brioche nature"];
const preferred=preferredNames.map(findFood).filter(Boolean);
const initial=[...preferred,...FOODS.filter(f=>!preferred.includes(f))];
const indexed=FOODS.map(f=>({food:f,name:normalize(f.name),aliases:f.aliases.map(normalize),category:normalize(f.category)}));
let category="all",status="all",limit=18,tab="chercher";
function distance(a,b){const row=Array.from({length:b.length+1},(_,i)=>i);for(let i=1;i<=a.length;i++){let last=row[0];row[0]=i;for(let j=1;j<=b.length;j++){const old=row[j];row[j]=Math.min(row[j]+1,row[j-1]+1,last+(a[i-1]===b[j-1]?0:1));last=old;}}return row[b.length];}
function searchFoods(query){
  const q=normalize(query);
  if(!q)return initial;
  const terms=q.split(" ").filter(t=>!["de","du","des","la","le","les","un","une","au","aux","a","and","with"].includes(t));
  const ranked=[];
  for(const item of indexed){
    const all=[item.name,...item.aliases];
    let score=-1;
    if(item.name===q)score=120;
    else if(item.aliases.includes(q))score=110;
    else if(item.name.startsWith(q))score=90;
    else if(item.aliases.some(a=>a.startsWith(q)))score=80;
    else if(item.name.includes(q))score=75;
    else if(item.aliases.some(a=>a.includes(q)))score=65;
    else if(terms.length&&terms.every(t=>all.some(a=>a.includes(t))))score=60;
    else if(terms.length&&terms.every(t=>item.category.includes(t)))score=25;
    else if(terms.length===1&&q.length>=4&&all.some(a=>a.split(" ").some(w=>Math.abs(w.length-q.length)<=1&&distance(w,q)<=1)))score=15;
    if(score>=0)ranked.push([item.food,score]);
  }
  return ranked.sort((a,b)=>b[1]-a[1]||a[0].name.localeCompare(b[0].name,"fr")).map(r=>r[0]);
}
function pill(f){return '<span class="status-pill '+f.status+'">'+statuses[f.status]+'</span>';}
function personalLabel(id){const n=profile.notes[id];return n?.tolerance?({good:"Je tolère",mixed:"Variable",bad:"Je tolère mal"}[n.tolerance]):"";}
function card(f){
  const personal=personalLabel(f.id);
  return '<button type="button" class="food-card" data-food="'+f.id+'"><span class="food-icon" aria-hidden="true">'+icons[f.category]+'</span><span class="food-copy"><span class="food-name">'+esc(f.name)+(profile.favorites.includes(f.id)?' <span aria-label="favori" style="color:#a3534b">♥</span>':'')+'</span><span class="food-labels">'+pill(f)+(personal?'<span class="personal-pill">'+personal+'</span>':'')+'</span></span><span class="chevron" aria-hidden="true">›</span></button>';
}
function renderResults(){
  const q=$("search").value.trim();
  const matches=searchFoods(q).filter(f=>(status==="all"||status===f.status)&&(category==="all"||category===f.category));
  $("resultsHeading").textContent=q?"Résultats":category!=="all"?category:status!=="all"?"Aliments filtrés":"Aliments courants";
  $("resultCount").textContent=matches.length+" résultat"+(matches.length===1?"":"s")+(q||category!=="all"||status!=="all"?"":" · "+FOODS.length+" fiches au total");
  $("clearSearch").hidden=!q;
  $("results").innerHTML=matches.length?matches.slice(0,limit).map(card).join(""):'<div class="empty"><strong>Aucun aliment trouvé</strong>Essaie un ingrédient ou le nom anglais. Si le plat est inconnu, observe sa composition : cuisson, sauces, acidité, gras et épices. Ne te fie pas à un score inventé.<br><button class="small-button" id="resetFilters" type="button" style="margin-top:12px">Réinitialiser la recherche</button></div>';
  $("loadMore").hidden=matches.length<=limit;$("loadMore").textContent="Afficher plus ("+Math.max(0,matches.length-limit)+" restants)";
  const reset=$("resetFilters");if(reset)reset.onclick=()=>{category=status="all";$("search").value="";limit=18;syncFilters();renderResults();};
}
function syncFilters(){document.querySelectorAll(".status-filter").forEach(b=>{const on=b.dataset.status===status;b.classList.toggle("selected",on);b.setAttribute("aria-pressed",on);});document.querySelectorAll("[data-category]").forEach(b=>{const on=b.dataset.category===category;b.classList.toggle("active",on);b.setAttribute("aria-pressed",on);});}
const quick=["Riz","Poulet","Pain","Fromage","Gâteau","Jus","Sandwich"];
$("quickSearch").innerHTML=quick.map(q=>'<button type="button" class="chip" data-query="'+q+'">'+q+'</button>').join("");
$("categories").innerHTML=["all",...Object.keys(icons)].map(c=>'<button type="button" class="chip" data-category="'+esc(c)+'">'+(c==="all"?"Toutes":icons[c]+" "+esc(c))+'</button>').join("");
$("showCategories").onclick=()=>{$("categories").hidden=!$("categories").hidden;$("showCategories").setAttribute("aria-expanded",!$("categories").hidden);};
$("search").addEventListener("input",()=>{limit=18;renderResults();});
$("search").addEventListener("keydown",event=>{if(event.key==="Enter")event.currentTarget.blur();});
$("clearSearch").onclick=()=>{$("search").value="";limit=18;renderResults();$("search").focus();};
$("loadMore").onclick=()=>{limit+=30;renderResults();};
document.querySelectorAll(".status-filter").forEach(b=>b.onclick=()=>{status=b.dataset.status;limit=18;syncFilters();renderResults();});
$("categories").addEventListener("click",event=>{const b=event.target.closest("[data-category]");if(b){category=b.dataset.category;limit=18;syncFilters();renderResults();}});
$("quickSearch").addEventListener("click",event=>{const b=event.target.closest("[data-query]");if(b){$("search").value=b.dataset.query;category=status="all";limit=18;syncFilters();renderResults();}});
const travelGroups=[
  ["Entrée","🥗",["Salade verte","Concombre","Carottes cuites","Velouté de légumes doux","Taboulé"]],
  ["Plat principal","🍗",["Poulet nature","Escalope de dinde","Poisson blanc","Steak haché maigre","Poulet curry","Poisson pané"]],
  ["Accompagnement","🍚",["Riz blanc","Pâtes nature","Purée de pommes de terre","Pain blanc","Pommes de terre vapeur","Frites"]],
  ["Dessert","🍐",["Banane mûre","Compote de pommes sans sucre ajouté","Yaourt nature peu gras","Madeleine nature","Mousse au chocolat"]],
  ["À boire","💧",["Eau plate","Infusion de camomille","Jus de pomme","Jus d'orange","Café","Coca-Cola"]]
];
let meal=new Set();
function renderTravel(){
  $("travelOptions").innerHTML=travelGroups.map(([name,icon,names])=>'<div class="travel-group"><h3>'+icon+' '+name+'</h3>'+names.map(findFood).filter(Boolean).map(f=>'<button type="button" class="travel-item '+(meal.has(f.id)?"selected":"")+'" data-meal="'+f.id+'" aria-pressed="'+meal.has(f.id)+'"><div><strong>'+esc(f.name)+'</strong>'+pill(f)+'</div><span aria-hidden="true">'+(meal.has(f.id)?"✓":"＋")+'</span></button>').join("")+'</div>').join("");
  const foods=[...meal].map(id=>foodIndex.get(id)).filter(Boolean);
  $("mealEmpty").hidden=foods.length!==0;$("clearMeal").hidden=!foods.length;
  $("mealList").innerHTML=foods.map(f=>'<div class="meal-row"><button type="button" data-food="'+f.id+'">'+esc(f.name)+'</button>'+pill(f)+'<button type="button" class="meal-remove" data-meal="'+f.id+'" aria-label="Retirer '+esc(f.name)+'">×</button></div>').join("");
  if(foods.length)$("mealList").innerHTML+='<p style="margin-top:12px;font-size:12px">Vérifie les recettes réelles. Un choix orange ou rouge ne signifie pas que tu dois le retirer si tu le tolères.</p>';
}
$("clearMeal").onclick=()=>{meal.clear();renderTravel();};
$("travelSearch").onclick=()=>{navigate("chercher");$("search").focus();};
function renderPersonal(){
  const favorites=profile.favorites.map(id=>foodIndex.get(id)).filter(Boolean);
  const observed=Object.keys(profile.notes).map(id=>foodIndex.get(id)).filter(Boolean).sort((a,b)=>a.name.localeCompare(b.name,"fr"));
  const good=observed.filter(f=>profile.notes[f.id].tolerance==="good").length;
  $("personalStats").innerHTML=[["Favoris",favorites.length],["Testés",observed.length],["Bien tolérés",good]].map(([label,count])=>'<div class="stat"><b>'+count+'</b><span>'+label+'</span></div>').join("");
  $("favoriteList").innerHTML=favorites.length?favorites.map(card).join(""):'<div class="empty"><strong>Pas encore de favoris</strong>Ouvre une fiche et touche le cœur pour la sauvegarder.</div>';
  $("noteList").innerHTML=observed.length?observed.map(card).join(""):'<div class="empty"><strong>Pas encore d’observations</strong>Note ta tolérance directement dans une fiche alimentaire.</div>';
}
$("exportData").onclick=()=>{const blob=new Blob([JSON.stringify({version:1,...profile},null,2)],{type:"application/json"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="doux-mes-reperes.json";a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);toast("Export préparé");};
$("importData").onclick=()=>$("importFile").click();
$("importFile").onchange=async e=>{const file=e.target.files[0];if(!file)return;try{if(file.size>500000)throw Error();const raw=JSON.parse(await file.text());if(raw.version!==1||!Array.isArray(raw.favorites)||typeof raw.notes!=="object")throw Error();const incoming=sanitize(raw);if(confirm("Remplacer tes favoris et observations actuels par cette sauvegarde ?")){profile=incoming;save();renderPersonal();renderResults();toast("Sauvegarde importée");}}catch(e){toast("Fichier de sauvegarde non valide.");}finally{$("importFile").value="";}};
$("resetData").onclick=()=>{if(confirm("Effacer définitivement tes favoris et observations enregistrés sur cet appareil ?")){profile={favorites:[],notes:{}};save();renderPersonal();renderResults();toast("Données effacées.");}};
function navigate(next){
  if(!["chercher","voyage","reperes","infos"].includes(next))next="chercher";
  tab=next;
  document.querySelectorAll(".view").forEach(v=>{v.hidden=v.id!==next;v.classList.toggle("active",v.id===next);});
  document.querySelectorAll(".nav-item").forEach(b=>{const active=b.dataset.tab===next;b.classList.toggle("active",active);if(active)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current");});
  if(location.hash!=="#"+next)history.replaceState(null,"","#"+next);
  if(next==="reperes")renderPersonal();if(next==="voyage")renderTravel();if(next==="infos")verifyOffline();
  window.scrollTo({top:0,behavior:"instant"});
}
document.querySelectorAll(".nav-item").forEach(b=>b.onclick=()=>navigate(b.dataset.tab));
window.addEventListener("hashchange",()=>navigate(location.hash.slice(1)));
let currentFood=null,currentTolerance="";
const dialog=$("foodDialog");
function openFood(id){
  const f=foodIndex.get(id);if(!f)return;
  currentFood=f;currentTolerance=profile.notes[id]?.tolerance||"";
  $("dialogBody").innerHTML='<div class="dialog-inner"><div class="dialog-top"><span class="food-icon" aria-hidden="true">'+icons[f.category]+'</span><div class="dialog-actions"><button type="button" id="favoriteToggle" class="icon-btn '+(profile.favorites.includes(id)?"favorited":"")+'" aria-label="'+(profile.favorites.includes(id)?"Retirer des favoris":"Ajouter aux favoris")+'" aria-pressed="'+profile.favorites.includes(id)+'">'+(profile.favorites.includes(id)?"♥":"♡")+'</button><button type="button" id="closeDialog" class="icon-btn" aria-label="Fermer">×</button></div></div><div class="dialog-title" id="dialogTitle">'+esc(f.name)+'</div><p class="dialog-label">'+esc(f.category)+'</p><span class="status-pill dialog-tag '+f.status+'">'+statuses[f.status]+'</span><p class="dialog-reason">'+esc(f.reason)+'</p><p class="dialog-advice">Ce repère concerne la tolérance des symptômes. Il ne prédit pas la guérison de la gastrite et aucun aliment ne traite H. pylori.</p><div class="tolerance-title">Ma tolérance personnelle</div><div class="tolerance-buttons"><button type="button" class="tolerance-button" data-tolerance="good">✓ Bien toléré</button><button type="button" class="tolerance-button" data-tolerance="mixed">~ Variable</button><button type="button" class="tolerance-button" data-tolerance="bad">✕ Mal toléré</button></div><label class="note-label" for="noteInput">Mes notes (portion, préparation, symptômes…)</label><textarea class="note-input" id="noteInput" maxlength="2000" placeholder="Ex. mieux toléré sans sauce.">'+esc(profile.notes[id]?.text||"")+'</textarea><div class="dialog-foot"><button type="button" class="wide-button secondary" id="addToMeal">'+(meal.has(id)?"Retirer du plateau":"Ajouter au plateau")+'</button><button type="button" class="wide-button" id="saveNote">Enregistrer</button></div></div>';
  const refreshTolerance=()=>document.querySelectorAll(".tolerance-button").forEach(b=>{const selected=b.dataset.tolerance===currentTolerance;b.classList.toggle("selected",selected);b.setAttribute("aria-pressed",selected);});
  refreshTolerance();
  $("closeDialog").onclick=()=>dialog.close();
  $("favoriteToggle").onclick=()=>{const has=profile.favorites.includes(id);profile.favorites=has?profile.favorites.filter(v=>v!==id):[...profile.favorites,id];const btn=$("favoriteToggle");btn.textContent=has?"♡":"♥";btn.classList.toggle("favorited",!has);btn.setAttribute("aria-pressed",!has);btn.setAttribute("aria-label",has?"Ajouter aux favoris":"Retirer des favoris");if(save())toast(has?"Favori retiré":"Favori ajouté");renderResults();renderPersonal();};
  document.querySelectorAll(".tolerance-button").forEach(b=>b.onclick=()=>{currentTolerance=currentTolerance===b.dataset.tolerance?"":b.dataset.tolerance;refreshTolerance();});
  $("saveNote").onclick=()=>{const text=$("noteInput").value.trim();if(currentTolerance||text)profile.notes[id]={tolerance:currentTolerance,text};else delete profile.notes[id];const saved=save();dialog.close();renderResults();renderPersonal();if(saved)toast("Observation enregistrée.");};
  $("addToMeal").onclick=()=>{if(meal.has(id)){meal.delete(id);$("addToMeal").textContent="Ajouter au plateau";toast("Retiré du plateau");}else{meal.add(id);$("addToMeal").textContent="Retirer du plateau";toast("Ajouté au plateau");}renderTravel();};
  if(!dialog.open)dialog.showModal();
}
dialog.addEventListener("click",e=>{if(e.target===dialog){const rect=dialog.getBoundingClientRect();if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)dialog.close();}});
document.addEventListener("click",e=>{const food=e.target.closest("[data-food]");if(food){openFood(food.dataset.food);return;}const mealButton=e.target.closest("[data-meal]");if(mealButton){const id=mealButton.dataset.meal;if(meal.has(id))meal.delete(id);else meal.add(id);renderTravel();}});
const cacheName="doux-static-v1.0.0";
const offlineFiles=["./","./index.html","./foods.js","./app.js","./style.css","./manifest.webmanifest","./icons/icon-192.png","./icons/icon-512.png"];
function setOffline(state,text,explanation){$("offlineButton").classList.remove("ready","error");if(state)$("offlineButton").classList.add(state);$("offlineText").textContent=text;$("offlineExplanation").textContent=explanation;}
async function verifyOffline(){
  if(!("serviceWorker" in navigator)||!("caches" in window)){setOffline("error","Non installé","Le mode hors ligne nécessite Safari ou un navigateur compatible sur un site HTTPS.");return;}
  try{
    const cache=await caches.open(cacheName);
    const checks=await Promise.all(offlineFiles.map(path=>cache.match(new URL(path,location.href).href)));
    const registration=await navigator.serviceWorker.getRegistration();
    if(checks.every(Boolean)&&registration?.active&&navigator.serviceWorker.controller){setOffline("ready",navigator.onLine?"Hors ligne prêt":"Hors ligne actif","Les fichiers et le catalogue sont enregistrés pour une utilisation sans réseau. Teste le mode avion avant ton départ.");}
    else setOffline("",navigator.onLine?"Préparation…":"Hors ligne incomplet","La préparation n'est pas terminée. Reconnecte-toi puis recharge l'application et attends l'indicateur vert.");
  }catch(e){setOffline("error","Non disponible","Le cache n'est pas accessible. Essaie dans Safari hors navigation privée, puis recharge avec une connexion.");}
}
async function setupSW(){
  if(!("serviceWorker" in navigator)){verifyOffline();return;}
  try{await navigator.serviceWorker.register("./sw.js");navigator.serviceWorker.ready.then(verifyOffline);navigator.serviceWorker.addEventListener("controllerchange",verifyOffline);await verifyOffline();}catch(e){setOffline("error","Non installé","Impossible de préparer le cache. Ouvre l'application depuis une adresse HTTPS et recharge avec internet.");}
}
$("offlineButton").onclick=()=>navigate("infos");$("retryOffline").onclick=async()=>{await setupSW();await verifyOffline();};
window.addEventListener("online",verifyOffline);window.addEventListener("offline",verifyOffline);
document.addEventListener("visibilitychange",()=>{if(!document.hidden)verifyOffline();});
$("totalFoods").textContent=FOODS.length;
syncFilters();renderResults();renderTravel();renderPersonal();navigate(location.hash.slice(1)||"chercher");setupSW();
