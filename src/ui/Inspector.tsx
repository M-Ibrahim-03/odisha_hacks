import type { Ref, Source } from "../contracts"

export function exact(source: Source, ref: Ref) {
  const { text } = source
  const boundary = (i: number) => Number.isInteger(i) && i >= 0 && i <= text.length &&
    !(/[\uD800-\uDBFF]/.test(text.charAt(i - 1)) && /[\uDC00-\uDFFF]/.test(text.charAt(i)))
  return ref.source === source.source && ref.rev === source.rev && ref.page === null &&
    boundary(ref.start) && boundary(ref.end) && ref.start < ref.end &&
    text.slice(ref.start, ref.end) === ref.quote &&
    text.slice(0, ref.start).split("\n").length === ref.line
}

// Render offsets in the original string, including repeated phrases and overlapping citations.
export function Inspector({ source, refs }: { source: Source; refs: readonly Ref[] }) {
  const spans = refs.filter(ref => exact(source, ref)).sort((a, b) => a.start - b.start)
  const parts = []
  let cursor = 0
  for (const { start, end } of spans) {
    if (end <= cursor) continue
    if (start > cursor) parts.push(source.text.slice(cursor, start))
    parts.push(<mark key={end}>{source.text.slice(Math.max(cursor, start), end)}</mark>)
    cursor = end
  }
  return <blockquote>{parts}{source.text.slice(cursor)}</blockquote>
}
