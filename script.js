const tools = [
  {id:"meta",name:"Meta Description Helper",category:"SEO",icon:"⌕",desc:"Create a concise search description from a page topic.",label:"Page topic or title",placeholder:"Example: Beginner guide to sports cars",run:metaDescription},
  {id:"titles",name:"SEO Title Ideas",category:"SEO",icon:"✧",desc:"Get starter title ideas for your article or page.",label:"Main keyword or topic",placeholder:"Example: best sports cars for beginners",run:seoTitles},
  {id:"topics",name:"Blog Topic Ideas",category:"SEO",icon:"▤",desc:"Turn a niche into useful blog post ideas.",label:"Your niche",placeholder:"Example: home gardening",run:blogTopics},
  {id:"caption",name:"Caption Starter",category:"Social Media",icon:"◎",desc:"Draft social captions for a post or announcement.",label:"Describe your post",placeholder:"Example: A new product launch",run:captionStarter},
  {id:"hashtags",name:"Hashtag Ideas",category:"Social Media",icon:"#",desc:"Suggest relevant hashtag ideas from a topic.",label:"Post topic",placeholder:"Example: photography tips",run:hashtagIdeas},
  {id:"summary",name:"Text Summary",category:"Productivity",icon:"≡",desc:"Make a long passage shorter while keeping its main points.",label:"Text to summarize",placeholder:"Paste your text here...",run:summarize},
  {id:"clean",name:"Paragraph Cleaner",category:"Writing",icon:"✎",desc:"Tidy spacing and common formatting issues in text.",label:"Your paragraph",placeholder:"Paste your paragraph here...",run:cleanParagraph},
  {id:"keywords",name:"Keyword Variation Ideas",category:"SEO",icon:"⌘",desc:"Brainstorm related keyword phrases from a seed keyword.",label:"Main keyword",placeholder:"Example: used sports cars",run:keywordVariations},
  {id:"email",name:"AI Email Writer",category:"Writing",icon:"✉",desc:"Create a polite email draft from your key points.",label:"What should the email say?",placeholder:"Example: Ask a company about an internship opportunity",run:emailWriter},
  {id:"youtube",name:"YouTube Description Generator",category:"Social Media",icon:"▶",desc:"Draft a clear description for a YouTube video.",label:"Video topic and key points",placeholder:"Example: 5 beginner photography tips",run:youtubeDescription},
  {id:"product",name:"Product Description Generator",category:"Writing",icon:"◇",desc:"Write a simple product description using details you provide.",label:"Product name and features",placeholder:"Example: Stainless steel water bottle, 750ml, leak-resistant",run:productDescription},
  {id:"grammar",name:"Grammar Checker",category:"Writing",icon:"✓",desc:"Check basic punctuation, spacing and common wording issues.",label:"Text to check",placeholder:"Paste your text here...",run:grammarCheck},
  {id:"resume",name:"Resume Summary Generator",category:"Writing",icon:"▣",desc:"Draft a short, factual profile summary from your experience.",label:"Your skills and experience",placeholder:"Example: Beginner SEO learner with experience writing blog posts",run:resumeSummary}
];

const grid=document.getElementById("toolGrid"), search=document.getElementById("searchInput"), modal=document.getElementById("toolModal");
let activeFilter="all", activeTool=null;
function render(){
  const q=search.value.trim().toLowerCase();
  const visible=tools.filter(t=>(activeFilter==="all"||t.category===activeFilter)&&(`${t.name} ${t.desc} ${t.category}`).toLowerCase().includes(q));
  grid.innerHTML=visible.map(t=>`<article class="tool-card"><div class="tool-icon">${t.icon}</div><h3>${t.name}</h3><p>${t.desc}</p><button data-id="${t.id}">Open tool <span>→</span></button></article>`).join("");
  document.getElementById("emptyState").hidden=visible.length!==0;
  document.querySelectorAll(".chip").forEach(b=>b.classList.toggle("selected",b.dataset.filter===activeFilter));
  document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.filter===activeFilter));
}
function setFilter(f){activeFilter=f;render()}
document.querySelectorAll("[data-filter]").forEach(b=>b.addEventListener("click",()=>setFilter(b.dataset.filter)));
search.addEventListener("input",render);
grid.addEventListener("click",e=>{const b=e.target.closest("button[data-id]");if(b)openTool(b.dataset.id)});
function openTool(id){activeTool=tools.find(t=>t.id===id);if(!activeTool)return;
 document.getElementById("modalCategory").textContent=activeTool.category.toUpperCase();
 document.getElementById("modalTitle").textContent=activeTool.name;
 document.getElementById("modalDescription").textContent=activeTool.desc;
 document.getElementById("inputLabel").textContent=activeTool.label;
 document.getElementById("toolInput").placeholder=activeTool.placeholder;
 document.getElementById("toolInput").value="";
 document.getElementById("resultWrap").hidden=true;
 modal.hidden=false;document.body.style.overflow="hidden";document.getElementById("toolInput").focus();
}
function closeTool(){modal.hidden=true;document.body.style.overflow=""}
document.getElementById("closeModal").addEventListener("click",closeTool);
modal.addEventListener("click",e=>{if(e.target===modal)closeTool()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!modal.hidden)closeTool()});
document.getElementById("clearTool").addEventListener("click",()=>{document.getElementById("toolInput").value="";document.getElementById("resultWrap").hidden=true});
document.getElementById("runTool").addEventListener("click",()=>{
 const value=document.getElementById("toolInput").value.trim();
 if(!value){document.getElementById("toolInput").focus();return}
 const result=activeTool.run(value);
 document.getElementById("toolResult").textContent=result;
 document.getElementById("resultWrap").hidden=false;
});
document.getElementById("copyResult").addEventListener("click",async()=>{
 const text=document.getElementById("toolResult").textContent,btn=document.getElementById("copyResult");
 try{await navigator.clipboard.writeText(text);btn.textContent="Copied!";setTimeout(()=>btn.textContent="Copy text",1400)}
 catch{btn.textContent="Select and copy"}
});

