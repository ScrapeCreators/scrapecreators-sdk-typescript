import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const specPath = path.join(root, "openapi", "openapi.json");
const outputPath = path.join(root, "src", "generated.ts");
const spec = JSON.parse(fs.readFileSync(specPath, "utf8"));
const methods = new Set(["get", "post", "put", "patch", "delete"]);

function upperFirst(value) {
  return value ? value[0].toUpperCase() + value.slice(1) : "";
}

function operationName(method, apiPath) {
  return `${method}${apiPath
    .split(/[^A-Za-z0-9]+/)
    .filter(Boolean)
    .map(upperFirst)
    .join("")}`;
}

function componentTypeName(name) {
  return `Schema${String(name)
    .split(/[^A-Za-z0-9]+/)
    .filter(Boolean)
    .map(upperFirst)
    .join("")}`;
}

const componentSchemas = Object.entries(spec.components?.schemas || {});
const componentTypeNames = new Map(
  componentSchemas.map(([name]) => [name, componentTypeName(name)]),
);
if (new Set(componentTypeNames.values()).size !== componentTypeNames.size) {
  throw new Error("OpenAPI component schema names must generate unique TypeScript identifiers");
}

function schemaType(schema, depth = 0) {
  if (!schema || typeof schema !== "object" || depth > 30) return "unknown";
  if (schema.nullable === true) {
    return `(${schemaType({ ...schema, nullable: false }, depth + 1)}) | null`;
  }
  if (Object.hasOwn(schema, "const")) return JSON.stringify(schema.const);
  if (Array.isArray(schema.enum) && schema.enum.length) {
    return schema.enum.map((value) => JSON.stringify(value)).join(" | ");
  }
  if (schema.$ref) {
    const prefix = "#/components/schemas/";
    if (!schema.$ref.startsWith(prefix)) return "unknown";
    const name = decodeURIComponent(
      schema.$ref.slice(prefix.length).replace(/~1/g, "/").replace(/~0/g, "~"),
    );
    return componentTypeNames.get(name) || "unknown";
  }
  if (schema.oneOf) return schema.oneOf.map((part) => `(${schemaType(part, depth + 1)})`).join(" | ");
  if (schema.anyOf) return schema.anyOf.map((part) => `(${schemaType(part, depth + 1)})`).join(" | ");
  if (schema.allOf) return schema.allOf.map((part) => `(${schemaType(part, depth + 1)})`).join(" & ");
  if (Array.isArray(schema.type)) {
    return schema.type.map((type) => schemaType({ ...schema, type }, depth + 1)).join(" | ");
  }
  if (schema.type === "array") return `Array<${schemaType(schema.items, depth + 1)}>`;
  if (schema.type === "object" || schema.properties || schema.additionalProperties) {
    const required = new Set(schema.required || []);
    const lines = Object.entries(schema.properties || {}).map(
      ([name, child]) => `  ${JSON.stringify(name)}${required.has(name) ? "" : "?"}: ${schemaType(child, depth + 1)};`,
    );
    if (schema.additionalProperties) {
      lines.push(`  [key: string]: ${schema.additionalProperties === true ? "unknown" : schemaType(schema.additionalProperties, depth + 1)};`);
    }
    return lines.length ? `{\n${lines.join("\n")}\n}` : "Record<string, never>";
  }
  if (schema.type === "integer" || schema.type === "number") return "number";
  if (schema.type === "boolean") return "boolean";
  if (schema.type === "null") return "null";
  if (schema.type === "string") return "string";
  return "unknown";
}

function schemaFromExample(value, depth = 0) {
  if (value === null || value === undefined || depth > 20) return {};
  if (Array.isArray(value)) {
    const item = value.find((entry) => entry !== null && entry !== undefined);
    return { type: "array", items: item === undefined ? {} : schemaFromExample(item, depth + 1) };
  }
  if (typeof value === "object") {
    return {
      type: "object",
      properties: Object.fromEntries(
        Object.entries(value).map(([key, child]) => [key, schemaFromExample(child, depth + 1)]),
      ),
      additionalProperties: true,
    };
  }
  if (typeof value === "number") return { type: Number.isInteger(value) ? "integer" : "number" };
  if (typeof value === "string" || typeof value === "boolean") return { type: typeof value };
  return {};
}

