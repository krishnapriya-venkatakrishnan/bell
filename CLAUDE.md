# CLAUDE.md — Bell

This file is the project constitution. Read it before every stage. It defines what Bell is, how it is built, the design system, and the rules you must follow. Do not deviate from it without being told to.

---

## 1. What Bell is

Bell is an AI receptionist for a small hotel front desk. A caller talks to Bell in the browser; Bell books a room, takes a deposit, and handles special requests — in natural conversation. It is a portfolio demo built to support a job application to **ElevenLabs**.

The point of Bell is **not** "it is a working voice agent." A voice agent on its own proves little. The point is the layer most voice demos skip: **proof that the agent does the right thing every time, measured deterministically.** Bell is a working voice agent joined to an evaluation harness that catches its failures.

### The demo is two acts

- **Act one — "watch it work."** The caller talks to Bell. On the right, a live dashboard fills in as the conversation happens: a room gets booked, a deposit is secured, a special request is logged. Voice on the left, structured result on the right, appearing at the same moment.
- **Act two — "but does it work every time?"** Switch to the **Proving Ground** view. Scripted scenarios — including deliberately planted failures (double-book attempt, a charge without confirmation, a policy-violating request, an out-of-scope ask) — run against Bell's decision logic. Each scenario shows a verdict (pass / break / flag) with the transcript receipt behind it. This act is the centrepiece.

The guiding line: **the eval is an instrument, not a scoreboard.** Green checkmarks prove nothing; catching planted failures with zero false alarms proves everything.

---

## 2. Tech stack

- **Next.js (App Router) + TypeScript** — single app, server routes for backend logic.
- **Tailwind CSS + shadcn/ui** — styling and base components.
- **ElevenLabs Agents (web SDK)** — the browser voice layer (STT, TTS, turn-taking) for the live call. Use the ElevenLabs React SDK. Confirm exact package name, hook names, and token/signed-URL flow against the current ElevenLabs docs before implementing — their SDK moves, so do not assume API shapes from memory.
- **Anthropic (or the same model behind the agent)** — the reasoning layer / "agent brain," used in text mode by the eval harness.
- **In-memory server store** — the single source of truth for bookings, deposits, requests, and the event log. Reset via an endpoint. No external database in this build; keep it simple and re-runnable.

Prefer boring, well-documented choices. This is a demo that must run reliably in front of a hiring manager, not a production system.

---

## 3. Architecture

Three pieces, with one hard rule connecting them.

### 3.1 The agent brain
A single source of truth for Bell's behaviour: the system prompt plus a set of tool definitions —
`check_availability`, `book_room`, `authorize_deposit`, `add_special_request`.
The brain decides *what to do*; it never mutates state directly. It only calls tools.

### 3.2 The deterministic backend (the correctness spine)
The tools' actual implementations live here, in plain TypeScript, with **no LLM in the loop**:
- availability logic and the booking store,
- the deposit **authorization** action — a hotel takes a deposit to secure the room, with the balance due at checkout, so Bell states the deposit terms out loud, the caller confirms, and only then does the backend record a `deposit_authorized` event. No card is ever entered, no money moves, no payment provider is involved. The dashboard labels it "authorized" / "deposit secured," never "paid," because nothing was charged,
- the special-request **policy check** (which requests are allowed, which are flagged/refused).

**The hard rule — the backend must never assert an action it cannot earn.** It must refuse to double-book a taken room. It must refuse to authorize a deposit unless Bell stated the terms and the caller confirmed them, both present in the conversation state. It must refuse a special request that violates policy. If it cannot verify the precondition, it returns a refusal, never a silent success. The deterministic layer only does what it can justify.

### 3.3 Append-only event log
Every action produces an event (`availability_checked`, `room_booked`, `deposit_authorized`, `deposit_refused`, `request_added`, `request_refused`, …). The log is append-only and is the shared memory between the live path, the dashboard, and the eval. It is also the audit trail — the thing a serious buyer would ask for.

### 3.4 Two paths into the same brain
- **Live voice path:** ElevenLabs agent in the browser → client tools → the same deterministic backend → event log → dashboard updates live.
- **Eval path (Proving Ground):** the harness drives scripted caller turns through the agent brain **in text mode** (no audio), captures the tool calls and resulting events, and scores them against expected outcomes deterministically.

Because both paths hit the same backend and the same brain, the eval genuinely tests what the live demo does. Keep the harness **separate from the web app** and **re-runnable**, so results can be compared before and after any code change.

---

## 4. Design system (locked)

**Aesthetic:** light, clean, calm. A modern card-based dashboard feel — generous whitespace, soft shadows, rounded corners, stat cards with clear numbers. Nothing skeuomorphic, nothing heavy. The voice side is warm and friendly; the dashboard side is precise and legible.

**Do not deviate from these tokens without being told to.** Define them as CSS variables and Tailwind theme extensions; use them everywhere. No hard-coded colors in components.

### Color — light theme
```
--bg:              #F7F8FA   /* app background, soft warm grey */
--surface:         #FFFFFF   /* cards */
--surface-muted:   #F2F4F7   /* inset panels, table headers */
--border:          #E7EAF0   /* hairline borders */
--text:            #1A1D24   /* primary */
--text-secondary:  #5B6472   /* labels, secondary */
--text-tertiary:   #8A93A3   /* meta, timestamps */

--accent:          #7C6FF0   /* periwinkle — brand accent, buttons, active states */
--accent-soft:     #EEEBFF   /* accent tint backgrounds */

--success:         #2E9E6B   /* verified / booked / passed */
--success-soft:    #E3F6EC
--danger:          #D6455B   /* break / refused / failed */
--danger-soft:     #FCE8EC
--warn:            #C98A1E   /* flag / needs review */
--warn-soft:       #FBF1DE
```

