import { tools } from "./tools.js";

const nav = document.querySelector("#tool-nav");
const content = document.querySelector("#tool-content");
const title = document.querySelector("#tool-title");
const description = document.querySelector("#tool-description");
const category = document.querySelector("#tool-category");
const message = document.querySelector("#tool-message");
const search = document.querySelector("#tool-search");
let activeId = "json";

function setMessage(text, error=false){message.textContent=text;message.classList.toggle("error",error)}
function renderNav(filter=""){
  nav.replaceChildren();
  const matches=tools.filter(t=>`${t.name} ${t.category} ${t.description}`.toLowerCase().includes(filter.toLowerCase()));
  for(const tool of matches){
    const b=document.createElement("button");b.type="button";b.className=`nav-item${tool.id===activeId?" active":""}`;
    const icon=document.createElement("span");icon.className="nav-icon";icon.textContent=tool.icon;
    const label=document.createElement("span");label.textContent=tool.name;b.append(icon,label);
    b.addEventListener("click",()=>selectTool(tool.id));nav.append(b);
  }
  if(!matches.length){const empty=document.createElement("p");empty.className="hint";empty.textContent="No matching tools.";nav.append(empty)}
}
function selectTool(id){
  const tool=tools.find(t=>t.id===id);if(!tool)return;
  activeId=id;title.textContent=tool.name;description.textContent=tool.description;category.textContent=tool.category;
  content.replaceChildren();message.textContent="";message.classList.remove("error");
  tool.render(content,setMessage);renderNav(search.value);
}
search.addEventListener("input",()=>renderNav(search.value));
document.querySelector("#theme-toggle").addEventListener("click",()=>{document.documentElement.classList.toggle("light");localStorage.setItem("devtoolkit-theme",document.documentElement.classList.contains("light")?"light":"dark")});
if(localStorage.getItem("devtoolkit-theme")==="light")document.documentElement.classList.add("light");
document.querySelector("#year").textContent=new Date().getFullYear();
document.addEventListener("keydown",e=>{if(e.key==="/"&&!["INPUT","TEXTAREA"].includes(document.activeElement.tagName)){e.preventDefault();search.focus()}});
renderNav();selectTool(activeId);
