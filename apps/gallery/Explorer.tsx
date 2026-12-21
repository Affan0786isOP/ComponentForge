import { useState, useEffect } from "react";
import providers from "../../registry/providers.json";
import pins from "../../registry/upstream.lock.json";
type Snapshot = {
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
  const [data, set] = useState<Snapshot>();
  const [offset, scroll] = useState(0);
  const [message, announce] = useState("");
  const provider = providers.find((p) => p.id === id)!;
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
        {pin.version.slice(0, 12)} · {pin.date}
      </p>
      <p>
        {Object.keys({ ...provider.requires, ...data?.dependencies }).join(
          " · ",
        )}
      </p>
      <div aria-live="polite">{message}</div>
      <div
        key={id + query}
        className="catalog"
        onScroll={(e) => scroll(e.currentTarget.scrollTop)}
      >
        <div style={{ height: items.length * 44, paddingTop: start * 44 }}>
          {items.slice(start, start + 14).map((item) => (
            <div className="entry" key={item}>
              <a href={"#" + id + "/" + item} onClick={() => search(item)}>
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
