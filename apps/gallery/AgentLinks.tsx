import { useState } from "react";
export default function AgentLinks({
  id,
  revision,
  approved = true,
}: {
  id: string;
  revision: string;
  approved?: boolean;
}) {
  const [message, set] = useState("");
  const path = "/api/v1/components/" + id;
  const url = new URL(path + ".json", location.origin).href;
  const cmd = "node tooling/cli.mjs add " + id + " --dir HOST --dry-run --json";
  async function copy(value: string) {
    try {
      await navigator.clipboard.writeText(value);
      set("Copied");
    } catch {
      set("Clipboard unavailable");
    }
  }
  return (
    <details className="agent-links">
      <summary>Use with an agent</summary>
      <p>
        <a href={path + ".md"}>Markdown</a> · <a href={path + ".json"}>JSON</a>{" "}
        ·{" "}
        {approved ? (
          <a href={path + "/source.json"}>Source</a>
        ) : (
          "Source pending review"
        )}
      </p>
      <span className="revision">
        {id} @ {revision}
      </span>
      <button
        onClick={() =>
          copy(
            "Use " +
              id +
              " at revision " +
              revision +
              ". Check " +
              url +
              " and stop if the revision differs. Inspect compatibility and preview changes with " +
              cmd,
          )
        }
      >
        Copy agent prompt
      </button>
      <button onClick={() => copy(cmd)}>Copy dry run</button>
      <button onClick={() => copy(url)}>Copy metadata URL</button>
      <span aria-live="polite">{message}</span>
    </details>
  );
}
