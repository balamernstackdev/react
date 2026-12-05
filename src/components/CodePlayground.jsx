import { useEffect, useMemo, useRef, useState } from "react";
import { transform } from "sucrase";
import {
  Copy,
  Check,
  RotateCcw,
  Smartphone,
  Tablet,
  Monitor,
  Code2,
  Eye,
  Info,
  Maximize2,
  Minimize2,
  Palette
} from "lucide-react";

const WEB_TABS = [
  {
    key: "html",
    label: "index.html",
    why: "HTML gives the storefront its structure (header, search bar, and product cards)."
  },
  {
    key: "css",
    label: "styles.css",
    why: "CSS controls colors, spacing, product cards, and responsive Grid on phones & desktops."
  },
  {
    key: "js",
    label: "app.js",
    why: "JavaScript stores your product catalog, calculates cart totals, and updates the store when you click."
  }
];

const REACT_TABS = [
  {
    key: "jsx",
    label: "App.jsx",
    why: "App.jsx holds your React storefront components, cart state, and UI logic in one readable file."
  },
  {
    key: "css",
    label: "styles.css",
    why: "styles.css styles the React storefront with responsive Grid, buttons, and product cards."
  },
  {
    key: "data",
    label: "data.js",
    why: "data.js provides the starter INITIAL_PRODUCTS array so your React store has sample products."
  }
];

const VIEWPORTS = [
  { key: "mobile", label: "Mobile", width: "375px", icon: Smartphone },
  { key: "tablet", label: "Tablet", width: "768px", icon: Tablet },
  { key: "desktop", label: "Desktop", width: "100%", icon: Monitor }
];

function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function highlightCode(source) {
  if (!source) return "\n";
  const tokenRegex =
    /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|<!--[\s\S]*?-->|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|\b(?:const|let|var|function|return|if|else|for|of|in|try|catch|true|false|null|undefined|new|typeof)\b|<\/?[A-Za-z][A-Za-z0-9.-]*|\b\d+(?:\.\d+)?\b)/g;

  let result = "";
  let lastIndex = 0;

  for (const match of source.matchAll(tokenRegex)) {
    const idx = match.index ?? 0;
    if (idx > lastIndex) {
      result += escapeHtml(source.slice(lastIndex, idx));
    }

    const tok = match[0];
    const escaped = escapeHtml(tok);

    if (tok.startsWith("//") || tok.startsWith("/*") || tok.startsWith("<!--")) {
      result += `<span class="text-emerald-400 italic">${escaped}</span>`;
    } else if (tok.startsWith('"') || tok.startsWith("'") || tok.startsWith("`")) {
      result += `<span class="text-amber-300">${escaped}</span>`;
    } else if (tok.startsWith("<")) {
      result += `<span class="text-sky-400">${escaped}</span>`;
    } else if (/^(true|false|null|undefined|\d)/.test(tok)) {
      result += `<span class="text-orange-300">${escaped}</span>`;
    } else {
      result += `<span class="text-purple-400 font-semibold">${escaped}</span>`;
    }

    lastIndex = idx + tok.length;
  }

  if (lastIndex < source.length) {
    result += escapeHtml(source.slice(lastIndex));
  }

  return result + "\n";
}

