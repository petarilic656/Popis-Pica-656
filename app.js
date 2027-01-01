const STORAGE_KEY = "popisPica_jedinice_v14";
const PRODUCTS_KEY = "popisPica_products_jedinice_v13";
const DEFAULT_PRODUCTS = [{"category":"BELA VINA","name":"Džervin Sauvignon Blanc 0,75","volume":0.75,"unit":"L","locations":["magacin","sank","vitrina"]},{"category":"BELA VINA","name":"Jović Chardonnay 0,75","volume":0.75,"unit":"L","locations":["magacin","sank","vitrina"]},{"category":"BELA VINA","name":"Tikveš Luda Mara 0,75","volume":0.75,"unit":"L","locations":["magacin","sank","vitrina"]},{"category":"BELA VINA","name":"Deurić Severna Morava","volume":null,"unit":"flaša","locations":["magacin","sank","vitrina"]},{"category":"BELA VINA","name":"Tamjanika Stota Suza 0,75","volume":0.75,"unit":"L","locations":["magacin","sank","vitrina"]},{"category":"BELA VINA","name":"Tikveš Bela Voda 0,75","volume":0.75,"unit":"L","locations":["magacin","sank","vitrina"]},{"category":"CRVENA VINA","name":"Džervin Cuve 0,75","volume":0.75,"unit":"L","locations":["magacin","sank","vitrina"]},{"category":"CRVENA VINA","name":"Milosavljević Prokupac 0,75","volume":0.75,"unit":"L","locations":["magacin","sank","vitrina"]},{"category":"CRVENA VINA","name":"Deurić Probus 0,75","volume":0.75,"unit":"L","locations":["magacin","sank","vitrina"]},{"category":"CRVENA VINA","name":"Vukoje Vranac 0,75","volume":0.75,"unit":"L","locations":["magacin","sank","vitrina"]},{"category":"CRVENA VINA","name":"Bermet Kiš 0,5 l","volume":0.5,"unit":"L","locations":["magacin","sank","vitrina"]},{"category":"CRVENA VINA","name":"Radovanović Cab. Reserve 0,75","volume":0.75,"unit":"L","locations":["magacin","sank","vitrina"]},{"category":"CRVENA VINA","name":"Tikveš Barovo 0,75","volume":0.75,"unit":"L","locations":["magacin","sank","vitrina"]},{"category":"ROZE VINA","name":"Džervin Nijansa Rose 0,75","volume":0.75,"unit":"L","locations":["magacin","sank","vitrina"]},{"category":"ROZE VINA","name":"Erdevik Roze Nostra 0,75","volume":0.75,"unit":"L","locations":["magacin","sank","vitrina"]},{"category":"ROZE VINA","name":"Stemina Minna Rose 0,75 (litar)","volume":0.75,"unit":"L","locations":["magacin","sank","vitrina"]},{"category":"PENUŠAVA VINA","name":"Prosecco 0,7","volume":0.7,"unit":"L","locations":["magacin","sank"]},{"category":"RAKIJE","name":"Šljivovica","volume":null,"unit":"flaša","locations":["magacin","frizider","sank"]},{"category":"RAKIJE","name":"Dunjevača","volume":null,"unit":"flaša","locations":["magacin","frizider","sank"]},{"category":"RAKIJE","name":"Loza Žolta Tikveš 0,7","volume":0.7,"unit":"L","locations":["magacin","sank"]},{"category":"RAKIJE","name":"Orahovaca Manastir Kovilj 0,7","volume":0.7,"unit":"L","locations":["magacin","frizider","sank"]},{"category":"ALKOHOLNA PIĆA","name":"Martini","volume":null,"unit":"flaša","locations":["magacin","sank"]},{"category":"ALKOHOLNA PIĆA","name":"Džin","volume":null,"unit":"flaša","locations":["magacin","sank"]},{"category":"RAKIJE","name":"Medovača Žarić 0,7","volume":0.7,"unit":"L","locations":["magacin","frizider","sank"]},{"category":"ALKOHOLNA PIĆA","name":"Vodka","volume":null,"unit":"flaša","locations":["magacin","sank"]},{"category":"ALKOHOLNA PIĆA","name":"Vinjak","volume":null,"unit":"flaša","locations":["magacin","sank"]},{"category":"ALKOHOLNA PIĆA","name":"Vinjak 5","volume":null,"unit":"flaša","locations":["magacin","sank"]},{"category":"ALKOHOLNA PIĆA","name":"Campari","volume":null,"unit":"flaša","locations":["magacin","sank"]},{"category":"RAKIJE","name":"BB klekovača","volume":null,"unit":"flaša","locations":["magacin","sank"]},{"category":"ALKOHOLNA PIĆA","name":"Jägermeister","volume":null,"unit":"flaša","locations":["magacin","sank"]},{"category":"ALKOHOLNA PIĆA","name":"Pelinovac","volume":null,"unit":"flaša","locations":["magacin","sank"]},{"category":"ALKOHOLNA PIĆA","name":"Jack Daniels","volume":null,"unit":"flaša","locations":["magacin","sank"]},{"category":"ALKOHOLNA PIĆA","name":"Ballantine’s","volume":null,"unit":"flaša","locations":["magacin","sank"]},{"category":"ALKOHOLNA PIĆA","name":"Chivas","volume":null,"unit":"flaša","locations":["magacin","sank"]},{"category":"ALKOHOLNA PIĆA","name":"Johnny Walker Black 0,7","volume":0.7,"unit":"L","locations":["magacin","sank"]},{"category":"ALKOHOLNA PIĆA","name":"Johnny Walker Red","volume":null,"unit":"flaša","locations":["magacin","sank"]},{"category":"ALKOHOLNA PIĆA","name":"Jameson lit","volume":null,"unit":"flaša","locations":["magacin","sank"]},{"category":"ALKOHOLNA PIĆA","name":"Baileys Irish Cream 0,7","volume":0.7,"unit":"L","locations":["magacin","sank"]},{"category":"ALKOHOLNA PIĆA","name":"Courvoisier","volume":null,"unit":"flaša","locations":["magacin","sank"]},{"category":"ALKOHOLNA PIĆA","name":"Vekija","volume":null,"unit":"flaša","locations":["magacin","sank"]},{"category":"ALKOHOLNA PIĆA","name":"Amaro Montenegro 0,7","volume":0.7,"unit":"L","locations":["magacin","sank"]},{"category":"RAKIJE","name":"Rakija od divlje kruške 0,7","volume":0.7,"unit":"L","locations":["magacin","frizider","sank"]},{"category":"RAKIJE","name":"Viljamovka 0,7","volume":0.7,"unit":"L","locations":["magacin","frizider","sank"]},{"category":"RAKIJE","name":"Gorda šljiva 0,7","volume":0.7,"unit":"L","locations":["magacin","frizider","sank"]},{"category":"RAKIJE","name":"Kajsijevača 0,7","volume":0.7,"unit":"L","locations":["magacin","frizider","sank"]},{"category":"RAKIJE","name":"Dunja nova","volume":null,"unit":"flaša","locations":["magacin","sank"]},{"category":"BEZALKOHOLNA PIĆA","name":"Sok fl. breskva","volume":null,"unit":"kom","locations":["magacin","frizider","sank"]},{"category":"BEZALKOHOLNA PIĆA","name":"Đus","volume":null,"unit":"kom","locations":["magacin","sank","frizider"]},{"category":"BEZALKOHOLNA PIĆA","name":"Sok fl. jabuka","volume":null,"unit":"kom","locations":["magacin","frizider","sank"]},{"category":"BEZALKOHOLNA PIĆA","name":"Sok fl. borovnica","volume":null,"unit":"kom","locations":["magacin","frizider","sank"]},{"category":"BEZALKOHOLNA PIĆA","name":"Sok fl. jagoda","volume":null,"unit":"kom","locations":["magacin","frizider","sank"]},{"category":"BEZALKOHOLNA PIĆA","name":"Cedevita narandža","volume":null,"unit":"kom","locations":["magacin","sank"]},{"category":"BEZALKOHOLNA PIĆA","name":"Cedevita limun","volume":null,"unit":"kom","locations":["magacin","sank"]},{"category":"TOPLI NAPICI","name":"Nes kafa","volume":null,"unit":"kom","locations":["magacin","sank"]},{"category":"TOPLI NAPICI","name":"Kafa kom (kesica)","volume":null,"unit":"kom","locations":["magacin","sank"]},{"category":"TOPLI NAPICI","name":"Espresso","volume":null,"unit":"kg","locations":["magacin","sank"]},{"category":"PIVA","name":"Budweiser tamni","volume":null,"unit":"kom","locations":["magacin","frizider","sank"]},{"category":"PIVA","name":"Budweiser 0,33 (svetli)","volume":null,"unit":"kom","locations":["magacin","frizider"]},{"category":"PIVA","name":"Kronenbourg 1664 Blanc","volume":null,"unit":"kom","locations":["magacin","frizider","sank"]},{"category":"PIVA","name":"San Miguel","volume":null,"unit":"kom","locations":["magacin","frizider"]},{"category":"PIVA","name":"Tuborg","volume":null,"unit":"kom","locations":["magacin","frizider","sank"]},{"category":"PIVA","name":"Somersby jabuka","volume":null,"unit":"kom","locations":["magacin","frizider"]},{"category":"PIVA","name":"Somersby kruška","volume":null,"unit":"kom","locations":["magacin","frizider","sank"]},{"category":"BEZALKOHOLNA PIĆA","name":"Sprite","volume":null,"unit":"kom","locations":["magacin","frizider","sank"]},{"category":"BEZALKOHOLNA PIĆA","name":"Sweps Tonik","volume":null,"unit":"kom","locations":["magacin","frizider","sank"]},{"category":"BEZALKOHOLNA PIĆA","name":"Fanta","volume":null,"unit":"kom","locations":["magacin","frizider","sank"]},{"category":"BEZALKOHOLNA PIĆA","name":"Koka kola zero","volume":null,"unit":"kom","locations":["magacin","frizider","sank"]},{"category":"BEZALKOHOLNA PIĆA","name":"Sweps bitter lemon","volume":null,"unit":"kom","locations":["magacin","frizider","sank"]},{"category":"BEZALKOHOLNA PIĆA","name":"Flaširana voda 0,7","volume":0.7,"unit":"kom","locations":["magacin","frizider","sank"],"countAsBottles":true},{"category":"BEZALKOHOLNA PIĆA","name":"Flaširana voda 0,3","volume":0.3,"unit":"kom","locations":["magacin","sank"],"countAsBottles":true},{"category":"BEZALKOHOLNA PIĆA","name":"Kisela voda 0,3","volume":0.3,"unit":"kom","locations":["magacin","sank"],"countAsBottles":true},{"category":"BEZALKOHOLNA PIĆA","name":"Kisela voda 0,7","volume":0.7,"unit":"kom","locations":["magacin","frizider","sank"],"countAsBottles":true},{"category":"CRVENA VINA","name":"Vino kuće merlot (crveno-lit)","volume":null,"unit":"L","locations":["magacin","frizider","sank"],"directLiters":true},{"category":"BELA VINA","name":"Vino kuće chardonnay (belo-lit)","volume":null,"unit":"L","locations":["magacin","frizider","sank"],"directLiters":true},{"category":"ROZE VINA","name":"Vino kuće rose (roze-lit)","volume":null,"unit":"L","locations":["magacin","frizider","sank"],"directLiters":true},{"category":"BEZALKOHOLNA PIĆA","name":"Kokta 0,25","volume":null,"unit":"kom","locations":["magacin","frizider"]},{"category":"BEZALKOHOLNA PIĆA","name":"Koka kola","volume":null,"unit":"kom","locations":["magacin","sank"]},{"category":"PIVA","name":"Lav - bure","volume":null,"unit":"","locations":["magacin"]},{"category":"PIVA","name":"Carlsberg - bure","volume":null,"unit":"","locations":["magacin"]},{"category":"PIVA","name":"Erdinger - bure","volume":null,"unit":"","locations":["magacin"]},{"category":"ALKOHOLNA PIĆA","name":"Ramazzotti","volume":null,"unit":"flaša","locations":["magacin","sank"]},{"category":"ALKOHOLNA PIĆA","name":"Rum","volume":null,"unit":"flaša","locations":["magacin","sank"]},{"category":"BEZALKOHOLNA PIĆA","name":"SODA","volume":null,"unit":"kom","locations":["magacin","frizider"]}];
const KITCHEN_ORDER = ["Fanta","Sweps bitter lemon","Koka kola zero","Sprite","Sweps Tonik","Kokta 0,25","Budweiser 0,33 (svetli)","Budweiser tamni","Kronenbourg 1664 Blanc","San Miguel","Tuborg","Somersby kruška","Somersby jabuka","Đus","Sok fl. jabuka","Sok fl. breskva","Sok fl. borovnica","Sok fl. jagoda","Vino kuće rose (roze-lit)","Vino kuće merlot (crveno-lit)","Vino kuće chardonnay (belo-lit)","Kisela voda 0,7","Flaširana voda 0,7","SODA","Rakija od divlje kruške 0,7","Viljamovka 0,7","Kajsijevača 0,7","Orahovaca Manastir Kovilj 0,7","Medovača Žarić 0,7","Gorda šljiva 0,7","Šljivovica","Dunjevača"];
const SANK_ORDER = ["Sok fl. breskva","Sok fl. jabuka","Đus","Sok fl. jagoda","Sok fl. borovnica","Flaširana voda 0,7","Kisela voda 0,7","Flaširana voda 0,3","Kisela voda 0,3","Budweiser tamni","Kronenbourg 1664 Blanc","Somersby kruška","Tuborg","Fanta","Koka kola","Koka kola zero","Sweps bitter lemon","Sweps Tonik","Sprite","Kafa kom (kesica)","Espresso","Nes kafa","Cedevita narandža","Cedevita limun","Džervin Sauvignon Blanc 0,75","Jović Chardonnay 0,75","Tikveš Luda Mara 0,75","Deurić Severna Morava","Tamjanika Stota Suza 0,75","Tikveš Bela Voda 0,75","Džervin Cuve 0,75","Milosavljević Prokupac 0,75","Deurić Probus 0,75","Vukoje Vranac 0,75","Bermet Kiš 0,5 l","Radovanović Cab. Reserve 0,75","Tikveš Barovo 0,75","Džervin Nijansa Rose 0,75","Erdevik Roze Nostra 0,75","Stemina Minna Rose 0,75 (litar)","Prosecco 0,7","Šljivovica","Dunjevača","Loza Žolta Tikveš 0,7","Orahovaca Manastir Kovilj 0,7","Martini","Džin","Medovača Žarić 0,7","Vodka","Vinjak","Vinjak 5","Campari","BB klekovača","Jägermeister","Pelinovac","Jack Daniels","Ballantine’s","Chivas","Johnny Walker Black 0,7","Johnny Walker Red","Jameson lit","Baileys Irish Cream 0,7","Courvoisier","Vekija","Amaro Montenegro 0,7","Rakija od divlje kruške 0,7","Viljamovka 0,7","Gorda šljiva 0,7","Kajsijevača 0,7","Dunja nova","Budweiser 0,33 (svetli)","San Miguel","Somersby jabuka","Vino kuće merlot (crveno-lit)","Vino kuće chardonnay (belo-lit)","Vino kuće rose (roze-lit)","Ramazzotti","Rum"];
const LOCATIONS = [
  {id:"magacin",name:"MAGACIN"},
  {id:"frizider",name:"FRIŽIDER KUHINJA"},
  {id:"sank",name:"ŠANK"},
  {id:"vitrina",name:"VITRINA ZA VINO"},
  {id:"sala",name:"SALA"}
];
let products=[], state=null, tasks=[], step=0;

