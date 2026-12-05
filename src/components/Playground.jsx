import { useEffect, useMemo, useState } from "react";
import { transform } from "sucrase";
import {
  Copy,
  Check,
  RotateCcw,
  Smartphone,
  Tablet,
  Monitor,
  Code2,
  Eye
} from "lucide-react";

const WEB_TABS = [
  { key: "html", label: "index.html" },
  { key: "css", label: "styles.css" },
  { key: "js", label: "app.js" }
];

const REACT_TABS = [
  { key: "jsx", label: "App.jsx" },
  { key: "css", label: "styles.css" },
  { key: "data", label: "data.js" }
];

const VIEWPORTS = [
  { key: "mobile", label: "Mobile", width: "375px", icon: Smartphone },
  { key: "tablet", label: "Tablet", width: "768px", icon: Tablet },
  { key: "desktop", label: "Desktop", width: "100%", icon: Monitor }
];

export default function Playground({ code, mode, onChangeCode, onReset, stepId }) {
  const tabs = mode === "react" ? REACT_TABS : WEB_TABS;
  const [activeFile, setActiveFile] = useState(tabs[0].key);
  const [viewport, setViewport] = useState("desktop");
  const [copied, setCopied] = useState(false);
  const [paneMode, setPaneMode] = useState("split");

  useEffect(() => {
    setActiveFile(mode === "react" ? "jsx" : "html");
  }, [mode, stepId]);

  const { srcDoc, compileError } = useMemo(() => {
    if (mode !== "react") {
      const safeCss = code.css || "";
      const safeJs = code.js || "";
      let doc = code.html || "";
      doc = doc.includes("</head>")
        ? doc.replace("</head>", `<style>${safeCss}</style></head>`)
        : `<style>${safeCss}</style>` + doc;
      doc = doc.includes("</body>")
        ? doc.replace("</body>", `<script>${safeJs}<\/script></body>`)
        : doc + `<script>${safeJs}<\/script>`;
      return { srcDoc: doc, compileError: "" };
    }

    try {
      const compiled = transform(code.jsx || "", {
        transforms: ["jsx"],
        jsxPragma: "React.createElement",
        jsxFragmentPragma: "React.Fragment"
      }).code;

      const safeCss = code.css || "";
      const safeData = code.data || "";

      const doc = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <style>${safeCss}</style>
  <script crossorigin src="https://unpkg.com/react@18/umd/react.production.min.js"><\/script>
  <script crossorigin src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js"><\/script>
</head>
<body>
  <div id="root"></div>
  <script>
    window.onerror = function(msg) {
      document.getElementById("root").innerHTML =
        '<div style="margin:16px;padding:14px;border-radius:10px;background:#fef2f2;color:#b91c1c;font-family:monospace;font-size:13px;">Runtime Error: ' + msg + '</div>';
    };
    try {
      ${safeData}
      ${compiled}
      const rootEl = document.getElementById("root");
      if (window.ReactDOM && typeof App === "function") {
        ReactDOM.createRoot(rootEl).render(React.createElement(App));
      } else {
        rootEl.innerHTML = '<div style="padding:16px;font-family:sans-serif;color:#475569;">Waiting for React runtime or App() component...</div>';
      }
    } catch (err) {
      document.getElementById("root").innerHTML =
        '<div style="margin:16px;padding:14px;border-radius:10px;background:#fef2f2;color:#b91c1c;font-family:monospace;font-size:13px;">' + err.message + '</div>';
    }
  <\/script>
</body>
</html>`;
      return { srcDoc: doc, compileError: "" };
    } catch (err) {
      return { srcDoc: "", compileError: err.message };
    }
  }, [code, mode]);

  const handleCopy = () => {
    navigator.clipboard.writeText(code[activeFile] || "");
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Tab") {
      e.preventDefault();
      const target = e.target;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      const value = target.value;
      const updated = value.substring(0, start) + "  " + value.substring(end);
      onChangeCode(activeFile, updated);
      requestAnimationFrame(() => {
        target.selectionStart = target.selectionEnd = start + 2;
      });
    }
  };

  const activeViewport = VIEWPORTS.find((v) => v.key === viewport) || VIEWPORTS[2];

  return (
    <section className="playground" aria-label="Interactive Code and Live Preview">
      <div className="playground-toolbar">
        <div className="file-tabs" role="tablist" aria-label="Project Files">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={activeFile === tab.key}
              className={`file-tab ${activeFile === tab.key ? "active" : ""}`}
              onClick={() => setActiveFile(tab.key)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="toolbar-actions">
          <div className="pane-switcher" role="group" aria-label="View mode">
            <button
              type="button"
              className={`pane-btn ${paneMode === "editor" ? "active" : ""}`}
              onClick={() => setPaneMode("editor")}
            >
              <Code2 size={14} />
              <span>Code</span>
            </button>
            <button
              type="button"
              className={`pane-btn desktop-only-inline ${paneMode === "split" ? "active" : ""}`}
              onClick={() => setPaneMode("split")}
            >
              Split
            </button>
            <button
              type="button"
              className={`pane-btn ${paneMode === "preview" ? "active" : ""}`}
              onClick={() => setPaneMode("preview")}
            >
              <Eye size={14} />
              <span>Preview</span>
            </button>
          </div>

          <button type="button" className="action-btn" onClick={handleCopy}>
            {copied ? <Check size={14} /> : <Copy size={14} />}
            <span>{copied ? "Copied" : "Copy"}</span>
          </button>

          <button type="button" className="action-btn" onClick={onReset}>
            <RotateCcw size={14} />
            <span>Reset</span>
          </button>
        </div>
      </div>

      <div className={`playground-body mode-${paneMode}`}>
        {paneMode !== "preview" && (
          <div className="editor-pane">
            <div className="pane-subbar">
              <span>
                Editing <strong>{tabs.find((t) => t.key === activeFile)?.label}</strong> (Module{" "}
                {stepId})
              </span>
              <span className="live-indicator">
                ● {mode === "react" ? "Live JSX" : "Live Sync"}
              </span>
            </div>
            <textarea
              className="code-editor"
              value={code[activeFile] || ""}
              onChange={(e) => onChangeCode(activeFile, e.target.value)}
              onKeyDown={handleKeyDown}
              spellCheck={false}
              aria-label={`Code editor for ${activeFile}`}
            />
          </div>
        )}

        {paneMode !== "editor" && (
          <div className="preview-pane">
            <div className="pane-subbar">
              <span>Real-Time Preview</span>
              <div className="viewport-switcher" role="group" aria-label="Responsive viewport size">
                {VIEWPORTS.map((vp) => {
                  const Icon = vp.icon;
                  return (
                    <button
                      key={vp.key}
                      type="button"
                      className={`vp-btn ${viewport === vp.key ? "active" : ""}`}
                      onClick={() => setViewport(vp.key)}
                      title={`${vp.label} (${vp.width})`}
                    >
                      <Icon size={14} />
                      <span className="vp-label">{vp.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="preview-stage">
              {compileError ? (
                <div className="compile-error-box">
                  <strong>JSX Syntax Error:</strong>
                  <pre>{compileError}</pre>
                </div>
              ) : (
                <div
                  className={`preview-frame-wrap ${viewport !== "desktop" ? "framed" : ""}`}
                  style={{ width: activeViewport.width }}
                >
                  <iframe
                    title={`Live preview for Module ${stepId}`}
                    className="preview-iframe"
                    srcDoc={srcDoc}
                    sandbox="allow-scripts allow-same-origin"
                  />
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
