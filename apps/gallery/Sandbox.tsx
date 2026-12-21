import { useState, useEffect } from "react";
import approved from "../../tooling/previews/approved.json";
type Props = {
  id: string;
  item: string;
  version: string;
  icon?: string;
  example: string;
};
export default function Sandbox({ id, item, version, icon, example }: Props) {
  const [width, size] = useState(1000);
  const [dark, theme] = useState(false);
  const [reduce, motion] = useState(
    () => matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [code, set] = useState("");
  const [error, fail] = useState(false);
  const verified = approved[id as keyof typeof approved] === version;
  useEffect(() => {
    if (!verified) return;
    const controller = new AbortController();
    fetch("/previews/" + version + "-" + example + ".js", {
      signal: controller.signal,
    })
      .then((r) => {
        if (!r.ok || r.headers.get("Content-Type")?.includes("text/html"))
          throw Error();
        return r.text();
      })
      .then((text) => {
        if (!controller.signal.aborted) set(text);
      })
      .catch(() => {
        if (!controller.signal.aborted) fail(true);
      });
    return () => controller.abort();
  }, [verified, version, example]);
  if (!verified) return <p>Preview awaiting source review</p>;
  if (error) return <p>Preview bundle unavailable</p>;
  const markup = `<!doctype html><html lang="en"><head><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; img-src data:"><title>Preview</title><style>
*{box-sizing:border-box} body{margin:0;background:${dark ? "#161923" : "#f5f6fc"};color:${dark ? "#fafafa" : "#171b32"};font:16px system-ui} #app{min-height:260px;display:flex;justify-content:center;align-items:center}button,input{border:1px solid currentColor;border-radius:9px;padding:12px;font:inherit}button{cursor:pointer;background:#3730a3;color:white}button:focus-visible{outline:3px solid #ec9032;outline-offset:3px}td,th{padding:8px}svg:not(button svg){max-width:100%}[role=dialog]{position:fixed;inset:12px;padding:20px;background:white;color:#15162b}.absolute{position:absolute}.pointer-events-none{pointer-events:none}.top-0{top:0}.left-0{left:0}
${reduce ? "*,*::before,*::after{animation:none!important;transition:none!important}" : ""}</style></head>
<body><div id="app"></div><script>window.reduce=${reduce};window.icon=${JSON.stringify(icon || "")};if(window.reduce){const native=window.matchMedia.bind(window);window.matchMedia=q=>q.includes("prefers-reduced-motion")?native("all"):native(q)};</script><script>${code.replace(/<\/script/gi, "<\\/script")}</script></body></html>`;
  return (
    <section className="sandbox">
      <h3>
        {id}/{item}
      </h3>
      <div className="filters">
        {[
          [1000, "Desktop"],
          [768, "Tablet"],
          [320, "Mobile"],
        ].map(([w, label]) => (
          <button
            key={w}
            aria-pressed={width === w}
            onClick={() => size(Number(w))}
          >
            {label}
          </button>
        ))}
        <button aria-pressed={dark} onClick={() => theme(!dark)}>
          Dark mode
        </button>
        <button aria-pressed={reduce} onClick={() => motion(!reduce)}>
          Reduced motion
        </button>
      </div>
      {code ? (
        <iframe
          title="Interactive preview"
          sandbox="allow-scripts"
          width={width}
          height={260}
          srcDoc={markup}
        />
      ) : (
        <p>Loading preview…</p>
      )}
    </section>
  );
}
