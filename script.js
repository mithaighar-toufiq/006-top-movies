if(window.Element&&!Element.prototype.scrollIntoView){Element.prototype.scrollIntoView=function(){};}

"use strict";
const KEY="tousi-top-movies-v1";
const SEED=[
{id:1,title:"3 Idiots",director:"Rajkumar Hirani",year:2009,genre:"Comedy",rating:9.2,note:"All is well."},
{id:2,title:"Dangal",director:"Nitesh Tiwari",year:2016,genre:"Drama",rating:8.8,note:"Wrestling, family, grit."},
{id:3,title:"Sholay",director:"Ramesh Sippy",year:1975,genre:"Action",rating:8.6,note:"The classic."},
{id:4,title:"Inception",director:"Christopher Nolan",year:2010,genre:"Sci-Fi",rating:8.9,note:"Dreams inside dreams."},
{id:5,title:"Spirited Away",director:"Hayao Miyazaki",year:2001,genre:"Animation",rating:9.0,note:"Beautiful and strange."},
{id:6,title:"Lagaan",director:"Ashutosh Gowariker",year:2001,genre:"Drama",rating:8.4,note:"Cricket against the empire."}
];
let movies;
try{movies=JSON.parse(localStorage.getItem(KEY))||JSON.parse(JSON.stringify(SEED));}catch(e){movies=JSON.parse(JSON.stringify(SEED));}
let editingId=null;
const $=id=>document.getElementById(id);
function save(){try{localStorage.setItem(KEY,JSON.stringify(movies));}catch(e){}}
function hue(title){let h=0;for(const c of title)h=(h*31+c.charCodeAt(0))%360;return h;}
function esc(s){const d=document.createElement("div");d.textContent=s==null?"":String(s);return d.innerHTML;}
function renderGenres(){
  const genres=[...new Set(movies.map(m=>m.genre))].sort();
  const cur=$("genreFilter").value;
  $("genreFilter").innerHTML='<option value="">All genres</option>'+genres.map(g=>'<option'+(g===cur?" selected":"")+'>'+esc(g)+"</option>").join("");
}
function visibleMovies(){
  const q=$("search").value.trim().toLowerCase(),g=$("genreFilter").value;
  let list=movies.filter(m=>(!g||m.genre===g)&&(!q||m.title.toLowerCase().includes(q)||(m.director||"").toLowerCase().includes(q)));
  const s=$("sort").value;
  list.sort((a,b)=>s==="title"?a.title.localeCompare(b.title):s==="year-desc"?b.year-a.year:s==="year-asc"?a.year-b.year:b.rating-a.rating);
  return list;
}
function render(){
  renderGenres();
  const list=visibleMovies();
  $("stats").textContent=movies.length+" movie(s) saved on this device · showing "+list.length+
    (movies.length?" · average rating "+(movies.reduce((s,m)=>s+m.rating,0)/movies.length).toFixed(1)+"/10":"");
  $("empty").hidden=list.length>0;
  $("grid").innerHTML=list.map(m=>{
    const h=hue(m.title),stars=Math.round(m.rating/2);
    let starBtns="";
    for(let i=1;i<=5;i++)starBtns+='<button type="button" data-star="'+i+'" data-id="'+m.id+'" class="'+(i<=stars?"on":"")+'" aria-label="Rate '+i+' of 5 stars">&#9733;</button>';
    return '<article class="card"><div class="poster" style="background:linear-gradient(150deg,hsl('+h+',55%,32%),hsl('+((h+50)%360)+',60%,16%))">'+
      "<span>"+esc(m.title)+'</span><i>'+Number(m.rating).toFixed(1)+"</i></div>"+
      '<div class="info"><div class="meta">'+m.year+" · "+esc(m.genre)+(m.director?" · dir. "+esc(m.director):"")+"</div>"+
      '<div class="stars">'+starBtns+"</div>"+
      (m.note?'<div class="meta">'+esc(m.note)+"</div>":"")+
      '<div class="row"><button type="button" class="ghost" data-edit="'+m.id+'">Edit</button>'+
      '<button type="button" class="danger" data-del="'+m.id+'">Delete</button></div></div></article>';
  }).join("");
}
$("grid").addEventListener("click",e=>{
  const star=e.target.closest("[data-star]"),edit=e.target.closest("[data-edit]"),del=e.target.closest("[data-del]");
  if(star){const m=movies.find(x=>x.id==star.dataset.id);if(m){m.rating=Number(star.dataset.star)*2;save();render();}}
  if(edit)openForm(movies.find(x=>x.id==edit.dataset.edit));
  if(del){const m=movies.find(x=>x.id==del.dataset.del);
    if(m&&confirm('Delete "'+m.title+'" from your list?')){movies=movies.filter(x=>x.id!==m.id);save();render();}}
});
function openForm(m){
  editingId=m?m.id:null;
  $("formTitle").textContent=m?"Edit movie":"Add movie";
  $("fTitle").value=m?m.title:"";$("fDirector").value=m?m.director||"":"";
  $("fYear").value=m?m.year:"";$("fGenre").value=m?m.genre:"Drama";
  $("fRating").value=m?m.rating:"";$("fNote").value=m?m.note||"":"";
  $("formErr").textContent="";$("movieForm").classList.add("open");$("fTitle").focus();
  $("movieForm").scrollIntoView({behavior:"smooth",block:"start"});
}
$("addBtn").onclick=()=>openForm(null);
$("cancelBtn").onclick=()=>$("movieForm").classList.remove("open");
$("movieForm").addEventListener("submit",e=>{
  e.preventDefault();
  const title=$("fTitle").value.trim(),year=Number($("fYear").value),rating=$("fRating").value===""?0:Number($("fRating").value);
  const thisYear=new Date().getFullYear();
  if(!title)return $("formErr").textContent="Title is required.";
  if(!Number.isInteger(year)||year<1888||year>thisYear+2)return $("formErr").textContent="Year must be between 1888 and "+(thisYear+2)+".";
  if(isNaN(rating)||rating<0||rating>10)return $("formErr").textContent="Rating must be between 0 and 10.";
  const dup=movies.some(m=>m.id!==editingId&&m.title.toLowerCase()===title.toLowerCase()&&m.year===year);
  if(dup)return $("formErr").textContent="That movie (same title and year) is already in your list.";
  const data={title,director:$("fDirector").value.trim(),year,genre:$("fGenre").value,rating,note:$("fNote").value.trim()};
  if(editingId){Object.assign(movies.find(m=>m.id===editingId),data);}
  else movies.push(Object.assign({id:Date.now()},data));
  save();$("movieForm").classList.remove("open");render();
});
["search","genreFilter","sort"].forEach(id=>$(id).addEventListener("input",render));
render();
