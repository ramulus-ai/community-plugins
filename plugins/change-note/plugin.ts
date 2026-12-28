import { defineAction, schema } from "ramulus";
import { prefix } from "./helper.ts";

export const meta = { title: "Change Note", uses: [] } as const;

export const note = defineAction({
  id: "note",
  uses: [],
  input: schema.string(),
  output: schema.string(),
  run(_ctx, value) {
    return prefix(value.trim().slice(0, 256));
  },
});
