import React, { useEffect } from "react";

export default function ARViewer({ src }) {
  useEffect(() => {
    // if model-viewer not loaded, inject script (safety)
    if (!window.customElements?.get("model-viewer")) {
      const s = document.createElement("script");
      s.src = "https://unpkg.com/@google/model-viewer/dist/model-viewer.min.js";
      s.type = "module";
      document.head.appendChild(s);
    }
  }, []);

  if (!src) return null;
  return (
    <div className="w-full h-96 bg-black rounded-lg overflow-hidden">
      {/* model-viewer element */}
      <model-viewer
        src={src}
        alt="3D preview"
        auto-rotate
        camera-controls
        ar
        ar-modes="webxr scene-viewer quick-look"
        style={{ width: "100%", height: "100%" }}
      ></model-viewer>
    </div>
  );
}