const $ = id => document.getElementById(id);
function show(id){["start","count","finish","results"].forEach(x=>$(x).classList.toggle("hidden",x!==id));}
function save(){if(state){state.step=step;state.products=products;localStorage.setItem(STORAGE_KEY,JSON.stringify(state));}}
function emptyState(){
 const data={};
 products.forEach((p,i)=>{data[i]={};LOCATIONS.forEach(l=>data[i][l.id]=l.id==="magacin"?{shelf:"",fridge:""}:{quantity:""});});
 return {started:false,finished:false,startTime:null,endTime:null,data,step:0};
}
function makeTasks(){
 tasks=[];
 LOCATIONS.forEach(loc=>{
  let indices=products.map((p,i)=>({p,i})).filter(x=>(x.p.locations||[]).includes(loc.id));
  if(loc.id==="frizider" || loc.id==="sank"){
   const order=loc.id==="frizider"?KITCHEN_ORDER:(loc.id==="sank"?SANK_ORDER:["Džervin Sauvignon Blanc 0,75", "Jović Chardonnay 0,75", "Tikveš Luda Mara 0,75", "Deurić Severna Morava", "Tamjanika Stota Suza 0,75", "Tikveš Bela Voda 0,75", "Džervin Cuve 0,75", "Milosavljević Prokupac 0,75", "Deurić Probus 0,75", "Vukoje Vranac 0,75", "Bermet Kiš 0,5 l", "Radovanović Cab. Reserve 0,75", "Tikveš Barovo 0,75", "Džervin Nijansa Rose 0,75", "Erdevik Roze Nostra 0,75", "Stemina Minna Rose 0,75 (litar)"]);
   const rank=new Map(order.map((name,i)=>[name,i]));
   indices.sort((a,b)=>(rank.get(a.p.name)??999)-(rank.get(b.p.name)??999));
  }
  indices.forEach(x=>tasks.push({productIndex:x.i,location:loc}));
 });
}
function startCount(){
 state=emptyState();state.started=true;state.startTime=new Date().toISOString();makeTasks();step=0;save();show("count");render();
}
function resumeCount(){
 const raw=localStorage.getItem(STORAGE_KEY);
 if(!raw){alert("Nema sačuvanog popisa.");return;}
 try{state=JSON.parse(raw);products=state.products||products;makeTasks();step=Math.min(state.step||0,Math.max(0,tasks.length-1));
  if(state.finished){show("finish");finishInfo();}else{show("count");render();}
 }catch(e){alert("Sačuvani popis nije moguće otvoriti.");}
}
function render(){
 if(step>=tasks.length){finishCount();return;}
 const t=tasks[step],p=products[t.productIndex],entry=state.data[t.productIndex][t.location.id];
 $("locationLabel").textContent=t.location.name;$("category").textContent=p.category;$("productName").textContent=p.name;
 $("productInfo").textContent=p.directLiters?"Unosi se direktna količina u litrima (L) na svim lokacijama; ne unosi se broj flaša.":(t.location.id==="sank"&&isLiterTracked(p)?"Unosi se direktno količina u litrima (L).":(p.countAsBottles?"Unosi se broj flaša; voda se uvek vodi u komadima.":(isLiterTracked(p)?"Unosi se broj flaša/komada; samo se ukupno preračunava u litre.":"Jedinica: "+(p.unit==="kg"?"kg":(p.unit===""?"burad":"kom")))));
 $("progressText").textContent="Proizvod "+(step+1)+" od "+tasks.length;
 $("bar").style.width=((step+1)/tasks.length*100)+"%";
 const mag=t.location.id==="magacin";$("magacinFields").classList.toggle("hidden",!mag);$("singleField").classList.toggle("hidden",mag);
 if(mag){$("shelf").value=entry.shelf;$("storageFridge").value=entry.fridge;$("magacinFields").querySelector(".small").textContent=p.directLiters?"Unesi litre (L) na polici i u frižideru.":(isLiterTracked(p)?"Unesi broj flaša na polici i u frižideru. Vina i rakije se ovde vode u komadima, a samo Ukupno se preračunava u litre.":(p.countAsBottles?"Unesi broj flaša na polici i u frižideru. Voda se svuda prikazuje u komadima.":"Unesi količinu na polici i u frižideru."));}
 else{
  $("quantity").value=entry.quantity;
  const directLiters=p.directLiters;
  const barLiters=t.location.id==="sank"&&isLiterTracked(p);
  $("singleLabelText").textContent=(directLiters||barLiters)?"Količina (L)":(p.unit==="kg"?"Količina (kg)":(p.unit===""?"Broj buradi":"Broj komada/flaša"));
  $("singleHint").textContent=directLiters?"Unesi direktno količinu u litrima (L), npr. 3 ili 0.55. Ne unosi broj flaša.":(barLiters?"Unesi direktno litre koje imaš na Šanku, npr. 0.55. Ne unosi broj flaša.":(isLiterTracked(p)?"Unesi broj flaša/komada. U ovoj lokaciji se vodi broj komada, a samo Ukupno se preračunava u litre.":(p.unit==="kg"?"Unesi količinu u kilogramima.":(p.unit===""?"Unesi broj buradi.":"Unesi broj komada/flaša."))));
 }
 save();
}
function readInputs(){
 const t=tasks[step],entry=state.data[t.productIndex][t.location.id];
 if(t.location.id==="magacin"){entry.shelf=$("shelf").value;entry.fridge=$("storageFridge").value;}
 else entry.quantity=$("quantity").value;
}
function saveNext(){readInputs();step++;save();render();}
function previous(){readInputs();if(step>0)step--;save();render();}
function skip(){step++;save();render();}
function finishCount(){state.finished=true;state.endTime=new Date().toISOString();save();show("finish");finishInfo();}
function fmtDate(x){return x?new Date(x).toLocaleString("sr-RS"):"—";}
function finishInfo(){$("timeInfo").textContent="Početak: "+fmtDate(state.startTime)+" | Kraj: "+fmtDate(state.endTime);}
function amount(i,loc){
 const e=state.data[i][loc];
 if(loc==="magacin") return (Number(e.shelf)||0)+(Number(e.fridge)||0);
 return Number(e.quantity)||0;
}
// Vina kuće se unose direktno u litrima na svim lokacijama.
// Ostala vina i rakije: komadi/flaše van Šanka, direktni litri na Šanku.
function isLiterTracked(p){
 return !!p.directLiters || ["BELA VINA","CRVENA VINA","ROZE VINA","PENUŠAVA VINA","RAKIJE"].includes(p.category);
}
function litersAt(i,loc){
 const p=products[i],n=amount(i,loc);
 if(!isLiterTracked(p)) return n;
 if(p.directLiters || loc==="sank") return n; // Vina kuće su svuda u litrima; Šank je direktan unos.
 return n*(p.volume||1); // Za ostala vina/rakije bez poznate zapremine računa se 1 L po flaši.
}
function total(i){
 const p=products[i];
 if(isLiterTracked(p)) return LOCATIONS.reduce((sum,l)=>sum+litersAt(i,l.id),0);
 return LOCATIONS.reduce((sum,l)=>sum+amount(i,l.id),0);
}
function unitFor(p,isTotal=false,locationId=""){
 if(isLiterTracked(p)) {
  if(p.directLiters||isTotal||locationId==="sank") return "L";
  return p.category==="RAKIJE" ? "" : "kom";
 }
 if(p.unit==="kg") return "kg";
 if(p.unit==="") return ""; // Pivo u buretu: samo broj buradi.
 if(p.category==="ALKOHOLNA PIĆA") return "";
 return "kom";
}
function fmt(n,u){return (Math.round(n*100)/100).toLocaleString("sr-RS")+(u?" "+u:"");}
function results(){
 let h="<table><thead><tr><th>Kategorija</th><th>Proizvod</th><th>Magacin</th><th>Frižider</th><th>Šank</th><th>Sala</th><th>Ukupno</th></tr></thead><tbody>";
 products.forEach((p,i)=>{
  h+="<tr><td>"+esc(p.category)+"</td><td>"+esc(p.name)+"</td>";
  LOCATIONS.forEach(l=>{let n=amount(i,l.id);h+="<td>"+(n?fmt(n,unitFor(p,false,l.id)):"—")+"</td>";});
  const sum=total(i);
  h+="<td class='total'>"+(sum?fmt(sum,unitFor(p,true)):"—")+"</td></tr>";
 });
 $("resultTable").innerHTML=h+"</tbody></table>";show("results");
}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function setExportMessage(message){const el=$("exportStatus");if(el)el.textContent=message;}
function download(name,content,type){
 const blob=new Blob([content],{type}),url=URL.createObjectURL(blob),a=document.createElement("a");
 a.href=url;a.download=name;a.style.display="none";document.body.appendChild(a);a.click();
 setTimeout(()=>{URL.revokeObjectURL(url);a.remove();},60000);
}
// Minimalni XLSX generator bez interneta i dodatnih biblioteka (offline radi i na iPhone-u).
function xmlEscape(value){return String(value??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/\"/g,"&quot;").replace(/'/g,"&apos;");}
function colName(n){let out="";while(n){let r=(n-1)%26;out=String.fromCharCode(65+r)+out;n=Math.floor((n-1)/26);}return out;}
function crc32(bytes){let c=-1;for(let i=0;i<bytes.length;i++){c^=bytes[i];for(let j=0;j<8;j++)c=(c>>>1)^((c&1)?0xEDB88320:0);}return (c^-1)>>>0;}
function zipStore(files){
 const enc=new TextEncoder(), local=[], central=[];let offset=0;
 const u16=n=>[n&255,(n>>>8)&255],u32=n=>[n&255,(n>>>8)&255,(n>>>16)&255,(n>>>24)&255];
 for(const file of files){const name=enc.encode(file.name),data=enc.encode(file.data),crc=crc32(data);
  const lh=new Uint8Array([...u32(0x04034b50),...u16(20),...u16(0x0800),...u16(0),...u16(0),...u16(0),...u32(crc),...u32(data.length),...u32(data.length),...u16(name.length),...u16(0),...name,...data]);local.push(lh);
  const ch=new Uint8Array([...u32(0x02014b50),...u16(20),...u16(20),...u16(0x0800),...u16(0),...u16(0),...u16(0),...u32(crc),...u32(data.length),...u32(data.length),...u16(name.length),...u16(0),...u16(0),...u16(0),...u16(0),...u32(0),...u32(offset),...name]);central.push(ch);offset+=lh.length;
 }
 const centralSize=central.reduce((a,b)=>a+b.length,0),count=files.length;
 const end=new Uint8Array([...u32(0x06054b50),...u16(0),...u16(0),...u16(count),...u16(count),...u32(centralSize),...u32(offset),...u16(0)]);
 return new Blob([...local,...central,end],{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"});
}
function makeXlsx(){
 const dataRows=[
  ["POPIS PIĆA","","","","","",""],
  ["Datum",fmtDate(state.startTime)],
  ["Početak",fmtDate(state.startTime)],
  ["Kraj",fmtDate(state.endTime)],
  [],
  ["Kategorija","Proizvod",...LOCATIONS.map(l=>l.name),"Ukupno"]
 ];
 products.forEach((p,i)=>dataRows.push([p.category,p.name,...LOCATIONS.map(l=>{const n=amount(i,l.id);return n?fmt(n,unitFor(p,false,l.id)):"—";}),total(i)?fmt(total(i),unitFor(p,true)):"—"]));
 const widths=[22,38,...LOCATIONS.map(()=>18),18];
 let sheet=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetViews><sheetView workbookViewId="0" showGridLines="0"><pane ySplit="6" xSplit="2" topLeftCell="C7" activePane="bottomRight" state="frozen"/></sheetView></sheetViews><cols>${widths.map((w,i)=>`<col min="${i+1}" max="${i+1}" width="${w}" customWidth="1"/>`).join("")}</cols><sheetData>`;
 dataRows.forEach((row,ri)=>{const r=ri+1;if(!row.length){sheet+=`<row r="${r}"/>`;return;}sheet+=`<row r="${r}"${r===1?' ht="30" customHeight="1"':''}>`;row.forEach((v,ci)=>{if(v===undefined||v===null||v==="")return;const ref=colName(ci+1)+r;let style=0;if(r===1)style=1;else if(r>=6&&r===6)style=2;else if(r>=7)style=(ci===LOCATIONS.length+1?4:((r%2===1)?3:0));else if(r>=2&&r<=4)style=5;sheet+=`<c r="${ref}" t="inlineStr" s="${style}"><is><t xml:space="preserve">${xmlEscape(v)}</t></is></c>`;});sheet+=`</row>`;});
 sheet+=`</sheetData><autoFilter ref="A6:${colName(LOCATIONS.length+3)}${dataRows.length}"/><pageMargins left="0.25" right="0.25" top="0.5" bottom="0.5" header="0.2" footer="0.2"/><pageSetup orientation="landscape" fitToWidth="1" fitToHeight="0"/></worksheet>`;
 const styles=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="5"><font><sz val="11"/><name val="Aptos"/></font><font><b/><sz val="18"/><color rgb="FFFFFFFF"/><name val="Aptos Display"/></font><font><b/><color rgb="FFFFFFFF"/><name val="Aptos"/></font><font><color rgb="FF17365D"/><b/><name val="Aptos"/></font><font><b/><color rgb="FF17365D"/><name val="Aptos"/></font></fonts><fills count="5"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF17365D"/></patternFill></fill><fill><patternFill patternType="solid"><fgColor rgb="FFF2F6FA"/></patternFill></fill><fill><patternFill patternType="solid"><fgColor rgb="FFDCE6F1"/></patternFill></fill></fills><borders count="2"><border/><border><bottom style="thin"><color rgb="FFD9E2F3"/></bottom></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="6"><xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0"/><xf numFmtId="0" fontId="1" fillId="2" borderId="0" applyFont="1" applyFill="1"/><xf numFmtId="0" fontId="2" fillId="2" borderId="1" applyFont="1" applyFill="1"/><xf numFmtId="0" fontId="0" fillId="3" borderId="1" applyFill="1"/><xf numFmtId="0" fontId="4" fillId="4" borderId="1" applyFont="1" applyFill="1"/><xf numFmtId="0" fontId="3" fillId="4" borderId="1" applyFont="1" applyFill="1"/></cellXfs></styleSheet>`;
 return zipStore([
  {name:"[Content_Types].xml",data:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>`},
  {name:"_rels/.rels",data:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>`},
  {name:"xl/workbook.xml",data:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="Popis pića" sheetId="1" r:id="rId1"/></sheets></workbook>`},
  {name:"xl/_rels/workbook.xml.rels",data:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`},
  {name:"xl/worksheets/sheet1.xml",data:sheet},{name:"xl/styles.xml",data:styles}
 ]);
}
async function exportCSV(){
 if(!state||!state.data){setExportMessage("Nema završenog popisa za izvoz.");return;}
 const blob=makeXlsx(),filename="popis_pica.xlsx";
 try{
  const file=new File([blob],filename,{type:blob.type});
  if(navigator.share&&navigator.canShare&&navigator.canShare({files:[file]})){
   await navigator.share({files:[file],title:"Popis pića",text:"Excel tabela popisa pića (.xlsx)."});
   setExportMessage("Excel fajl je spreman — izaberi Sačuvaj u Datoteke ili Excel.");return;
  }
 }catch(err){if(err&&err.name==="AbortError"){setExportMessage("Deljenje je otkazano. Pritisni izvoz ponovo kada budeš spreman.");return;}}
 download(filename,blob,"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
 setExportMessage("Pravi Excel fajl (.xlsx) je generisan.");
}
function exportJSON(){download("popis_pica_rezerva.json",JSON.stringify({products,state},null,2),"application/json");}
function clearAll(){if(confirm("Obrisati sačuvani popis i lokalne podatke?")){localStorage.removeItem(STORAGE_KEY);localStorage.removeItem(PRODUCTS_KEY);location.reload();}}
products=DEFAULT_PRODUCTS;
localStorage.setItem(PRODUCTS_KEY,JSON.stringify(products));
$("loadedInfo").textContent="Učitana ispravljena baza: "+products.length+" proizvoda.";
show("start");
