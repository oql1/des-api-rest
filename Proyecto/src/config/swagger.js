import { readFileSync } from "node:fs";
import { load } from "js-yaml";

export const swaggerSpec = load(
  readFileSync(new URL("../../docs/api/openapi.yaml", import.meta.url), "utf8"),
);