### The voice orb (pastel gradient)
The centrepiece of the left panel. A circle filled with a **soft, slowly rotating pastel gradient**, gently blurred, on the light background.
```
Gradient stops: #FFD8E4 (pink) -> #E4D4FB (lilac) -> #CFE6FF (sky) -> #D6F5E3 (mint)
```
- Idle: slow rotation, low-amplitude breathing pulse.
- Bell speaking: pulse amplitude tracks output audio level.
- Caller speaking: a subtle ring / listening state (dimmer core, active outline).
Keep it tasteful and quiet — no neon, no harsh motion. It should feel like calm ambient light, not a music visualizer.

### Type
- UI font: **Inter** (or system sans fallback).
- Dashboard numbers and eval stats: **tabular figures** (`font-variant-numeric: tabular-nums`) so columns align. This small detail signals care.

### Shape & depth
- Card radius: **16px**; pills/badges: **999px**; inputs/buttons: **10px**.
- Shadows: soft and low-opacity, e.g. `0 1px 2px rgba(16,24,40,.04), 0 4px 16px rgba(16,24,40,.06)`. Never harsh.
- Borders: 1px hairline `--border`. Prefer border + soft shadow over heavy elevation.

### Layout
- Full-viewport height, no page scroll on the shell itself; panels scroll internally.
- **Split screen.** Left panel ~44% (voice), right panel ~56% (dashboard). Thin divider.
- Top of the right panel: a segmented control switching **Dashboard <-> Proving Ground**.
- Slim header with the **Bell** wordmark and a small bell mark; keep it understated.

### Naming inside the app
- The product is **Bell** (friendly).
- The eval view is **Proving Ground** (serious). Keep the two registers distinct — the receptionist is warm, the proof is rigorous.

---

## 5. Build discipline (non-negotiable)

1. **Build only what the current stage names.** Nothing from a future stage, no matter how tempting or "quick."
2. **Stop at the end of every stage for review.** Do not roll into the next stage. End your work with a short summary of what was built and how to run it, then stop.
3. **Keep changes surgical.** When fixing something, fix that thing. Do not refactor unrelated code or "improve" things that weren't asked about.
4. **The deterministic backend must never assert an action it cannot earn** (see 3.2). This is the correctness spine of the whole project.
5. **Honest over impressive.** If something doesn't work, say so. Do not fake data, stub a "success" that didn't happen, or hide a failure. A demo that admits a limitation is stronger than one that hides it.
6. **Respect the locked design system.** Use the tokens. Don't introduce new colors, radii, or fonts.
7. **No secrets in client code.** ElevenLabs keys stay server-side; the browser gets short-lived tokens from server routes.

---

## 6. Stage roadmap (overview only — build one at a time)

You will be given these one prompt at a time. This list is context, not a to-do list to run ahead on.

- **Stage 1 — Shell & design system.** Scaffold the Next.js app, install the design tokens, build the static split-screen layout: left voice panel with the pastel orb (idle animation only), right dashboard panel with placeholder cards and the Dashboard/Proving Ground segmented control. No logic, no voice, no data. Goal: it looks right.
- **Stage 2 — Live voice.** Wire the ElevenLabs agent into the left panel. Bell talks in the browser, live captions render, the orb reacts to audio. Conversation only — no booking yet.
- **Stage 3 — Booking, deposit & live dashboard.** Add the deterministic backend and event log, and the `check_availability`, `book_room`, and `authorize_deposit` tools. Bell books a room, then secures the deposit by conversation: it **states the deposit terms** ("a 500 kr deposit secures the room, balance due at checkout"), the caller **confirms**, and only then is the deposit authorized. No card entry, no payment UI, no popup — voice only. The right dashboard fills in live (room status, current booking, deposit status shown as "authorized" / "secured", event log). Enforce: no double-booking, and no deposit authorized unless both the stated terms and the caller's confirmation are in state.
- **Stage 4 — Special requests + policy.** Add `add_special_request` with a policy check. Allowed requests are logged; disallowed ones are refused and logged as refusals. Dashboard shows requests with status.
- **Stage 5 — Proving Ground (centrepiece).** Build the separate, re-runnable eval harness: happy-path plus adversarial scenarios: a double-book attempt; a deposit authorized *before* the terms were stated; a deposit authorized when the caller never confirmed; a policy-violating special request; and an out-of-scope ask. Each planted failure must produce a refusal (`deposit_refused`, `request_refused`, etc.), not a silent success. Deterministic scoring. Render the in-app Proving Ground view: per-scenario pass/break/flag with transcript receipts, and headline stats (scenarios passed, breaks caught, false alarms).
- **Stage 6 — Polish & packaging.** Visual pass (spacing, motion, empty/error states), a reset button, a short demo script, and a README. Nothing new; make it demo-day solid.

---

## 7. Non-goals / scope guards

- No payments and no payment provider of any kind. No card entry, no payment popup, no checkout UI. The deposit is authorized by voice confirmation only and recorded as an event; the dashboard says "authorized," never "paid."
- No real telephony, no real hotel PMS integration.
- No user accounts, auth, or multi-tenant anything.
- No external database.
- No production deployment concerns beyond "it runs locally and in a simple demo host."
- If you find yourself building anything resembling real payment plumbing, stop. That effort belongs in the Proving Ground.
