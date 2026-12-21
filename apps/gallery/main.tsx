import AgentLinks from "./AgentLinks";
import { lazy, Suspense, useState } from "react";
import { createRoot } from "react-dom/client";
import catalog from "../../registry/registry.json";
const guides = import.meta.glob<string>("../../components/*/README.md", {
  query: "?raw",
  import: "default",
  eager: true,
});
import { ThemeSwitcher } from "../../components/ui/theme-switcher";
import { GlassNavbar } from "../../components/glass-navbar/adapters/react";
import { StateIcon } from "../../components/animated-icons/adapters/react";
import "../../components/theme-switcher/theme-palette.css";
import "./style.css";

function Preview({ name }: { name: string }) {
  const [compact, toggle] = useState(true);
  const states = ["loading", "success", "error"] as const;
  const [index, set] = useState(0);
  switch (name) {
    case "animated-icons":
      return (
        <>
          <span role="status">
            <StateIcon state={states[index]} /> {states[index]}
          </span>
          <button onClick={() => set((index + 1) % 3)}>Next state</button>
        </>
      );
    case "glass-navbar":
      return (
        <>
          <GlassNavbar compact={compact}>
            <strong>Studio</strong>
            <span>Works　 Info</span>
          </GlassNavbar>
          <button aria-pressed={compact} onClick={() => toggle(!compact)}>
            Compact
          </button>
        </>
      );
    case "theme-switcher":
      return (
        <>
          <ThemeSwitcher />
          <span>Switch gallery theme</span>
        </>
      );
    default:
      return <span>See integration guide</span>;
  }
}
const Explorer = lazy(() => import("./Explorer"));
function Gallery() {
  const [upstream, open] = useState(!!location.hash.slice(1).includes("/"));
  const [query, search] = useState("");
  const [fw, select] = useState("vanilla");
  const results = catalog.filter(
    (m) =>
      !["reference", "deprecated"].includes(m.status) &&
      [m.name, m.category, ...m.tags]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()) &&
      (fw === "vanilla" || Object.hasOwn(m.adapters, fw)),
  );
  return (
    <main>
      <div className="brand">
        <b>◩　ComponentForge</b>
        <span>Library / {catalog.length.toString().padStart(2, "0")}</span>
      </div>
      <h1>
        Component gallery<span>.</span>
      </h1>
      <p>
        <a href="/agents/">Agent guide</a>
      </p>
      <button
        className="library"
        aria-expanded={upstream}
        onClick={() => open(!upstream)}
      >
        {upstream ? "Original components" : "Explore 19 providers"}
      </button>
      {upstream ? (
        <Suspense fallback={<p>Loading providers…</p>}>
          <Explorer />
        </Suspense>
      ) : (
        <>
          <div className="tools">
            <input
              type="search"
              aria-label="Search components"
              placeholder="Search by name or tag"
              value={query}
              onChange={(e) => search(e.target.value)}
            />
            <select
              aria-label="Framework"
              value={fw}
              onChange={(e) => select(e.target.value)}
            >
              {[
                "vanilla",
                ...new Set(catalog.flatMap((m) => Object.keys(m.adapters))),
              ].map((f) => (
                <option key={f}>{f}</option>
              ))}
            </select>
          </div>
          {!results.length && (
            <p role="status">No matches. Try another tag or framework.</p>
          )}
          <div className="cards">
            {results.map((m) => (
              <article key={m.name}>
                <small>
                  {m.category} / {m.status}
                </small>
                <h2>{m.name.replaceAll("-", " ")}</h2>
                <div className={"stage " + m.name}>
                  <Preview name={m.name} />
                </div>
                <code>
                  npm run cf -- add {m.name}
                  {fw === "vanilla" ? "" : " --framework " + fw} --dir ../my-app
                </code>
                <AgentLinks id={m.name} revision={m.version} />
                <footer>
                  v{m.version}
                  <a
                    download={m.name + ".md"}
                    href={
                      "data:text/plain;charset=utf-8," +
                      encodeURIComponent(
                        guides["../../components/" + m.name + "/README.md"],
                      )
                    }
                  >
                    Guide ↓
                  </a>
                </footer>
              </article>
            ))}
          </div>
        </>
      )}
    </main>
  );
}
createRoot(document.getElementById("root")!).render(<Gallery />);
