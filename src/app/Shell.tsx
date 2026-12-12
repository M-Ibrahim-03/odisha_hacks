import { useState, useSyncExternalStore } from "react"
import { packet } from "../../fixtures/sources"
import { read } from "../reader"
import { Experience } from "../ui"
import { createSession } from "./index"

function openManualReview() {
  const session = createSession(packet, read)
  session.dispatch({ type: "open" })
  return session
}

export function Shell() {
  const [session] = useState(openManualReview)
  const snapshot = useSyncExternalStore(session.subscribe, session.get)
  return <Experience snapshot={snapshot} dispatch={session.dispatch} />
}
