(() => {
  const script = document.currentScript;
  if (!script || !script.parentElement) return;
  const asset = new URL(".",script.src);
  const host = document.createElement("div");
  script.parentElement.append(host);
  const root = host.attachShadow({mode:"open"});
  const style = document.createElement("style");
  style.textContent = `
    :host{font:15px Outfit,system-ui,sans-serif;color:#fafbf4}
    button{font:inherit;cursor:pointer}
    .launcher{position:fixed;z-index:9991;right:max(18px,env(safe-area-inset-right));bottom:max(18px,env(safe-area-inset-bottom));display:flex;align-items:center;gap:10px;border:1px solid #626353;background:#1b1d19;color:white;padding:6px 17px 6px 9px;border-radius:36px;box-shadow:0 5px 26px #0005;text-align:left}
    .launcher:hover{background:#30342b}.launcher:focus-visible{outline:3px solid #ffce51;outline-offset:4px}
    .launcher img{width:42px;height:44px;object-fit:contain}.launcher span{font-size:15px;font-weight:650}
    dialog{position:fixed;inset:auto max(18px,env(safe-area-inset-right)) max(18px,env(safe-area-inset-bottom)) auto;width:min(412px,calc(100vw - 24px));height:min(635px,calc(100dvh - 32px));padding:0;margin:0;border:1px solid #818474;border-radius:20px;overflow:hidden;box-shadow:0 18px 65px #0005;background:#fffef9}
    .dismiss{position:absolute;z-index:1;top:18px;right:16px;width:44px;height:44px;display:grid;place-items:center;padding:0;border:1px solid #626353;border-radius:50%;background:#1a1c18;color:white;font-size:24px;line-height:1;touch-action:manipulation}
    .dismiss:focus-visible{outline:3px solid #ffce51;outline-offset:2px}
    dialog::backdrop{background:#0c120b36}iframe{display:block;width:100%;height:100%;border:0}
    @media(max-width:520px){dialog{inset:auto 0 0;width:100%;max-width:100%;height:min(720px,94dvh);max-height:94dvh;border-radius:18px 18px 0 0}.launcher{right:12px;bottom:max(12px,env(safe-area-inset-bottom))}}
  `;
  const button=document.createElement("button");
  button.className="launcher";button.type="button";button.setAttribute("aria-label","Chat with Little Bird");button.setAttribute("aria-haspopup","dialog");
  const owl=document.createElement("img");owl.alt="";owl.src=new URL("hoots.png",asset).href;
  const caption=document.createElement("span");caption.textContent="Ask Little Bird";
  button.append(owl,caption);
  const dialog=document.createElement("dialog");dialog.setAttribute("aria-label","Chat with Little Bird");
  const dismiss=document.createElement("button");
  dismiss.className="dismiss";
  dismiss.type="button";
  dismiss.setAttribute("aria-label","Close Little Bird");
  dismiss.textContent="×";
  dismiss.addEventListener("click",()=>dialog.close());
  dialog.append(dismiss);
  const frame=document.createElement("iframe");frame.title="Little Bird enquiry";dialog.append(frame);
  const page=new URL("index.html",asset);page.searchParams.set("embed","1");
  page.searchParams.set("parentClose","1");
  if(script.hasAttribute("data-preview")) page.searchParams.set("preview","1");
  let trigger = button;
  const open = (from) => {
    if (dialog.open) return;
    trigger = from;
    frame.src = page.href;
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
