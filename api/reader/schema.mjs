import { reasons } from "../../src/reader/evidence.mjs"

function object(properties) {
  return { type: "object", additionalProperties: false, properties, required: Object.keys(properties) }
}

const quoteFields = {
  ambiguous: { type: "boolean" },
  qualifiers: { type: "array", maxItems: 8, items: { type: "string", minLength: 1, maxLength: 800 } },
  quote: { type: "string", minLength: 1, maxLength: 800 },
}

export const noteSchema = object({
  reason: { type: "string", enum: reasons },
  doc: { anyOf: [{ type: "string", enum: ["income", "other"] }, { type: "null" }] },
  multiple: { type: "boolean" },
  negatedMissing: { type: "boolean" },
  ...quoteFields,
})

export const clauseSchema = object({
  rule: { anyOf: [object({
    reason: { type: "string", enum: ["missing"] },
    doc: { type: "string", enum: ["income"] },
    stage: { type: "string", enum: ["first"] },
    window: { type: "string", enum: ["open"] },
    action: { type: "string", enum: ["correct"] },
    modality: { type: "string", enum: ["may", "must"] },
  }), { type: "null" }] },
  conflict: { type: "boolean" },
  ...quoteFields,
})

export function matchesSchema(value, schema) {
  if (schema.anyOf) return schema.anyOf.some(option => matchesSchema(value, option))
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
    case "null":
      return value === null
    default:
      return false
  }
}
