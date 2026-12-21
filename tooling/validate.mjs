import Ajv from "ajv";
import schema from "../registry/schemas/upstream.json" with { type: "json" };
import semver from "semver";
const ajv = new Ajv();
const validators = Object.fromEntries(
  Object.entries(schema.definitions).map(([name, def]) => [
    name,
    ajv.compile(def),
  ]),
);
export function validate(type, value) {
  const check = validators[type];
  if (!check(value)) throw Error(type + " " + ajv.errorsText(check.errors));
  if (type === "snapshot" || type === "provider") {
    for (const [dep, pin] of Object.entries(
      value.requires || value.dependencies,
    )) {
      if (!/^(?:@[a-z0-9-]+\/)?[a-z0-9.-]+$/.test(dep) || !semver.valid(pin))
        throw Error("Invalid dependency " + dep);
    }
  }
  return value;
}
