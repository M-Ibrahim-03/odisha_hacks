import { useEffect, useState, useSyncExternalStore } from "react"
import { packet, variants } from "../../fixtures/sources"
import { read } from "../reader"
import { Experience } from "../ui"
import { createSession } from "./index"

function openManualReview() {
  const name = import.meta.env.DEV && import.meta.env.READER_PROVIDER
  const provider = name === "gemini" || name === "ollama" ? name : null
  const examples = Object.fromEntries(["unconfirmed", "must", "conflict"]
    .filter(id => Object.hasOwn(variants, id)).map(id => [id, variants[id]]))
  const session = createSession(packet, read, { provider, examples })
  session.dispatch({ type: "open" })
  return session
}

export function Shell() {
  const [session] = useState(openManualReview)
  useEffect(() => () => session.dispose(), [session])
  const snapshot = useSyncExternalStore(session.subscribe, session.get)
  return <Experience snapshot={snapshot} dispatch={session.dispatch} />
}
