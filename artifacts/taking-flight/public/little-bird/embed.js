(() => {
  const script = document.currentScript;
  if (!script || !script.parentElement) return;
  if (document.querySelector("[data-tf-bird-launcher]")) return;
  const asset = new URL(".",script.src);
  const host = document.createElement("div");
  host.setAttribute("data-tf-bird-launcher", "");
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
    dialog.full-page{inset:0;width:100vw;max-width:100vw;height:100dvh;max-height:100dvh;border:0;border-radius:0}dialog::backdrop{background:#0c120b36}iframe{display:block;width:100%;height:100%;border:0}
    @media(max-width:520px){dialog{inset:auto 0 0;width:100%;max-width:100%;height:min(720px,94dvh);max-height:94dvh;border-radius:18px 18px 0 0}.launcher{right:12px;bottom:max(12px,env(safe-area-inset-bottom))}}
  `;
  const button=document.createElement("button");
  button.className="launcher";button.type="button";button.setAttribute("aria-label","Chat with Little Bird");button.setAttribute("aria-haspopup","dialog");
  const owl=document.createElement("img");owl.alt="";owl.src=new URL("hoots.png",asset).href;
  const caption=document.createElement("span");caption.textContent="Ask Little Bird";
  button.append(owl,caption);
  const dialog=document.createElement("dialog");dialog.setAttribute("aria-label","Chat with Little Bird");
  const frame=document.createElement("iframe");frame.title="Little Bird enquiry";dialog.append(frame);
  const page=new URL("index.html",asset);page.searchParams.set("embed","1");
  if(script.hasAttribute("data-preview")) page.searchParams.set("preview","1");
  let trigger = button;
  let pendingView = "chat";
  const isQuestionnaire = () => new URL(location.href).searchParams.get("tf-intake") === "qa";
  const sendView = () => frame.contentWindow?.postMessage({type:"tf-little-bird-view", view:pendingView}, asset.origin);
  frame.addEventListener("load", sendView);
  const open = (from, view = "chat") => {
    trigger = from;
    pendingView = view;
    dialog.classList.toggle("full-page", view === "qa");
    if (!frame.hasAttribute("src")) {
      page.searchParams.set("view", view);
      frame.src = page.href;
    } else {
      sendView();
    }
    if (!dialog.open) dialog.showModal();
  };
  button.onclick = () => open(button);
  const openFromPage = event => {
    if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const control = event.target instanceof Element && event.target.closest("[data-tf-chat], [data-tf-qa]");
    if (!control) return;
    event.preventDefault();
    if (control.hasAttribute("data-tf-qa")) {
      if (!isQuestionnaire()) {
        const locationUrl = new URL(location.href);
        locationUrl.searchParams.set("tf-intake", "qa");
        history.pushState({...history.state, tfQuestionnaire:true}, "", locationUrl);
      }
      open(control, "qa");
    } else open(control);
  };
  const syncUrl = () => {
    if (isQuestionnaire()) open(button, "qa");
    else if (dialog.classList.contains("full-page") && dialog.open) dialog.close();
  };
  document.addEventListener("click", openFromPage);
  window.addEventListener("popstate", syncUrl);
  dialog.addEventListener("close", () => {
    if (dialog.classList.contains("full-page") && isQuestionnaire()) {
      if (history.state?.tfQuestionnaire) history.back();
      else {
        const locationUrl = new URL(location.href);
        locationUrl.searchParams.delete("tf-intake");
        history.replaceState(history.state, "", locationUrl);
      }
    }
    (trigger.isConnected ? trigger : button).focus();
  });
  dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close();});
  const onMessage=e=>{if(e.source===frame.contentWindow && e.origin===asset.origin && e.data?.type==="tf-little-bird-close" && dialog.open)dialog.close();};
  window.addEventListener("message",onMessage);
  host.addEventListener("tf-dispose",()=>{window.removeEventListener("message",onMessage);window.removeEventListener("popstate",syncUrl);document.removeEventListener("click",openFromPage);dialog.close();host.remove();},{once:true});
  root.append(style,button,dialog);
  syncUrl();
})();
