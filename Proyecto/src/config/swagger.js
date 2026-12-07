import { readFileSync } from "node:fs";
import { load } from "js-yaml";

export const swaggerSpec = load(
  readFileSync(new URL("../../docs/api/openapi.yaml", import.meta.url), "utf8"),
);

swaggerSpec.info.description = readFileSync(
  new URL("../../docs/api/README.md", import.meta.url),
  "utf8",
);
