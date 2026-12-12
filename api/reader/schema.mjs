import { reasons } from "../../src/reader/evidence.mjs"

function object(properties) {
  return { type: "object", additionalProperties: false, properties, required: Object.keys(properties) }
}

export const noteSchema = object({
  reason: { enum: reasons },
  doc: { enum: ["income", "other", null] },
  multiple: { type: "boolean" },
  negatedMissing: { type: "boolean" },
  ambiguous: { type: "boolean" },
  qualifiers: { type: "array", maxItems: 8, items: { type: "string", minLength: 1, maxLength: 800 } },
  quote: { type: "string", minLength: 1, maxLength: 800 },
})

export function matchesSchema(value, schema) {
  if (schema.enum) return schema.enum.includes(value)
  switch (schema.type) {
    case "object":
      return value !== null && typeof value === "object" && !Array.isArray(value) &&
        Object.keys(value).length === schema.required.length &&
        schema.required.every(key => Object.hasOwn(value, key) && matchesSchema(value[key], schema.properties[key]))
    case "array":
      return Array.isArray(value) && value.length <= schema.maxItems &&
        value.every(item => matchesSchema(item, schema.items))
    case "string":
      return typeof value === "string" && value.length >= schema.minLength && value.length <= schema.maxLength
    case "boolean":
      return typeof value === "boolean"
    default:
      return false
  }
}
