# Ramulus Community Plugins

This repository contains open-source Ramulus plugins. Each entry is reviewed and published as a deterministic static registry by the protected workflow.

## Layout

- `plugins/<id>.ts` is a small single-file action.
- `plugins/<id>/plugin.ts` is the entry point for a multi-file project.
- `catalog.json` carries the license, attribution and short summary for each entry.

The validator compiles TypeScript with the pinned Ramulus toolchain. It does not install author dependencies or execute author code during publication.