export default function CodePlayground({
  code,
  mode,
  onChangeCode,
  onReset,
  lessonId,
  lessonSummary
}) {
  const tabs = mode === "react" ? REACT_TABS : WEB_TABS;
  const [activeFile, setActiveFile] = useState(tabs[0].key);
  const [viewport, setViewport] = useState("desktop");
  const [copied, setCopied] = useState(false);
  const [viewMode, setViewMode] = useState("split");
  const [isExpanded, setIsExpanded] = useState(false);
  const [previewHeight, setPreviewHeight] = useState(540);
  const [pickedColor, setPickedColor] = useState("#4f46e5");

  const handlePickColor = (newColor) => {
    setPickedColor(newColor);
    const currentCss = code.css || "";
    if (/--primary:\s*#[0-9a-fA-F]{3,8}/.test(currentCss)) {
      const updatedCss = currentCss.replace(
        /--primary:\s*#[0-9a-fA-F]{3,8}/,
        `--primary: ${newColor}`
      );
      onChangeCode("css", updatedCss);
    }
  };

  const iframeRef = useRef(null);
  const preRef = useRef(null);
  const textareaRef = useRef(null);

  useEffect(() => {
    setActiveFile(mode === "react" ? "jsx" : "html");
  }, [mode, lessonId]);

  const activeTabInfo = tabs.find((t) => t.key === activeFile) || tabs[0];
  const activeSource = code[activeFile] || "";

  const highlightedHtml = useMemo(() => highlightCode(activeSource), [activeSource]);

  const syncScroll = () => {
    if (preRef.current && textareaRef.current) {
      preRef.current.scrollTop = textareaRef.current.scrollTop;
      preRef.current.scrollLeft = textareaRef.current.scrollLeft;
    }
  };

  const syncIframeHeight = () => {
    try {
      const iframe = iframeRef.current;
      if (!iframe || !iframe.contentWindow) return;
      const body = iframe.contentWindow.document.body;
      const html = iframe.contentWindow.document.documentElement;
      if (!body || !html) return;
      const h = Math.max(body.scrollHeight, html.scrollHeight, 480);
      setPreviewHeight(h + 16);
    } catch {
      // Ignore cross-origin errors
    }
  };

  useEffect(() => {
    const t1 = setTimeout(syncIframeHeight, 120);
    const t2 = setTimeout(syncIframeHeight, 500);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [code, mode, lessonId, viewport]);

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
        '<div style="margin:16px;padding:12px;border-radius:8px;background:#fef2f2;color:#b91c1c;font-family:monospace;font-size:13px;">Runtime Error: ' + msg + '</div>';
    };
    try {
      ${safeData}
      ${compiled}
      const rootEl = document.getElementById("root");
      if (window.ReactDOM && typeof App === "function") {
        ReactDOM.createRoot(rootEl).render(React.createElement(App));
      }
    } catch (err) {
      document.getElementById("root").innerHTML =
        '<div style="margin:16px;padding:12px;border-radius:8px;background:#fef2f2;color:#b91c1c;font-family:monospace;font-size:13px;">' + err.message + '</div>';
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
    navigator.clipboard.writeText(activeSource);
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
      onChangeCode(activeFile, value.substring(0, start) + "  " + value.substring(end));
      requestAnimationFrame(() => {
        target.selectionStart = target.selectionEnd = start + 2;
      });
    }
  };

  const activeViewport = VIEWPORTS.find((v) => v.key === viewport) || VIEWPORTS[2];

  return (
    <div
      className={
        isExpanded
          ? "fixed inset-0 z-50 flex flex-col bg-white dark:bg-slate-900"
          : "overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-900"
      }
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-3 py-2.5 dark:border-slate-800 dark:bg-slate-800/70">
        <div className="flex flex-wrap gap-1" role="tablist" aria-label="Lesson Code Files">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={activeFile === tab.key}
              onClick={() => setActiveFile(tab.key)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                activeFile === tab.key
                  ? "bg-indigo-600 text-white"
                  : "text-slate-600 hover:bg-slate-200/70 dark:text-slate-300 dark:hover:bg-slate-700"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {/* Live Theme Color Picker */}
          <label
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            title="Pick a primary color to update styles.css in real time"
          >
            <Palette size={13} className="text-indigo-600 dark:text-indigo-400" />
            <input
              type="color"
              value={pickedColor}
              onChange={(e) => handlePickColor(e.target.value)}
              aria-label="Pick primary theme color"
              className="h-4 w-5 cursor-pointer rounded border-0 bg-transparent p-0"
            />
            <span className="hidden font-mono text-[11px] sm:inline">{pickedColor}</span>
          </label>

          <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5 dark:border-slate-700 dark:bg-slate-900">
            <button
              type="button"
              onClick={() => setViewMode("code")}
              className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium ${
                viewMode === "code"
                  ? "bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-white"
                  : "text-slate-500 dark:text-slate-400"
              }`}
            >
              <Code2 size={13} /> Code
            </button>
            <button
              type="button"
              onClick={() => setViewMode("split")}
              className={`hidden rounded-md px-2 py-1 text-xs font-medium sm:inline-block ${
                viewMode === "split"
                  ? "bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-white"
                  : "text-slate-500 dark:text-slate-400"
              }`}
            >
              Split
            </button>
            <button
              type="button"
              onClick={() => setViewMode("preview")}
              className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium ${
                viewMode === "preview"
                  ? "bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-white"
                  : "text-slate-500 dark:text-slate-400"
              }`}
            >
              <Eye size={13} /> Preview
            </button>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            {copied ? <Check size={13} className="text-emerald-600" /> : <Copy size={13} />}
            <span>{copied ? "Copied" : "Copy"}</span>
          </button>

          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <RotateCcw size={13} />
            <span>Reset</span>
          </button>

          <button
            type="button"
            onClick={() => setIsExpanded((e) => !e)}
            className="inline-flex items-center gap-1 rounded-lg border border-indigo-200 bg-indigo-50 px-2.5 py-1.5 text-xs font-semibold text-indigo-700 hover:bg-indigo-100 dark:border-indigo-500/30 dark:bg-indigo-500/20 dark:text-indigo-300 dark:hover:bg-indigo-500/30"
            title={isExpanded ? "Exit Full Screen" : "Expand to Full Screen"}
          >
            {isExpanded ? <Minimize2 size={13} /> : <Maximize2 size={13} />}
            <span>{isExpanded ? "Exit Big Screen" : "Big Screen"}</span>
          </button>
        </div>
      </div>

      <div
        className={`grid gap-3 bg-slate-100 p-3 dark:bg-slate-950 ${
          isExpanded ? "min-h-0 flex-1 " : ""
        }${viewMode === "split" ? "grid-cols-1 lg:grid-cols-2" : "grid-cols-1"}`}
      >
        {viewMode !== "preview" && (
          <div className="flex flex-col overflow-hidden rounded-xl border border-slate-800 bg-slate-900">
            <div className="flex items-center justify-between border-b border-slate-800 px-3 py-2 text-xs text-slate-400">
              <span>{activeTabInfo.label} (Editable)</span>
              <span className="font-semibold text-emerald-400">● Live Sync</span>
            </div>

            <div className="flex items-start gap-2 border-b border-slate-800 bg-slate-800/80 px-3.5 py-2 font-mono text-xs text-sky-300">
              <Info size={14} className="mt-0.5 shrink-0 text-sky-400" />
              <div>
                <span className="font-semibold text-emerald-300">
                  // Why this code is given:{" "}
                </span>
                <span>{activeTabInfo.why}</span>
                {lessonSummary && (
                  <div className="mt-0.5 text-slate-300">
                    // Lesson {lessonId}: {lessonSummary}
                  </div>
                )}
              </div>
            </div>

            {/* Syntax-Highlighted Editable Code Layer */}
            <div
              className={`relative w-full overflow-hidden bg-slate-900 ${
                isExpanded ? "min-h-0 flex-1" : "min-h-[540px] flex-1"
              }`}
            >
              <pre
                ref={preRef}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 overflow-auto whitespace-pre-wrap break-words p-3.5 font-mono text-xs leading-relaxed text-slate-100 sm:text-[13px]"
                dangerouslySetInnerHTML={{ __html: highlightedHtml }}
              />
              <textarea
                ref={textareaRef}
                value={activeSource}
                onChange={(e) => onChangeCode(activeFile, e.target.value)}
                onScroll={syncScroll}
                onKeyDown={handleKeyDown}
                spellCheck={false}
                aria-label={`Code editor for ${activeFile}`}
                className="relative z-10 h-full w-full resize-none overflow-auto whitespace-pre-wrap break-words bg-transparent p-3.5 font-mono text-xs leading-relaxed text-transparent caret-white outline-none selection:bg-indigo-500/40 sm:text-[13px]"
              />
            </div>
          </div>
        )}

        {viewMode !== "code" && (
          <div className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-3 py-1.5 dark:border-slate-800 dark:bg-slate-800/70">
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                Live Working Preview
              </span>
              <div className="flex gap-1">
                {VIEWPORTS.map((vp) => {
                  const Icon = vp.icon;
                  return (
                    <button
                      key={vp.key}
                      type="button"
                      onClick={() => setViewport(vp.key)}
                      className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium ${
                        viewport === vp.key
                          ? "bg-white text-indigo-700 shadow-xs ring-1 ring-slate-200 dark:bg-slate-900 dark:text-indigo-300 dark:ring-slate-700"
                          : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
                      }`}
                      title={`${vp.label} (${vp.width})`}
                    >
                      <Icon size={13} />
                      <span className="hidden sm:inline">{vp.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              className={`flex justify-center bg-slate-200/70 p-2 dark:bg-slate-800/50 ${
                isExpanded ? "min-h-0 flex-1 overflow-auto" : "overflow-visible"
              }`}
            >
              {compileError ? (
                <div className="w-full rounded-lg bg-red-50 p-4 font-mono text-xs text-red-700 dark:bg-red-950/60 dark:text-red-300">
                  <strong>JSX Syntax Error:</strong>
                  <pre className="mt-2 whitespace-pre-wrap">{compileError}</pre>
                </div>
              ) : (
                <div
                  className={`max-w-full bg-white transition-all duration-200 ${
                    isExpanded ? "h-full" : ""
                  } ${
                    viewport !== "desktop"
                      ? "overflow-hidden rounded-lg border border-slate-300 shadow-md dark:border-slate-700"
                      : "rounded-lg"
                  }`}
                  style={{
                    width: activeViewport.width,
                    height: isExpanded ? "100%" : `${previewHeight}px`
                  }}
                >
                  <iframe
                    ref={iframeRef}
                    onLoad={syncIframeHeight}
                    title={`Live preview for Lesson ${lessonId}`}
                    srcDoc={srcDoc}
                    sandbox="allow-scripts allow-same-origin"
                    className="h-full w-full border-0 bg-white"
                  />
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