function titleCase(s){return s.replace(/\b\w/g,c=>c.toUpperCase())}
function metaDescription(s){const topic=s.replace(/[.!?]+$/,"");return `Discover ${topic.toLowerCase()} with this helpful guide. Explore key tips, useful information and practical ideas to help you get started.`.slice(0,160)}
function seoTitles(s){const t=titleCase(s);return [`${t}: A Simple Beginner's Guide`,`What to Know About ${t}`,`${t}: Tips, Ideas and Helpful Advice`,`How to Get Started With ${t}`,`A Practical Guide to ${t}`].join("\n")}
function blogTopics(s){const t=titleCase(s);return [`Beginner's Guide to ${t}`,`Common ${t} Mistakes and How to Avoid Them`,`Simple ${t} Tips for Beginners`,`Tools and Resources That Can Help With ${t}`,`Frequently Asked Questions About ${t}`,`How to Choose the Right ${t} Approach`,`A Step-by-Step Introduction to ${t}`,`Useful ${t} Ideas to Try`].map((x,i)=>`${i+1}. ${x}`).join("\n")}
function captionStarter(s){return `A little update about ${s.toLowerCase()}! ✨\n\nSharing this with you — what do you think? Let us know in the comments.\n\n#NewPost #Community #ShareYourThoughts`}
function hashtagIdeas(s){const words=s.toLowerCase().replace(/[^a-z0-9 ]/g," ").split(/\s+/).filter(Boolean);const tags=[...new Set([...words,`${words[0]||"ideas"}tips`,`${words[0]||"daily"}community`])];return tags.map(w=>"#"+w.replace(/\s+/g,"")).join(" ")}
function summarize(s){const sentences=s.match(/[^.!?]+[.!?]?/g)||[s];return sentences.slice(0,Math.max(1,Math.ceil(sentences.length/3))).map(x=>x.trim()).filter(Boolean).join(" ")}
function cleanParagraph(s){return s.replace(/[ \t]+/g," ").replace(/\s*\n\s*/g,"\n").replace(/\n{3,}/g,"\n\n").trim()}
function keywordVariations(s){const t=s.trim();return [`${t} for beginners`,`best ${t}`,`${t} tips`,`how to choose ${t}`,`${t} guide`,`affordable ${t}`,`${t} ideas`,`types of ${t}`,`${t} benefits`,`how does ${t} work`].join("\n")}
function emailWriter(s){return `Subject: ${titleCase(s.split(/[.!?]/)[0].slice(0,55))}\n\nHello,\n\nI hope you are doing well.\n\n${s}\n\nThank you for your time and consideration. I look forward to hearing from you.\n\nBest regards,\n[Your Name]`}
function youtubeDescription(s){return `${s}\n\nIn this video, we explore the topic and share helpful points to get you started. Watch until the end, and share your thoughts in the comments.\n\nIf you found this video useful, consider subscribing for more content.\n\n#YouTube #Learning #Tips`}
function productDescription(s){return `Meet ${titleCase(s.split(/[,.]/)[0])}.\n\nDesigned with your needs in mind, this product offers the following details: ${s}.\n\nReview the product specifications to decide whether it is right for you.`}
function grammarCheck(s){return s.replace(/\s+([,.!?;:])/g,"$1").replace(/([.!?])([A-Za-z])/g,"$1 $2").replace(/\bi\b/g,"I").replace(/(^\s*[a-z])/gm,m=>m.toUpperCase()).trim()}
function resumeSummary(s){return `Motivated individual with experience or interest in ${s}. Brings a willingness to learn, develop practical skills and contribute responsibly to a team. Focused on clear communication, reliability and continued improvement.`}
render();
