const encoder = new TextEncoder();
const decoder = new TextDecoder();

export const tools = [
  {id:"json",name:"JSON Formatter",icon:"{}",category:"DATA",description:"Format, minify and validate JSON.",render:jsonTool},
  {id:"base64",name:"Base64 Encoder",icon:"64",category:"ENCODING",description:"Encode text to Base64 or decode a Base64 string.",render:base64Tool},
  {id:"uuid",name:"UUID Generator",icon:"◇",category:"GENERATION",description:"Generate cryptographically random UUID v4 identifiers.",render:uuidTool},
  {id:"url",name:"URL Parser",icon:"↗",category:"WEB",description:"Inspect URL parts and query parameters.",render:urlTool},
  {id:"timestamp",name:"Timestamp Converter",icon:"◷",category:"TIME",description:"Convert Unix timestamps and date strings.",render:timestampTool},
  {id:"diff",name:"Text Diff Checker",icon:"±",category:"TEXT",description:"Compare two texts and identify added and removed lines.",render:diffTool},
  {id:"regex",name:"Regex Tester",icon:".*",category:"TEXT",description:"Test JavaScript regular expressions against sample text.",render:regexTool},
  {id:"hash",name:"Hash Generator",icon:"#",category:"CRYPTOGRAPHY",description:"Generate SHA-256, SHA-384 or SHA-512 digests.",render:hashTool}
];

function el(tag,attrs={},children=[]){const node=document.createElement(tag);for(const [k,v] of Object.entries(attrs)){if(k==="class")node.className=v;else if(k==="text")node.textContent=v;else node.setAttribute(k,v)}for(const child of children)node.append(child);return node}
function field(label,control){const wrap=el("label");wrap.append(el("span",{class:"field-label",text:label}),control);return wrap}
function area(placeholder,value=""){const a=el("textarea",{class:"editor",placeholder,spellcheck:"false"});a.value=value;return a}
function input(value="",placeholder=""){const a=el("input",{class:"input",value,placeholder});return a}
function button(label,fn,primary=false){const b=el("button",{class:primary?"btn primary":"btn",type:"button",text:label});b.addEventListener("click",fn);return b}
function output(){return el("pre",{class:"output"})}
function copyButton(getValue){return button("Copy result",async()=>{try{await navigator.clipboard.writeText(getValue());notify("Copied to clipboard.")}catch{notify("Clipboard access was blocked by the browser.",true)}})}
let notify=()=>{};

