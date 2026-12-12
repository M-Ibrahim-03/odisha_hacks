import { expect, expectTypeOf, test } from "vitest"
import type { FileIntent, FileView, Intent, PageInput, ReadPage, Snapshot } from "../../src/contracts"

test("Document Check accepts local samples or picked files and has a packaged PDF worker", async () => {
  expectTypeOf<FileIntent>().toExtend<Intent>()
  expectTypeOf<FileView>().toExtend<Snapshot>()
  expectTypeOf<Parameters<ReadPage>[0]>().toEqualTypeOf<PageInput>()
  expectTypeOf<FileView["form"]["roll"]>().toEqualTypeOf<string>()
  const engine = await import("pdfjs-dist/legacy/build/pdf.mjs")
  const worker = await import("pdfjs-dist/legacy/build/pdf.worker.min.mjs?url")
  expect(engine.version).toBe("6.5.438")
  expect(worker.default).toMatch(/^\/.*pdf\.worker\.min\.mjs/)
})