function mediaSchema(operation) {
  const media = operation.responses?.["200"]?.content?.["application/json"];
  return media?.schema || schemaFromExample(media?.example);
}

const operations = [];
for (const [apiPath, pathItem] of Object.entries(spec.paths || {})) {
  for (const [method, operation] of Object.entries(pathItem)) {
    if (!methods.has(method)) continue;
    const name = operation.operationId || operationName(method, apiPath);
    const queryParameters = (operation.parameters || []).filter((parameter) => parameter.in === "query");
    const pathParameters = (operation.parameters || []).filter((parameter) => parameter.in === "path");
    const bodySchema = operation.requestBody?.content?.["application/json"]?.schema;
    const bodyProperties = Object.entries(bodySchema?.properties || {}).map(([parameterName, schema]) => ({
      name: parameterName,
      required: (bodySchema.required || []).includes(parameterName),
      schema,
      placement: "body",
    }));
    const parameters = [
      ...queryParameters.map((parameter) => ({ ...parameter, placement: "query" })),
      ...pathParameters.map((parameter) => ({ ...parameter, placement: "path" })),
      ...bodyProperties,
    ];
    operations.push({ apiPath, method, operation, name, parameters });
  }
}

const operationIds = operations.map(({ name }) => name);
if (operationIds.some((name) => !/^[A-Za-z_$][A-Za-z0-9_$]*$/.test(name))) {
  throw new Error("OpenAPI operationId values must be valid TypeScript identifiers");
}
if (new Set(operationIds).size !== operationIds.length) {
  throw new Error("OpenAPI operationId values must be unique");
}

const blocks = [
  "// This file is generated from openapi/openapi.json. Do not edit it directly.",
  'import { BaseClient, type RequestOptions } from "./client.js";',
];

for (const [name, schema] of componentSchemas) {
  blocks.push(`export type ${componentTypeNames.get(name)} = ${schemaType(schema)};`);
}

for (const { name, operation, parameters } of operations) {
  const typeName = upperFirst(name);
  const required = parameters.filter((parameter) => parameter.required).map((parameter) => parameter.name);
  const paramsSchema = {
    type: "object",
    properties: Object.fromEntries(parameters.map((parameter) => [parameter.name, parameter.schema || {}])),
    required,
  };
  blocks.push(`export type ${typeName}Params = ${schemaType(paramsSchema)};`);
  blocks.push(`export type ${typeName}Response = ${schemaType(mediaSchema(operation))};`);
}

blocks.push("export class ScrapeCreators extends BaseClient {");
for (const { apiPath, method, operation, name, parameters } of operations) {
  const typeName = upperFirst(name);
  const hasParameters = parameters.length > 0;
  const hasRequired = parameters.some((parameter) => parameter.required);
  const paramsArgument = hasParameters
    ? `params: ${typeName}Params${hasRequired ? "" : " = {}"}, options?: RequestOptions`
    : "options?: RequestOptions";
  const paramsValue = hasParameters ? "params as unknown as Record<string, unknown>" : "undefined";
  const bodyKeys = parameters.filter(({ placement }) => placement === "body").map(({ name: key }) => key);
  const pathKeys = parameters.filter(({ placement }) => placement === "path").map(({ name: key }) => key);
  const queryKeys = parameters.filter(({ placement }) => placement === "query").map(({ name: key }) => key);
  const summary = String(operation.summary || name).replaceAll("*/", "* /");
  blocks.push(`  /** ${summary} */`);
  blocks.push(`  ${name}(${paramsArgument}): Promise<${typeName}Response> {`);
  blocks.push(
    `    return this.request<${typeName}Response>(${JSON.stringify(method.toUpperCase())}, ${JSON.stringify(apiPath)}, ${paramsValue}, ${JSON.stringify(queryKeys)}, ${JSON.stringify(bodyKeys)}, ${JSON.stringify(pathKeys)}, options);`,
  );
  blocks.push("  }");
}
blocks.push("}");

fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, `${blocks.join("\n\n")}\n`);
console.log(`generated ${operations.length} SDK operations at ${path.relative(root, outputPath)}`);