function jsonTool(root,setMessage){
  notify=setMessage;const src=area('Paste JSON here...',`{\n  "project": "DevToolkit",\n  "openSource": true\n}`),out=output();
  const run=(mode)=>{try{const parsed=JSON.parse(src.value);out.textContent=mode==="minify"?JSON.stringify(parsed):JSON.stringify(parsed,null,2);setMessage("Valid JSON.");}catch(e){out.textContent="";setMessage(`Invalid JSON: ${e.message}`,true)}};
  root.append(field("INPUT",src),el("div",{class:"actions"},[button("Format",()=>run("format"),true),button("Minify",()=>run("minify")),button("Clear",()=>{src.value="";out.textContent="";setMessage("")}),copyButton(()=>out.textContent)]),field("OUTPUT",out));
}
function base64Tool(root,setMessage){
  notify=setMessage;const src=area("Enter text or Base64..."),out=output();
  root.append(field("INPUT",src),el("div",{class:"actions"},[
    button("Encode",()=>{try{const bytes=encoder.encode(src.value);let binary="";for(let i=0;i<bytes.length;i+=0x8000)binary+=String.fromCharCode(...bytes.subarray(i,i+0x8000));out.textContent=btoa(binary);setMessage("Text encoded.")}catch(e){setMessage(e.message,true)}},true),
    button("Decode",()=>{try{const bytes=Uint8Array.from(atob(src.value.trim()),c=>c.charCodeAt(0));out.textContent=decoder.decode(bytes);setMessage("Base64 decoded.")}catch{setMessage("Invalid Base64 input.",true)}}),
    button("Clear",()=>{src.value="";out.textContent="";setMessage("")}),copyButton(()=>out.textContent)
  ]),field("OUTPUT",out),el("p",{class:"hint",text:"UTF-8 text is supported. Base64 is an encoding format, not encryption."}));
}
function uuidTool(root,setMessage){
  notify=setMessage;const count=input("5");count.type="number";count.min="1";count.max="1000";const out=output();
  root.append(el("div",{class:"field-row"},[field("NUMBER OF UUIDS (1–1000)",count)]),el("div",{class:"actions"},[button("Generate UUIDs",()=>{const n=Number(count.value);if(!Number.isInteger(n)||n<1||n>1000){setMessage("Enter a whole number from 1 to 1000.",true);return}out.textContent=Array.from({length:n},()=>crypto.randomUUID()).join("\n");setMessage(`${n} UUID(s) generated.`)},true),copyButton(()=>out.textContent)]),field("OUTPUT",out));
}
function urlTool(root,setMessage){
  notify=setMessage;const src=input("https://example.com/search?q=devtoolkit&utm_source=demo");const out=el("div",{class:"tool-grid"});
  root.append(field("URL",src),el("div",{class:"actions"},[button("Parse URL",()=>{try{const u=new URL(src.value);const rows=[["Protocol",u.protocol],["Hostname",u.hostname],["Port",u.port||"(default)"],["Path",u.pathname],["Fragment",u.hash||"(none)"],["Username",u.username||"(none)"],["Query parameters",u.search||"(none)"]];out.replaceChildren(...rows.map(([k,v])=>el("div",{class:"result-card"},[el("strong",{text:k}),el("span",{text:v})])));if([...u.searchParams].length){out.append(el("div",{class:"result-card"},[el("strong",{text:"Query parameters"}),...([...u.searchParams].map(([k,v])=>el("span",{text:`${k} = ${v}`})))]))}setMessage("URL parsed.")}catch{out.replaceChildren();setMessage("Enter a valid absolute URL, including https://.",true)}},true),button("Clear",()=>{src.value="";out.replaceChildren();setMessage("")})]),out);
}
function timestampTool(root,setMessage){
  notify=setMessage;const src=input(String(Math.floor(Date.now()/1000)));const date=input("");date.type="datetime-local";const out=output();
  root.append(el("div",{class:"split"},[field("UNIX TIMESTAMP (SECONDS OR MILLISECONDS)",src),field("DATE / TIME (LOCAL)",date)]),el("div",{class:"actions"},[
    button("Timestamp → Date",()=>{const n=Number(src.value);if(!Number.isFinite(n)){setMessage("Enter a valid numeric timestamp.",true);return}const ms=Math.abs(n)<1e11?n*1000:n;const d=new Date(ms);if(Number.isNaN(d.getTime())){setMessage("Timestamp is outside the supported date range.",true);return}date.value=new Date(ms-d.getTimezoneOffset()*60000).toISOString().slice(0,16);out.textContent=`UTC: ${d.toISOString()}\nLocal: ${d.toLocaleString()}\nMilliseconds: ${d.getTime()}`;setMessage("Timestamp converted.")},true),
    button("Date → Timestamp",()=>{if(!date.value){setMessage("Choose a date and time first.",true);return}const ms=new Date(date.value).getTime();out.textContent=`Seconds: ${Math.floor(ms/1000)}\nMilliseconds: ${ms}`;setMessage("Date converted.")})
  ]),field("OUTPUT",out),el("p",{class:"hint",text:"Timestamps with 10 digits are usually seconds; 13-digit timestamps are usually milliseconds. Local date input uses your browser's timezone."}));
}
function diffTool(root,setMessage){
  notify=setMessage;const a=area("Original text..."),b=area("Updated text..."),out=output();
  root.append(el("div",{class:"split"},[field("ORIGINAL",a),field("UPDATED",b)]),el("div",{class:"actions"},[button("Compare",()=>{const aa=a.value.split("\n"),bb=b.value.split("\n");const m=aa.length,n=bb.length;if(m*n>1000000){setMessage("Inputs are too large for this simple line comparison (limit: 1,000,000 matrix cells).",true);return}const dp=Array.from({length:m+1},()=>new Uint32Array(n+1));for(let i=m-1;i>=0;i--)for(let j=n-1;j>=0;j--)dp[i][j]=aa[i]===bb[j]?dp[i+1][j+1]+1:Math.max(dp[i+1][j],dp[i][j+1]);let i=0,j=0,lines=[];while(i<m&&j<n){if(aa[i]===bb[j]){lines.push("  "+aa[i]);i++;j++}else if(dp[i+1][j]>=dp[i][j+1])lines.push("- "+aa[i++]);else lines.push("+ "+bb[j++])}while(i<m)lines.push("- "+aa[i++]);while(j<n)lines.push("+ "+bb[j++]);out.textContent=lines.join("\n");setMessage("Comparison complete. Prefixes: + added, - removed, two spaces unchanged.")},true),button("Clear",()=>{a.value="";b.value="";out.textContent="";setMessage("")}),copyButton(()=>out.textContent)]),field("DIFF",out));
}
function regexTool(root,setMessage){
  notify=setMessage;const pattern=input("\\b\\w{4}\\b"),flags=input("gi"),src=area("Enter text to search...", "Find four-letter words in this sentence.");const out=output();
  root.append(el("div",{class:"split"},[field("REGULAR EXPRESSION",pattern),field("FLAGS",flags)]),field("TEST TEXT",src),el("div",{class:"actions"},[button("Test expression",()=>{try{const safeFlags=flags.value.includes("g")?flags.value:flags.value+"g";const re=new RegExp(pattern.value,safeFlags);const matches=[...src.value.matchAll(re)];out.textContent=matches.length?matches.map((m,i)=>`${i+1}. "${m[0]}" at index ${m.index}`).join("\n"):"No matches found.";setMessage(`${matches.length} match(es).`)}catch(e){setMessage(`Regex error: ${e.message}`,true);out.textContent=""}},true),copyButton(()=>out.textContent)]),field("MATCHES",out),el("p",{class:"hint",text:"Uses JavaScript RegExp syntax. Avoid running complex patterns on untrusted, very large input; some expressions can take a long time."}));
}
async function hashTool(root,setMessage){
  notify=setMessage;const src=area("Text to hash...");const algo=el("select",{class:"input"},[...["SHA-256","SHA-384","SHA-512"].map(v=>{const o=el("option",{value:v,text:v});return o})]);const out=output();
  root.append(field("INPUT",src),field("ALGORITHM",algo),el("div",{class:"actions"},[button("Generate hash",async()=>{try{const data=await crypto.subtle.digest(algo.value,encoder.encode(src.value));out.textContent=[...new Uint8Array(data)].map(x=>x.toString(16).padStart(2,"0")).join("");setMessage(`${algo.value} digest generated.`)}catch(e){setMessage(`Hashing failed: ${e.message}`,true)}},true),copyButton(()=>out.textContent)]),field("OUTPUT",out),el("p",{class:"hint",text:"Uses the browser Web Crypto API. Hashing is one-way; it is not encryption. Requires a secure context (HTTPS or localhost) in supported browsers."}));
}
