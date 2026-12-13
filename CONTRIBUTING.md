# Contributing

Hardware AI Skills lists agent skills for mechanical, electrical, manufacturing, and simulation work. Quality matters more than a long list.

## In-house skills

In-house skills are written by Deepak / meche.ai.

1. Add a folder under `skills/<slug>/` with a `SKILL.md`. Leave the author’s wording as they wrote it.
2. Add a metadata entry to `data/skills.json`:
   - `origin`: `"in-house"`
   - `markdownPath`: `skills/<slug>/SKILL.md`
   - `tags`: one or more of PCB, Mechanical, FEA, CAD, Manufacturing, Embedded, Robotics, Simulation, Test, GD&T, Datasheets
   - `githubUrl`, `repoUrl`, `rawUrl`, `sourceDirUrl`
3. Run `npm run check && npm run build`.

The site does not scan the folder by itself. A folder without a catalog entry is invisible, and a catalog entry without a file fails the check.

## Community skills

1. Confirm the file exists. Open the GitHub page and the raw URL. Do not add a skill from memory.
2. Read the license in that repository. Vendor `SKILL.md` only when the license allows copying (MIT, Apache-2.0, BSD, CC0, or a similar permissive grant). Copy the file unchanged into `community/<slug>/SKILL.md`.
3. Credit the copyright holder named in the upstream license, the SPDX id, the file URL, and the raw URL in `data/skills.json` and `THIRD_PARTY_NOTICES.md`.
4. If the license forbids copying, or there is no license, do not vendor the file. Mention the link in an issue or pull request instead of adding a card.
5. Prefer a skill a hardware engineer would run on a real board, part, drawing, or study. Skip generic coding skills and unverified mirrors.

Companion scripts, CAD libraries, and reference notes stay upstream. The copy button ships `SKILL.md` only.

## This repository’s license

Do not add a `LICENSE` file for this repository. The owner decides that separately. Do not relicense third-party skills.

## Checks

```bash
npm install
npm run check
npm run build
```

`npm run check` fails if a catalog path is missing, a tag is unknown, or the FEA skill no longer starts with `# FEA skills (general), v1`.
