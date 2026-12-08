(() => {
  const script = document.currentScript;
  if (!script || !script.parentElement) return;
  const asset = new URL(".",script.src);
  // Netlify places its collaboration drawer over the bottom edge of Deploy Previews.
  const reviewPreview = /^deploy-preview-\d+--[^.]+\.netlify\.app$/i.test(location.hostname);
  const host = document.createElement("div");
  script.parentElement.append(host);
  const root = host.attachShadow({mode:"open"});
  const style = document.createElement("style");
  style.textContent = `
    :host{font:15px Outfit,system-ui,sans-serif;color:#fafbf4;--tf-review-clearance:${reviewPreview ? "72px" : "0px"}}
    button{font:inherit;cursor:pointer}
    .launcher{position:fixed;z-index:9991;right:max(18px,env(safe-area-inset-right));bottom:max(18px,var(--tf-review-clearance),env(safe-area-inset-bottom));display:flex;align-items:center;gap:10px;border:1px solid #626353;background:#1b1d19;color:white;padding:6px 17px 6px 9px;border-radius:36px;box-shadow:0 5px 26px #0005;text-align:left}
    .launcher:hover{background:#30342b}.launcher:focus-visible{outline:3px solid #ffce51;outline-offset:4px}
    .launcher img{width:42px;height:44px;object-fit:contain}.launcher span{font-size:15px;font-weight:650}
    dialog{position:fixed;inset:auto max(18px,env(safe-area-inset-right)) max(18px,var(--tf-review-clearance),env(safe-area-inset-bottom)) auto;width:min(412px,calc(100vw - 24px));height:min(635px,calc(100dvh - max(32px,calc(var(--tf-review-clearance) + 16px))));padding:0;margin:0;border:1px solid #818474;border-radius:20px;overflow:hidden;box-shadow:0 18px 65px #0005;background:#fffef9}
    dialog[open]{display:flex;flex-direction:column}
    dialog.expanded{inset:0;margin:auto;width:min(860px,94vw);height:92dvh}
    dialog::backdrop{background:#0c120b36}
    iframe{display:block;width:100%;flex:1;min-height:0;border:0}
    .toolbar{display:flex;align-items:center;flex:none;background:#1a1c18;color:white;padding:7px 8px;gap:2px}
    .toolbar img{width:32px;height:36px;object-fit:contain}
    .toolbar strong{margin-right:auto;white-space:nowrap;font-size:15px}
    .toolbar button{font-size:13px;border:0;color:inherit;background:transparent;min-height:44px;padding:0 7px;border-radius:8px;touch-action:manipulation}
    .toolbar button:hover{background:#353931}
    .toolbar button:focus-visible{outline:2px solid #ffce51}
    .toolbar .window-icon{flex:0 0 44px;width:44px;padding:0;line-height:0}
    .window-icon:hover{color:#ffdc78}
    .window-icon svg{pointer-events:none}
    .toolbar .reset{color:#ffdc78}
    .launcher.mini{border-radius:13px 13px 0 0;bottom:var(--tf-review-clearance);padding:6px 14px;min-height:46px}
    .mini img{width:29px;height:32px}
    .mini::after{content:"⌃";margin-left:18px}
    @media(max-width:600px),(max-height:500px) and (pointer:coarse){
      dialog,dialog.expanded{inset:0;margin:0;width:100vw;max-width:100vw;height:100dvh;max-height:100dvh;border:0;border-radius:0;box-sizing:border-box;padding-bottom:env(safe-area-inset-bottom)}
      .toolbar{padding-top:max(6px,env(safe-area-inset-top))}
      .size{display:none}
      .launcher{right:12px;bottom:max(12px,var(--tf-review-clearance),env(safe-area-inset-bottom))}
      .launcher.mini{padding-bottom:max(6px,env(safe-area-inset-bottom))}
    }
    @media(max-width:355px){.toolbar img{display:none}.toolbar button{padding:0 5px}}
  `;
  const button=document.createElement("button");
  button.className="launcher";button.type="button";button.setAttribute("aria-label","Chat with Little Bird");button.setAttribute("aria-haspopup","dialog");
  const owl=document.createElement("img");owl.alt="";owl.src=new URL("hoots.png",asset).href;
  const caption=document.createElement("span");caption.textContent="Ask Little Bird";
  button.append(owl,caption);
  const dialog=document.createElement("dialog");dialog.setAttribute("aria-label","Chat with Little Bird");
  const toolbar=document.createElement("div");
  toolbar.className="toolbar";
  const title=document.createElement("strong");
  title.textContent="Little Bird";
  toolbar.append(owl.cloneNode(),title);
  dialog.append(toolbar);
  function control(label, action) {
    const item=document.createElement("button");
    item.type="button";
    item.textContent=label;
    item.addEventListener("click",action);
    toolbar.append(item);
    return item;
  }
  const reset=control("Start over",()=>{
    frame.contentDocument?.getElementById("clearDraft")?.click();
  });
  reset.className="reset";
  reset.disabled=true;
  function minimiseBar(active) {
    button.classList.toggle("mini",active);
    caption.textContent=active ? "Little Bird" : "Ask Little Bird";
    button.setAttribute("aria-label",active ? "Restore Little Bird" : "Chat with Little Bird");
  }
  const icons = {
    Minimise: "M5 12h14",
    Expand: "M14 4h6v6 M20 4L4 20 M4 14v6h6",
    Restore: "M20 4l-6 6 M14 4v6h6 M4 20l6-6 M4 14h6v6",
    Close: "M6 6l12 12 M18 6L6 18"
  };
  function setIcon(item, label) {
    item.classList.add("window-icon");
    item.title = label;
    item.setAttribute("aria-label", label);
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("width", "16");
    svg.setAttribute("height", "16");
    svg.setAttribute("aria-hidden", "true");
    const path = document.createElementNS(ns, "path");
    path.setAttribute("d", icons[label]);
    path.setAttribute("fill", "none");
    path.setAttribute("stroke", "currentColor");
    path.setAttribute("stroke-width", "1.9");
    path.setAttribute("stroke-linecap", "round");
    path.setAttribute("stroke-linejoin", "round");
    svg.append(path);
    item.replaceChildren(svg);
  }
  const minimise=control("Minimise",()=>{
    minimiseBar(true);
    trigger=button;
    dialog.close();
  });
  const size=control("Expand",()=>{
    const expanded=dialog.classList.toggle("expanded");
    setIcon(size, expanded ? "Restore" : "Expand");
  });
  size.className="size";
  const dismiss=control("Close",()=>dialog.close());
  setIcon(minimise, "Minimise");
  setIcon(size, "Expand");
  setIcon(dismiss, "Close");
  dismiss.autofocus=true;
  const frame=document.createElement("iframe");frame.title="Little Bird enquiry";dialog.append(frame);
  const page=new URL("index.html",asset);page.searchParams.set("embed","1");
  page.searchParams.set("windowControls","1");
  frame.addEventListener("load",()=>{
    reset.disabled=!frame.contentDocument?.getElementById("clearDraft");
  });
  if(script.hasAttribute("data-preview")) page.searchParams.set("preview","1");
  let trigger = button;
  const open = (from) => {
    if (dialog.open) return;
    trigger = from;
    minimiseBar(false);
    // Keep the same document, including unsent text and the active tab.
    if (!frame.hasAttribute("src")) frame.src = page.href;
    dialog.showModal();
  };
  button.onclick = () => open(button);
  const openFromPage=e=>{if(e.target instanceof Element && e.target.closest("[data-tf-chat]")) {e.preventDefault();open(e.target.closest("[data-tf-chat]"));}};
  document.addEventListener("click",openFromPage);
  dialog.addEventListener("close",()=>(trigger.isConnected ? trigger : button).focus());
  dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close();});
  const onMessage=e=>{if(e.source===frame.contentWindow && e.origin===asset.origin && e.data?.type==="tf-little-bird-close" && dialog.open)dialog.close();};
  window.addEventListener("message",onMessage);
  host.addEventListener("tf-dispose",()=>{window.removeEventListener("message",onMessage);document.removeEventListener("click",openFromPage);dialog.close();host.remove();},{once:true});
  root.append(style,button,dialog);
})();
