const KEY="amaziva_products"; const ADMIN_EMAIL="celialeonm97@gmail.com"; const ADMIN_PASSWORD="Whereveryouare97";
const $=id=>document.getElementById(id);
function get(){try{return JSON.parse(localStorage.getItem(KEY))||[]}catch{return []}}
function save(p){localStorage.setItem(KEY,JSON.stringify(p))}
function esc(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function logged(){return sessionStorage.getItem("amaziva_admin")==="1"}
function show(){ $("loginPanel").hidden=logged(); $("dashboard").hidden=!logged(); if(logged())render()}
$("loginForm").addEventListener("submit",e=>{e.preventDefault();if($("email").value.trim().toLowerCase()===ADMIN_EMAIL&&$("password").value===ADMIN_PASSWORD){sessionStorage.setItem("amaziva_admin","1");$("loginError").textContent="";show()}else $("loginError").textContent="Correo o contraseña incorrectos."});
$("logout").onclick=()=>{sessionStorage.removeItem("amaziva_admin");show()};
function render(){const list=$("adminList"),ps=get();list.innerHTML=ps.length?ps.map(p=>`<div class="admin-item"><img src="${esc(p.image)}" alt=""><div class="admin-info"><b>${esc(p.name)}</b><small>${esc(p.category||"Tecnología")} · ${esc(p.price||"Sin precio")}</small></div><div class="admin-actions"><button class="edit" data-edit="${esc(p.id)}">Editar</button><button class="delete" data-del="${esc(p.id)}">Eliminar</button></div></div>`).join(""):`<p class="muted">Todavía no has agregado productos.</p>`;document.querySelectorAll("[data-edit]").forEach(b=>b.onclick=()=>edit(b.dataset.edit));document.querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>del(b.dataset.del))}
function edit(id){const p=get().find(x=>x.id===id);if(!p)return;$("editId").value=p.id;$("name").value=p.name;$("price").value=p.price||"";$("category").value=p.category||"";$("image").value=p.image;$("amazonUrl").value=p.amazonUrl;$("description").value=p.description||"";$("cancelEdit").hidden=false;window.scrollTo({top:0,behavior:"smooth"})}
function del(id){if(confirm("¿Eliminar este producto?")){save(get().filter(p=>p.id!==id));render()}}
$("productForm").addEventListener("submit",e=>{e.preventDefault();const ps=get(), id=$("editId").value||crypto.randomUUID();const p={id,name:$("name").value.trim(),price:$("price").value.trim(),category:$("category").value.trim(),image:$("image").value.trim(),amazonUrl:$("amazonUrl").value.trim(),description:$("description").value.trim()};const i=ps.findIndex(x=>x.id===id);if(i>=0)ps[i]=p;else ps.unshift(p);save(ps);e.target.reset();$("editId").value="";$("cancelEdit").hidden=true;render()});
$("cancelEdit").onclick=()=>{ $("productForm").reset();$("editId").value="";$("cancelEdit").hidden=true };
show();