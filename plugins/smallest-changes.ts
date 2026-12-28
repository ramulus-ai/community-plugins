import { defineAction, schema } from "ramulus";

export const meta = { title: "Smallest Changes", uses: [] } as const;

export const echo = defineAction({
  id: "echo",
  uses: [],
  input: schema.string(),
  output: schema.string(),
  run(_ctx, value) {
    return value.trim().slice(0, 256);
  },
});
