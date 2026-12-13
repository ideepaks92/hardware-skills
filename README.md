# Hardware AI Skills

A browsable library of AI agent skills for hardware engineers. Each skill is a `SKILL.md` file you can hand to Claude, ChatGPT, Cursor, or any other agent that reads markdown instructions.

The site is static. It is meant to be served at [skills.meche.ai](https://skills.meche.ai) and is maintained by [Deepak](https://github.com/ideepaks92) for [meche.ai](https://meche.ai).

## What is in the catalog

- **In-house skills** live in [`skills/`](skills). They are written by Deepak.
  - [PCB design review and release](skills/pcb-design-review-release/SKILL.md), also published at [ideepaks92/AI-PCB-Design-Skill](https://github.com/ideepaks92/AI-PCB-Design-Skill).
  - [FEA skills (general), v1](skills/fea/SKILL.md). The canonical repository is [ideepaks92/FEA-AI-Skill](https://github.com/ideepaks92/FEA-AI-Skill), where this same document is `README.md`.
- **Community skills** are unmodified `SKILL.md` copies under [`community/`](community), listed in [`data/skills.json`](data/skills.json). Authors and licenses are credited in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md). Scripts and reference files stay in the upstream repositories.

The site reads `data/skills.json` at build time, renders a card and a detail page for each entry, and bundles every `SKILL.md` into `/md/<slug>.md` so **Copy markdown** and **Download .md** work without calling GitHub. If the bundled file fails to load, the copy button falls back to the raw GitHub URL.

## Use a skill

1. Open the site and find a skill by search, discipline, or source (in-house or community).
2. **Copy markdown** places the full `SKILL.md` on the clipboard. **Download .md** saves that same file. **View on GitHub** opens the upstream file (for the FEA skill, the [FEA-AI-Skill](https://github.com/ideepaks92/FEA-AI-Skill) repository).
3. Give it to an agent:

| Tool | Where to put it |
| --- | --- |
| Claude Code | `.claude/skills/<name>/SKILL.md` in the project, or your user skills directory. Skills are discovered from `name` and `description` frontmatter. |
| claude.ai | Add the file to a Project, or paste it into the chat. |
| ChatGPT | Paste it into a Project’s instructions, a custom GPT’s instructions, or the start of a chat. ChatGPT does not load `SKILL.md` folders. |
| Cursor | `.cursor/skills/<name>/SKILL.md`, or your user skills directory. Open a new agent chat afterward. You can also attach the file. |

The in-house FEA skill has no YAML frontmatter. Paste it, or add a frontmatter block locally if the tool only lists skills that have one. Do not treat a skill as a substitute for engineering review.

If the skill tells the agent to run a script, clone the upstream repository. This catalog vendors `SKILL.md` only, except the PCB skill, whose `references/` and `examples/` are included under `skills/pcb-design-review-release/`.

## Add an in-house skill

1. Create `skills/<slug>/SKILL.md`. Keep the author’s text unchanged.
2. Add an object to the `skills` array in [`data/skills.json`](data/skills.json) with `origin` set to `"in-house"`, a `markdownPath`, tags from the discipline list, and GitHub URLs.
3. Run `npm run check && npm run build`.

Tags in use: PCB, Mechanical, FEA, CAD, Manufacturing, Embedded, Robotics, Simulation, Test, GD&T, Datasheets. Add a new tag in both `data/skills.json` and `src/lib/catalog.ts` if a skill needs one that is not listed.

## Add a community skill

Only add a file you have opened on GitHub. Record the exact blob URL and the raw URL. Read the license. MIT, Apache-2.0, BSD, and CC0 can be vendored: copy `SKILL.md` byte for byte into `community/<slug>/SKILL.md`, and add the copyright holder to `THIRD_PARTY_NOTICES.md`. If the license forbids copying, do not vendor the file. Link the repository from the README instead.

See [CONTRIBUTING.md](CONTRIBUTING.md).

## Develop

```bash
npm install
npm run check
npm run dev
```

The dev server prints a local URL. `npm run build` writes a static site to `dist/`. `npm run preview` serves that folder.

`npm run check` confirms every catalog entry has a real markdown file, known tags, and that `skills/fea/SKILL.md` still starts with the v1 heading.

## Deploy

No server, no adapter. The build output is `dist/`.

### Vercel

Import `ideepaks92/hardware-skills`. Framework preset **Astro**. Build command `npm run build`. Output directory `dist`. Then add the domain `skills.meche.ai`. At the DNS host, point `skills` at the Vercel target the dashboard shows (a CNAME to `cname.vercel-dns.com` for a subdomain).

### Cloudflare Pages

Create a Pages project from this repository. Build command `npm run build`. Build output directory `dist`. Set the custom domain to `skills.meche.ai`. If the `meche.ai` zone is already on Cloudflare, Pages can attach the hostname in the project. Otherwise add the CNAME Pages displays.

## License

This repository does not have a license yet. Deepak chooses that. Third-party skills keep their upstream licenses. See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
