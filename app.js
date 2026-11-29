const KEY = "taskflow-demo-v1";
let tasks = JSON.parse(localStorage.getItem(KEY) || "[]");
let filter = "all";
const $ = id => document.getElementById(id);
const today = new Date().toISOString().slice(0,10);
function save(){localStorage.setItem(KEY,JSON.stringify(tasks));render();}
function addTask(title,category,due){tasks.unshift({id:crypto.randomUUID?crypto.randomUUID():String(Date.now()),title,category,due,done:false,created:Date.now()});save();}
function render(){
  const search=$("search").value.trim().toLowerCase();
  const visible=tasks.filter(t=>(filter==="all"||(filter==="active"&&!t.done)||(filter==="completed"&&t.done))&&t.title.toLowerCase().includes(search));
  $("all-count").textContent=tasks.length;
  $("active-count").textContent=tasks.filter(t=>!t.done).length;
  $("completed-count").textContent=tasks.filter(t=>t.done).length;
  const done=tasks.filter(t=>t.done).length, pct=tasks.length?Math.round(done/tasks.length*100):0;
  $("progress-percent").textContent=pct+"%";
  $("list-title").textContent=filter==="all"?"All tasks":filter==="active"?"Active tasks":"Completed tasks";
  $("list-subtitle").textContent=filter==="all"?"Everything you need to get done.":filter==="active"?"Your next steps are waiting.":"Look at what you have accomplished.";
  $("task-list").innerHTML="";
  if(!visible.length){$("task-list").innerHTML=`<div class="empty">${search?"No tasks match your search.":"Nothing here yet — add your first task above."}</div>`;return;}
  visible.forEach(t=>{
    const card=document.createElement("article");card.className="task-card"+(t.done?" is-done":"");
    const check=document.createElement("button");check.className="check"+(t.done?" done":"");check.setAttribute("aria-label",t.done?"Mark active":"Mark completed");check.textContent=t.done?"✓":"";
    check.onclick=()=>{t.done=!t.done;save();};
    const info=document.createElement("div");info.className="task-info";
    const name=document.createElement("div");name.className="task-name";name.textContent=t.title;
    const meta=document.createElement("div");meta.className="task-meta";
    const tag=document.createElement("span");tag.className="tag "+t.category;tag.textContent=t.category;meta.append(tag);
    if(t.due){const due=document.createElement("span");due.className="due"+(!t.done&&t.due<today?" overdue":"");due.textContent=(t.due<today&&!t.done?"Overdue · ":"Due · ")+new Date(t.due+"T00:00:00").toLocaleDateString(undefined,{month:"short",day:"numeric"});meta.append(due);}
    info.append(name,meta);
    const del=document.createElement("button");del.className="delete-btn";del.textContent="×";del.setAttribute("aria-label","Delete task");del.onclick=()=>{tasks=tasks.filter(x=>x.id!==t.id);save();};
    card.append(check,info,del);$("task-list").append(card);
  });
}
$("task-form").addEventListener("submit",e=>{e.preventDefault();const title=$("task-title").value.trim();if(!title)return;addTask(title,$("task-category").value,$("task-date").value);e.target.reset();$("task-title").focus();});
document.querySelectorAll(".nav-item").forEach(btn=>btn.addEventListener("click",()=>{filter=btn.dataset.filter;document.querySelectorAll(".nav-item").forEach(x=>x.classList.toggle("active",x===btn));render();}));
$("search").addEventListener("input",render);
if(!tasks.length){tasks=[{id:"sample-1",title:"Review cloud computing notes",category:"Study",due:today,done:false},{id:"sample-2",title:"Prepare project repository",category:"Work",due:"",done:false},{id:"sample-3",title:"Plan the week ahead",category:"Personal",due:"",done:true}];localStorage.setItem(KEY,JSON.stringify(tasks));}
render();
