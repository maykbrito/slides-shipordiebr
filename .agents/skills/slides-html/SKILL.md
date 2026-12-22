---
name: slides-html
description: Use when creating, editing, rebranding or reviewing a slide deck or talk in HTML, in the format of this repository (one HTML file, arrow keys, staggered entrances). Triggers on "slides", "deck", "palestra", "apresentação".
---

# HTML slides

One HTML file per deck: no build, no libraries. The brand changes for each event. The layouts, motion and navigation do not.

| File | Use |
|---|---|
| `template.html` | Starting point: neutral brand, one slide of each layout |
| `check.js` | Checks layout, images and navigation at six screen sizes |
| `../../../public/index.html` | Finished example (pixel art, 23 slides) |

## 1. Understand the talk

Ask only for what you were not told, one question at a time. If the user already approved the list of slides, go to step 3.

1. Who is in the audience, and what should they do when they leave?
2. How long is the talk, and how much of it is questions?
3. What really happened? Look for dates, numbers, quotes, mistakes, screenshots.
4. Which brand: colors, fonts, logo, art? If it belongs to someone else, does the user have permission to use it?
5. What must stay out? The deck may become public.

Never invent a number, quote or result. If one is missing, ask or cut the slide.

## 2. Write the text first

Agree on the list of slides before writing HTML. Around 2 minutes per slide is a good start.

- One idea per slide. The slide shows it, the speaker explains it.
- Order: something concrete that happened, the problem, what was done, the result (including what went wrong), what the audience can do, one request at the end.
- Write how the speaker talks. Ask for a text or transcript of theirs and follow it.
- Use the fact, not a moral. "Ignorei 8 dos 15" works. "Qualidade é saber dizer não" does not.
- Avoid paired slogans ("X muda, Y fica"), hype and corporate words.
- Explain a technical term only if this audience needs it.

Limits per slide:

| Layout | Limit |
|---|---|
| Title, end | 1 title, 2 short lines |
| Quote | 25 words, plus the source |
| Cards (`.cols` > `.px`) | 4 cards, 1 title and 1 sentence each |
| Steps (`.steps`) | 5 steps, up to 8 words each |
| List (`ol`, `ul`) | 4 items, 1 line each on a wide screen |

If it does not fit, split the slide. Do not shrink the font.

## 3. Build

1. Copy `template.html` to the deck's `index.html`. Put images in `assets/` and fonts in `fonts/`, beside it.
2. Set `lang`, `<title>` and the text of the interface (`aria-label`, copy button).
3. Edit the `BRAND` block. The names `--gold`, `--mint` and `--red` are roles: main accent, positive, negative. Any color can go in them. If the brand has fewer colors, repeat the main accent and let the text carry the difference.
4. Download the fonts as `.woff2`, so the deck works offline. If the brand uses system fonts, just name them in `--font` and `--font-accent`.
5. Copy the layouts you need and delete the others.
6. Leave the `ENGINE` block and the script alone, unless the user asks for a new behavior.

Backgrounds: add `stars`, `title` or `end` to the section and put `<div class="art"></div>` first. Art must not sit behind text without a gradient over it. Use it for openings, quotes and pauses, and keep plain backgrounds for cards and lists.

## 4. Motion

It already works for anything inside `.slide-content`. Do not add classes or delays by hand.

| What | How |
|---|---|
| Slide change | 0.5s cross-fade |
| Blocks | Rise 28px and fade in, in reading order: first at 120ms, then 90ms apart |
| Cards, steps, list items | Enter one by one, in the same sequence |
| Going back | Faster: 0.35s, with 40% of the delay |
| `.big` numbers | Pop after their block enters |
| `.ico` icons (inside cards) | Small hop after their block enters |
| Background art | Very slow drift, 9 to 18s |
| Reduced motion setting | Movement off, only a short fade |

`--step-big` and `--step-ico` set the character: `steps()` for pixel art, `var(--ease)` for a smooth brand.

Do not add spins, bounces on text, typing effects, or motion that makes the audience wait.

## 5. Check

Serve the folder (`python3 -m http.server` inside it), open the deck, and run the whole `check.js` in the page. It must return `ok: true`. Any browser tool with an `evaluate()` works (Playwright, a browser MCP). If you have none, ask the user to paste the file in the browser console, and say clearly that the check has not been run.

Then:

- Take a screenshot of **every** slide and look at it. The check does not see bad contrast, text over art or an ugly line break.
- Contrast: at least 4.5:1 for normal text, 3:1 for large text (24px and up). Check each accent color against `--bg` and `--panel`, because the small labels (`.k`) use them.
- Go through the deck once with the arrow keys, with motion on.
- Test the copy button, if there is one.
- Read all the text again, looking for private data and for claims the user did not confirm.

Report what you ran and what you did not.
