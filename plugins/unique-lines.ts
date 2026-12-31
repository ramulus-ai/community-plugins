import { defineAction, schema } from "ramulus";

export const meta = { title: "Unique Lines", uses: [] } as const;

export const dedupe = defineAction({
  id: "dedupe",
  uses: [],
  input: schema.string(),
  output: schema.string(),
  run(_ctx, text) {
    const lines = new Set<string>();
    for (const line of text.split(/\r\n?|\n/)) {
      const item = line.trim();
      if (item) lines.add(item);
    }
    return [...lines].join("\n");
  },
});
