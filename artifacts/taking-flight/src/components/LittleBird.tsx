import { useEffect, useRef } from "react";

export function LittleBird() {
  const mount = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mount.current;
    if (!container) return;
    const script = document.createElement("script");
    script.src = `${import.meta.env.BASE_URL}little-bird/embed.js`;
    // Branch builds remain a rehearsal unless the site owner enables real enquiries.
    if (import.meta.env.VITE_TF_LITTLE_BIRD_LIVE !== "true") {
      script.setAttribute("data-preview", "");
    }
    container.append(script);
    return () => {
      for (const host of container.children) {
        if (host.shadowRoot) host.dispatchEvent(new Event("tf-dispose"));
      }
      container.replaceChildren();
    };
  }, []);

  return <div ref={mount} data-tf-little-bird="" />;
}
