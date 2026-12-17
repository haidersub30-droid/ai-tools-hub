const dialog = document.querySelector("#tool-dialog");
const cards = [...document.querySelectorAll(".tool-card")];
const search = document.querySelector("#search");
const topic = document.querySelector("#topic");
const extra = document.querySelector("#extra");
const result = document.querySelector("#result");
const notice = document.querySelector("#notice");
let activeTool = "";

const tools = {
  meta: {title:"Meta Description Helper", category:"SEO", description:"Create a draft description. Review its accuracy and length before using it.", extra:"Optional page details"},
  title: {title:"SEO Title Ideas", category:"SEO", description:"Create title patterns for your topic and target keyword.", extra:"Audience or angle (optional)"},
  blog: {title:"Blog Topic Ideas", category:"Writing", description:"Generate article ideas you can research and develop.", extra:"Audience or website niche (optional)"},
  caption: {title:"Caption Starter", category:"Social", description:"Create a simple social media caption draft.", extra:"Tone or call to action (optional)"},
  hashtags: {title:"Hashtag Ideas", category:"Social", description:"Suggest relevant hashtag variations. Check relevance before posting.", extra:"Platform (optional)"},
  summary: {title:"Text Summary", category:"Productivity", description:"This creates a short extractive summary from the text you paste. It is not an AI interpretation.", extra:"Paste text to summarize"},
  clean: {title:"Paragraph Cleaner", category:"Writing", description:"Clean extra spaces and line breaks in your text.", extra:"Paste your paragraph"},
  keywords: {title:"Keyword Variation Ideas", category:"SEO", description:"Create seed keyword variations for further research. These are not search-volume or difficulty data.", extra:"Location or audience (optional)"}
};

document.querySelector("#year").textContent = new Date().getFullYear();

document.querySelectorAll("[data-tool]").forEach(button => {
  button.addEventListener("click", () => {
    activeTool = button.dataset.tool;
    const config = tools[activeTool];
    document.querySelector("#dialog-label").textContent = config.category;
    document.querySelector("#dialog-title").textContent = config.title;
    document.querySelector("#dialog-description").textContent = config.description;
    document.querySelector("#extra-label").textContent = config.extra;
    topic.value = "";
    extra.value = "";
    result.value = "";
    notice.textContent = "";
    dialog.showModal();
  });
});

search.addEventListener("input", () => {
  const q = search.value.trim().toLowerCase();
  cards.forEach(card => card.hidden = !card.dataset.search.includes(q) && !card.innerText.toLowerCase().includes(q));
});

function sentenceCase(value) {
  return value.trim().replace(/\s+/g, " ").replace(/^./, c => c.toUpperCase());
}

document.querySelector("#generate").addEventListener("click", () => {
  const t = sentenceCase(topic.value);
  const x = extra.value.trim().replace(/\s+/g, " ");
  let output = "";
  if (activeTool === "summary") {
    const words = x.split(/(?<=[.!?])\s+/).filter(Boolean);
    output = words.length ? words.slice(0, Math.max(1, Math.ceil(words.length / 3))).join(" ") : "Please paste some text in the details box.";
  } else if (activeTool === "clean") {
    output = x ? x.replace(/[ \t]+/g, " ").replace(/\n{3,}/g, "\n\n").trim() : "Please paste a paragraph in the details box.";
  } else if (!t) {
    output = "Please enter a topic or main keyword first.";
  } else if (activeTool === "meta") {
    output = `${t}: Discover helpful information, practical tips and key things to know about ${t.toLowerCase()}. ${x ? x : "Explore this guide to get started."}`;
  } else if (activeTool === "title") {
    output = [`${t}: A Practical Guide for Beginners`, `Everything to Know About ${t}`, `${t}: Tips, Ideas and Key Considerations`, `How to Get Started with ${t}`].join("\n");
  } else if (activeTool === "blog") {
    output = [`A beginner's guide to ${t}`, `Common questions about ${t}`, `Mistakes to avoid when learning ${t}`, `A practical checklist for ${t}`, `How to compare options for ${t}`, `What has changed in ${t}?`].join("\n");
  } else if (activeTool === "caption") {
    output = `Exploring ${t}! ${x || "Here are a few things worth knowing."} What do you think? Share your thoughts below.`;
  } else if (activeTool === "hashtags") {
    const slug = t.toLowerCase().replace(/[^a-z0-9 ]/g, "").trim().replace(/\s+/g, "");
    output = [`#${slug}`, `#${slug}Tips`, `#Learn${sentenceCase(slug).replace(/\s/g,"")}`, "#HelpfulTips", "#ExploreMore", "#DailyLearning"].join(" ");
  } else if (activeTool === "keywords") {
    output = [`${t}`, `best ${t.toLowerCase()}`, `${t.toLowerCase()} for beginners`, `${t.toLowerCase()} tips`, `${t.toLowerCase()} guide`, `how to choose ${t.toLowerCase()}`, `${t.toLowerCase()} benefits`, `${t.toLowerCase()} ideas`, `${t.toLowerCase()} vs alternatives`, `${t.toLowerCase()} ${x}`].join("\n");
  }
  result.value = output;
  notice.textContent = "Draft created. These starter tools use templates and simple text processing, not a live AI model.";
});

document.querySelector("#clear").addEventListener("click", () => {
  topic.value = ""; extra.value = ""; result.value = ""; notice.textContent = "";
});
document.querySelector("#copy").addEventListener("click", async () => {
  if (!result.value) { notice.textContent = "There is no result to copy yet."; return; }
  try { await navigator.clipboard.writeText(result.value); notice.textContent = "Copied to clipboard."; }
  catch { result.select(); document.execCommand("copy"); notice.textContent = "Copy attempted. If needed, select and copy the text manually."; }
});
