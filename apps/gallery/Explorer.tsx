import AgentLinks from "./AgentLinks";
import approvals from "../../tooling/previews/approved.json";
import Sandbox from "./Sandbox";
import { useState, useEffect } from "react";
import providers from "../../registry/providers.json";
import pins from "../../registry/upstream.lock.json";
type UpdateReport = {
  checked: string;
  versions: Record<string, string>;
  changes: { id: string; to: string }[];
};
type Snapshot = {
  spdx: string;
  symbols?: Record<string, string>;
  items: string[];
  files: Record<string, string>;
  dependencies: Record<string, string>;
  peers: Record<string, string>;
};
const indexes = import.meta.glob<Snapshot>("../../registry/indexes/*.json", {
  import: "default",
});
export default function Explorer() {
  const initial = location.hash.slice(1).split("/");
  const [id, choose] = useState(
    providers.find((p) => p.id === initial[0])?.id || "shadcn",
  );
  const [query, search] = useState(initial[1] || "");
  const [category, filter] = useState("");
  const [report, status] = useState<UpdateReport>();
  useEffect(() => {
    fetch("/upstream-status.json")
      .then((r) => r.json())
      .then((d) => {
        if (d.versions && Array.isArray(d.changes)) status(d);
      })
      .catch(() => {});
  }, []);
  const [data, set] = useState<Snapshot>();
  const [offset, scroll] = useState(0);
  const [message, announce] = useState("");
  const provider = providers.find((p) => p.id === id)!;
  const update = report?.changes.find((c) => c.id === id);
  const pin = pins[id as keyof typeof pins];
  useEffect(() => {
    let active = true;
    set(undefined);
    indexes["../../registry/indexes/" + id + "-" + pin.key + ".json"]()
      .then((d) => {
        if (active) set(d);
      })
      .catch(() => {
        if (active) announce("Catalog unavailable");
      });
    return () => {
      active = false;
    };
  }, [id, pin]);
  const items =
    data?.items.filter((i) => i.includes(query.trim().toLowerCase())) || [];
  const selected = items.find((x) => x === query) || items[0];
  const start = Math.max(0, Math.floor(offset / 44) - 2);
  async function copy(value: string) {
    try {
      await navigator.clipboard.writeText(value);
      announce("Copied");
    } catch {
      announce("Clipboard access unavailable");
    }
  }
  function change(next: string) {
    choose(next);
    search("");
    scroll(0);
    location.hash = next;
  }
  return (
    <section className="explorer">
      <h2>Upstream library</h2>
      {data && selected && (
        <AgentLinks
          key={"agent/" + id + "/" + selected}
          id={id + "/" + selected}
          revision={pin.key}
          approved={approvals[id as keyof typeof approvals] === pin.key}
        />
      )}
      <div className="filters">
        <select
          aria-label="Category"
          value={category}
          onChange={(e) => {
            const value = e.target.value;
            filter(value);
            change(providers.find((p) => !value || p.category === value)!.id);
          }}
        >
          <option value="">All categories</option>
          {Array.from(new Set(providers.map((p) => p.category))).map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <select
          aria-label="Provider"
          value={id}
          onChange={(e) => change(e.target.value)}
        >
          {providers
            .filter((p) => !category || category === p.category)
            .map((p) => (
              <option key={p.id}>{p.id}</option>
            ))}
        </select>
        <input
          type="search"
          aria-label="Search provider"
          value={query}
          onChange={(e) => {
            search(e.target.value);
            scroll(0);
          }}
        />
      </div>
      <p>
        <a href={provider.docs}>{provider.repo}</a> · React · pinned{" "}
        {pin.version.slice(0, 12)} · {pin.date} ·{" "}
        <a href={"https://github.com/" + provider.repo}>
          {id === "lucide" ? "ISC and MIT" : data?.spdx}
        </a>
        <br />
        {report?.versions[id] === pin.version
          ? (update
              ? "Update available " + update.to.slice(0, 12)
              : "Current") +
            " · checked " +
            report.checked.slice(0, 10)
          : "Run cf outdated to check for updates"}
      </p>
      <p>
        {Object.keys({ ...provider.requires, ...data?.dependencies }).join(
          " · ",
        )}
      </p>
      {data && selected && (
        <Sandbox
          key={"preview/" + id + "/" + selected}
          id={id}
          item={selected}
          version={pin.key}
          example={provider.method === "icons" ? provider.items[0] : selected}
          icon={data.symbols?.[selected]}
        />
      )}
      {data && selected && !provider.registry && (
        <button
          onClick={() =>
            copy(
              "export { " +
                (data.symbols?.[selected] || provider.symbol) +
                ' } from "' +
                provider.pkg +
                (id === "autoanimate" ? "/react" : "") +
                '"',
            )
          }
          hidden={provider.method === "preset"}
        >
          Copy import
        </button>
      )}
      {data && selected && provider.method === "preset" && (
        <button
          onClick={async () => {
            try {
              const response = await fetch(
                "/previews/" + pin.key + "-" + selected + ".txt",
              );
              if (
                !response.ok ||
                response.headers.get("content-type")?.includes("text/html")
              )
                throw Error();
              await copy(await response.text());
            } catch {
              announce("Source awaiting review");
            }
          }}
        >
          Copy preset source
        </button>
      )}
      <div aria-live="polite">{message}</div>
      <div
        key={id + query}
        className="catalog"
        onScroll={(e) => scroll(e.currentTarget.scrollTop)}
      >
        <div style={{ height: items.length * 44, paddingTop: start * 44 }}>
          {items.slice(start, start + 14).map((item) => (
            <div className="entry" key={item}>
              <a
                href={"#" + id + "/" + item}
                onClick={() => {
                  search(item);
                  scroll(0);
                }}
              >
                {item}
              </a>
              <button
                onClick={() =>
                  copy("npm run cf -- add " + id + "/" + item + " --dir ../app")
                }
              >
                Copy command
              </button>
            </div>
          ))}
        </div>
      </div>
      {data && !items.length && <p>No matching entries</p>}
      {data && Object.keys(data.files).length > 0 && (
        <details>
          <summary>Original source files</summary>
          {Object.entries(data.files).map(([name, code]) => (
            <details key={name}>
              <summary>{name}</summary>
              <button onClick={() => copy(code)}>Copy source</button>
              <pre>{code}</pre>
            </details>
          ))}
        </details>
      )}
    </section>
  );
}
