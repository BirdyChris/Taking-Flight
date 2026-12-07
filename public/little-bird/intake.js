import { sendEnquiry } from "./enquiry.mjs";
import guide from "./guide.mjs";
(() => {
  "use strict";
  const fields = guide.fields;
  const $ = id => document.getElementById(id);
  const params = new URLSearchParams(location.search);
  const embedded = window.parent !== window && params.get("embed") === "1";
  const preview = !guide.deliveryEnabled || params.has("preview") || location.protocol === "file:" || window.TF_PRIVATE_PREVIEW === true;
  if (preview) $("deliveryNote").textContent = "Private preview. You can test these choices or download your copy here.";
  const storageKey = "taking-flight.little-bird.v1";
  let replying = false;
  let deliveryPending = false;
  let revision = 0;
  let lastSubmission = "";
  const ai = $("aiMode");
  ai.checked = false;
  ai.disabled = preview;
  let inCall=false, activeAI=null, callBusy=false;
  const callForm=$("callback");
  $("testNotice").hidden=preview || !location.hostname.startsWith("deploy-preview-");
  if(preview) $("requestCall").textContent="Test call request";
  $("openCall").onclick=()=>display("call");
  callForm.oninput=()=>{$("callStatus").textContent="";};
  callForm.onsubmit=async event=>{
    event.preventDefault();
    if(!inCall || callBusy || !callForm.reportValidity()) return;
    const name=$("callName").value.trim(), email=$("callEmail").value.trim();
    if(!name || !email){$("callStatus").textContent="Please add your name and email.";return;}
    // Deliberately construct a new allowlist. Never consult state.answers, messages or copy options.
    const request={name,email,request:"Call requested",message:$("callNote").value.trim()};
    const status=$("callStatus");
    callBusy=true; $("requestCall").disabled=true;
    try {
      if(!preview) await sendEnquiry(request);
      if(!inCall) return;
      callForm.reset();
      status.textContent=preview ? "Preview only. No request sent. After submission you would see “Callback requested. No call has been booked. Chris can email you to arrange a time.”" :
        "Callback requested. No call has been booked. Chris can email you to arrange a time.";
    } catch {status.textContent="We couldn’t confirm submission. No call has been booked.";}
    finally{
      callBusy=false;
      $("requestCall").disabled=false;
      if(inCall) status.scrollIntoView({block:"nearest"});
    }
  };
  window.addEventListener("pagehide",()=>{callForm.reset();activeAI?.abort();});
  const fresh = () => ({answers:{}, messages:[], saved:false});
  function restore() {
    try {
      const raw = sessionStorage.getItem(storageKey) || localStorage.getItem(storageKey);
      const saved = JSON.parse(raw);
      if (!saved || typeof saved.answers !== "object" || !Array.isArray(saved.messages)) return fresh();
      const out = fresh();
      for (const {key} of fields) if (typeof saved.answers[key] === "string") out.answers[key] = saved.answers[key].slice(0,6000);
      out.messages = saved.messages.filter(m => m && ["bot","visitor"].includes(m.role) && typeof m.text === "string").slice(-100);
      out.saved = saved.saved === true;
      return out;
    } catch { return fresh(); }
  }
  let state = restore();
  function persist() {
    try {
      const raw = JSON.stringify(state);
      sessionStorage.setItem(storageKey,raw);
      if (state.saved) localStorage.setItem(storageKey,raw);
      else localStorage.removeItem(storageKey);
    } catch { $("saveNote").textContent = "This browser could not save the draft. Download a copy before leaving."; }
  }
  function node(tag, text, className) {
    const el = document.createElement(tag);
    if (text !== undefined) el.textContent = text;
    if (className) el.className = className;
    return el;
  }
  function renderMessage(m) {
    const line = node("p",undefined,"line "+m.role);
    line.append(node("span",m.role==="bot"?"Little Bird: ":"You: ","sr"),document.createTextNode(m.text));
    $("thread").append(line);
    $("thread").scrollTop = $("thread").scrollHeight;
  }
  function say(role,text) {
    const m = {role,text};
    state.messages.push(m);
    state.messages = state.messages.slice(-100);
    renderMessage(m);
    persist();
  }
  const nextField = () => fields.find(f=>!state.answers[f.key]?.trim());
  function question() {
    const missing=nextField();
    if(!missing) return "Your brief is ready to review. You can edit it, keep a copy or ask Chris for a quote.";
    if(missing.key==="evidence") {
      const ask=state.answers.decision || "";
      if(/licens|patent|invention/i.test(ask)) return "Has a potential licensee or buyer tested the idea? A non-confidential summary is enough.";
      if(/market|buyer|launch|customer/i.test(ask)) return "Which buyers have you spoken with, and what did they actually agree to try or buy?";
      if(/brand|story|creative/i.test(ask)) return "Who needs to understand the story, and what have you tried with that audience?";
    }
    return missing.prompt;
  }
  function setAnswer(key,text) {
    state.answers[key] = text.trim().slice(0,6000);
    $("field-"+key).value = state.answers[key];
    lastSubmission = "";
    $("deliveryStatus").textContent = "";
  }
  function display(view) {
    if(inCall && view!=="call"){callForm.reset();$("callStatus").textContent="";}
    inCall=view==="call";
    $("notice").hidden=inCall;
    $("callOption").hidden=inCall || view==="review";
    if(inCall){
      ai.checked=false; activeAI?.abort(); revision++; replying=false;
      $("composer").querySelector("button").disabled=false; chips();
    }
    for (const v of ["chat","qa","review","call"]) $(v).hidden = v!==view;
    for (const button of document.querySelectorAll("nav button")) {
      if(button.dataset.view===view) button.setAttribute("aria-current","page");
      else button.removeAttribute("aria-current");
    }
    if(inCall){$("call").scrollTop=0;$("callHeading").focus({preventScroll:true});}
    if (view==="review") renderSummary();
    if (view==="chat") $("thread").scrollTop = $("thread").scrollHeight;
    if(!embedded && location.protocol!=="file:") {
      try { const url = new URL(location.href); url.searchParams.set("view",view); history.replaceState(null,"",url); } catch {}
    }
  }
  function renderSummary() {
    $("draftNotice").hidden = Boolean(lastSubmission || deliveryPending || $("deliveryStatus").textContent);
    $("summary").replaceChildren();
    for (const f of fields) {
      const el = node("div",undefined,"entry");
      el.append(node("strong",f.label), node("p",state.answers[f.key] || "Left open"));
      $("summary").append(el);
    }
  }
  function quick(label,fn) {
    const el = node("button",label);
    el.type = "button"; el.onclick = fn; $("quick").append(el);
  }
  function chips() {
    $("quick").replaceChildren();
    if(replying) return;
    if(!state.messages.some(m=>m.role==="visitor")) {
      quick("What does TF do?",()=>talk("What does TF do?",true));
      quick("How do quotes work?",()=>talk("How do quotes work?",true));
      quick("Fill in the Q&A",()=>display("qa"));
    } else if (nextField()) {
      if (nextField().key!=="venture") quick("Skip this question",()=>talk("Leave this open"));
      quick("Review my draft",()=>display("review"));
    } else quick("Review my draft",()=>display("review"));
  }
  function localQuestion(text,force) {
    const lower = text.toLowerCase();
    const isQuestion = force || /^(who|what|when|where|why|how|can|could|do|does|is|are|will|would|tell me|explain)\b/i.test(text) || /\?\s*$/.test(text);
    if(!isQuestion) return null;
    const topic = guide.topics.find(t=>lower===t.label.toLowerCase()) ||
      guide.topics.find(t=>t.id!=="services" && t.patterns.some(p=>lower.includes(p))) ||
      guide.topics.find(t=>t.patterns.some(p=>lower.includes(p)));
    return topic?.answer || "";
  }
  function parseBrief(text) {
    const result = {};
    const lines = text.split(/\n|;\s*/);
    for(const line of lines) {
      const match = line.match(/^\s*([^:]{2,32}):\s*(.+)$/);
      if (!match) continue;
      const field = fields.find(f=>[f.key,f.label.toLowerCase(),...f.aliases].includes(match[1].trim().toLowerCase()));
      if(field) result[field.key]=[result[field.key],match[2].trim()].filter(Boolean).join(" · ");
    }
    if (Object.keys(result).length) return result;
    // Keep the founder's exact words when a short natural-language brief contains two answers.
    const split = text.match(/^(.{8,}?[.!;]\s+)((?:(?:we|i)\s+(?:need|want|would like|are looking for)|our (?:goal|ask) is)\b[\s\S]+)$/i);
    if (!state.answers.venture && split) return {venture:split[1].trim(),decision:split[2].trim()};
    return {};
  }
  async function consult(text) {
    if (inCall || !ai.checked || preview) return null;
    const controller=activeAI=new AbortController();
    const timeout=setTimeout(()=>controller.abort(),16000);
    $("quick").textContent = "Little Bird is reviewing your brief…";
    try {
      const result=await fetch("/.netlify/functions/little-bird",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message:text, brief:state.answers}),signal:controller.signal});
      if(!result.ok || !result.headers.get("content-type")?.includes("application/json")) {
        return null;
      }
      const data=await result.json();
      return typeof data.answer==="string" ? data.answer.slice(0,1200) : null;
    } catch {return null;} finally {clearTimeout(timeout);if(activeAI===controller) activeAI=null;}
  }
  async function talk(value,force=false) {
    const text=value.trim().slice(0,6000);
    if(inCall || !text || replying) return;
    const ticket=revision;
    replying=true; $("message").value=""; $("composer").querySelector("button").disabled=true; chips();
    say("visitor",text);
    if (/^(hi|hello|hey|good morning|good afternoon|thanks|thank you)[!. ]*$/i.test(text)) {
      say("bot", "Hello. "+question()); replying=false; $("composer").querySelector("button").disabled=false; chips(); return;
    }
    if (text.startsWith("{")) {
      let imported = false;
      try {
        const packet = JSON.parse(text);
        const answers = packet?.answers ?? packet;
        for (const {key} of fields) {
          if (typeof answers?.[key] === "string" && answers[key].trim()) {
            setAnswer(key, answers[key]);
            imported = true;
          }
        }
      } catch { /* Keep the current draft when a packet is incomplete. */ }
      say("bot", imported ? "I’ve added those answers. " + question() :
        "I couldn’t find completed answers in that JSON. Paste the filled answers object from the questions file, or use the Q&A.");
      replying = false;
      $("composer").querySelector("button").disabled = false;
      chips();
      return;
    }
    const useAI = ai.checked && !preview && !force && text !== "Leave this open";
    const known = localQuestion(text,force);
    if(known!==null) {
      const feedback = useAI ? await consult(text) : null;
      const answer=feedback || known || "That needs Chris’s judgement. I’ve added your question to the brief for you to review.";
      if(ticket!==revision) return;
      if(!feedback && !known && answer.startsWith("That needs") && !state.answers.decision?.includes(text)) setAnswer("decision",[state.answers.decision,text].filter(Boolean).join("\n"));
      say("bot", feedback ? "AI feedback · " + feedback : (useAI ? "AI unavailable. " : "") + answer+"\n\n"+question());
    } else {
      const updates=parseBrief(text);
      if(Object.keys(updates).length) for(const [key,value] of Object.entries(updates)) setAnswer(key,value);
      else {
        const missing=nextField();
        if(missing) setAnswer(missing.key,text==="Leave this open"?"Left open":text);
        else {say("bot","You can update a specific answer in Q&A. Your extra note is in the chat transcript.");}
      }
      persist();
      const feedback = useAI ? await consult(text) : null;
      if(ticket!==revision) return;
      say("bot",feedback ? "AI feedback · " + feedback : (useAI ? "AI unavailable. " : "") + question());
    }
    replying=false; $("composer").querySelector("button").disabled=false; chips(); persist();
  }
  const briefText = () => fields.map(f=>f.label+"\n"+(state.answers[f.key] || "Left open")).join("\n\n");
  const chatText = () => state.messages.map(m=>(m.role==="bot"?"Little Bird":"Visitor")+": "+m.text).join("\n\n");
  function download(name,text) {
    const url=URL.createObjectURL(new Blob([text+"\n"],{type:"text/plain;charset=utf-8"}));
    const a=document.createElement("a");a.href=url;a.download=name;document.body.append(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  function choices() {
    if (deliveryPending) $("draftNotice").hidden = true;
    $("includeWrap").hidden=!$("copy").checked;
    if(!$("copy").checked) $("includeChat").checked=false;
    const selected=$("copy").checked || $("quote").checked;
    $("recipient").hidden=$("deliver").hidden=!selected;
    $("name").required=$("email").required=selected;
    $("deliver").textContent=preview?"Test request":"Send request";
    $("deliver").disabled=deliveryPending;
  }
  async function submit(e) {
    e.preventDefault();
    if(inCall || deliveryPending || (!$("quote").checked && !$("copy").checked)) return;
    if(!state.answers.venture?.trim() || state.answers.venture==="Left open") {
      $("deliveryStatus").textContent="Add a short description of your venture in Edit answers first.";return;
    }
    const opts=[$("quote").checked?"Quote requested":null,$("copy").checked?"Email copy requested":null].filter(Boolean).join(" · ");
    const brief=briefText();
    const transcript=$("copy").checked && $("includeChat").checked?"\n\nRequested transcript\n"+chatText():"";
    const payload={name:$("name").value.trim(),email:$("email").value.trim(),_subject:"Taking Flight | "+opts,message:opts+"\n\n"+brief+transcript};
    const key=JSON.stringify(payload);
    if(key===lastSubmission){$("deliveryStatus").textContent="This request has already been recorded for this draft.";return;}
    if(preview){lastSubmission=key;$("deliveryStatus").textContent="Preview complete. Your choices were recorded in this session. No email or enquiry was sent.";return;}
    deliveryPending=true;choices();$("deliveryStatus").textContent="Sending your request…";
    try {
      await sendEnquiry({name:payload.name, email:payload.email, request:opts, message:payload.message});
      lastSubmission=key;$("deliveryStatus").textContent="Taking Flight received your request. "+($("quote").checked?"Chris will review the brief. ":"")+($("copy").checked?"Your email-copy request is included.":"");
    } catch {$("deliveryStatus").textContent="Delivery could not be confirmed. Your brief is still here to download. You can also use Taking Flight’s contact page.";}
    finally {deliveryPending=false;choices();}
  }
  for(const f of fields) {
    const label=node("label",f.label,"field");label.htmlFor="field-"+f.key;label.append(node("small",f.hint));
    const el=document.createElement("textarea");el.id=label.htmlFor;el.name=f.key;el.rows=2;el.maxLength=6000;el.value=state.answers[f.key]||"";
    el.addEventListener("input",()=>{state.answers[f.key]=el.value;lastSubmission="";$("deliveryStatus").textContent="";persist();chips();});
    label.append(el);$("qaFields").append(label);
  }
  const saveLabel=node("label",undefined,"choice");const keep=document.createElement("input");keep.type="checkbox";keep.checked=state.saved;
  keep.onchange=()=>{state.saved=keep.checked;persist();};
  saveLabel.append(keep,document.createTextNode("Save this draft on this device"));$("questions").insertBefore(saveLabel,$("questions").querySelector("button"));
  $("saveNote").textContent="You can leave this tab open and come back. Use Save this draft to keep it after closing the browser.";
  document.querySelectorAll("nav button").forEach(b=>b.onclick=()=>display(b.dataset.view));
  $("questions").onsubmit=e=>{e.preventDefault();display("review");};
  $("composer").onsubmit=e=>{e.preventDefault();talk($("message").value);};
  $("message").onkeydown=e=>{if(e.key==="Enter"&&!e.shiftKey&&!e.isComposing){e.preventDefault();talk($("message").value);}};
  $("editBrief").onclick=()=>display("qa");
  $("downloadBrief").onclick=()=>download("taking-flight-brief.txt",briefText());
  $("downloadChat").onclick=()=>download("little-bird-transcript.txt",chatText());
  for(const id of ["quote","copy","includeChat"]) $(id).onchange=()=>{choices();$("deliveryStatus").textContent="";};
  $("delivery").onsubmit=submit;
  $("clearDraft").onclick=()=>{
    if(deliveryPending || !confirm("Clear these answers and this chat from this browser?")) return;
    ai.checked=false;revision++;replying=false;state=fresh();lastSubmission="";$("delivery").reset();$("deliveryStatus").textContent="";$("message").value="";$("composer").querySelector("button").disabled=false;
    keep.checked=false;for(const f of fields) $("field-"+f.key).value="";
    $("thread").replaceChildren();say("bot",guide.greeting);choices();chips();display("chat");persist();
  };
  if(embedded) {
    $("home").hidden = true;
    document.documentElement.classList.add("embedded");$("close").hidden=false;
    const close=()=>window.parent.postMessage({type:"tf-little-bird-close"},"*");
    $("close").onclick=close;document.addEventListener("keydown",e=>{if(e.key==="Escape") close();});
  }
  if(state.messages.length) state.messages.forEach(renderMessage);else say("bot",guide.greeting);
  choices();chips();const view=params.get("view");display(["qa","review","call"].includes(view)?view:"chat");
})();
