"use strict";
(() => {
  // bin/live-reload.js
  if (typeof EventSource !== "undefined") {
    try {
      const sse = new EventSource("/esbuild");
      sse.addEventListener("change", () => location.reload());
    } catch (e) {
      console.warn("[live-reload] EventSource failed:", e);
    }
  }

  // src/index.ts
  window.Webflow ||= [];
  window.Webflow.push(() => {
    console.log("/// mainJS ///");
    const color = document.querySelector(".color");
    const text = document.querySelector(".text");
    color.style.backgroundColor = "pink";
    text.innerHTML = "Hello World";
  });
})();
//# sourceMappingURL=index.js.map
