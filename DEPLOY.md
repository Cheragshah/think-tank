# Deploy Think Tank

The full app runs on **Render** with a Docker web service and a persistent disk. Vercel cannot run the full app because it has no persistent filesystem, cannot run the local `opencode` process, and cannot keep long council or deep-research jobs alive.

## Why Render

The room needs to:

- write `sessions/`, `build/`, the roster, brains, agents, and avatars
- spawn `opencode run` for council chat and deep research
- keep an SSE stream open while a council is running
- survive a deploy without losing the seats and councils

Render's Docker service plus a disk provides all four. A small VPS works the same way. Vercel is suitable only for a read-only viewer that ships prebuilt session data.

## Deploy from this repo

The repo includes `render.yaml`, `Dockerfile`, and `scripts/render-boot.sh`.

1. Push the repo to GitHub (the public repo is `Cheragshah/think-tank`).
2. In Render, choose **New > Blueprint** and connect the repository.
3. Render reads `render.yaml` and creates:
   - a Docker web service named `think-tank`
   - a 5 GB disk mounted at `/data`
   - a health check at `/healthz`
4. When prompted, set:
   - **APP_PASSWORD**: the shared password for the site
   - **OPENROUTER_API_KEY**: your OpenRouter key, used for the default model (DeepSeek V4 Pro through OpenRouter)
   - **KIE_AI_API_KEY**: optional, for the cartoon portrait pipeline
5. Deploy. Open the Render URL. The browser asks for:
   - username: `think-tank` (or your `APP_USER`)
   - password: your `APP_PASSWORD`

The app listens on Render's `PORT` and `0.0.0.0`. The boot script moves mutable data to `/data` and seeds it from the image on first boot. Later deploys keep the disk data.

## Environment variables

| Variable | Purpose |
|---|---|
| `APP_PASSWORD` | Shared password. Leave blank locally. **Required on Render**: the app refuses to start there without it, so nobody can spend your AI credits. |
| `APP_USER` | Basic Auth username, default `think-tank`. |
| `LEADER_MODEL` | Model for background deep research, default on Render `openrouter/deepseek/deepseek-v4-pro`. |
| `CHAT_MODEL` | Optional. Model for the Chair chat when none is picked in the room. Falls back to `LEADER_MODEL`. |
| `OPENROUTER_API_KEY` | OpenRouter key; the default model on Render goes through OpenRouter. To use a DeepSeek key directly, set `DEEPSEEK_API_KEY` and `LEADER_MODEL=deepseek/deepseek-v4-pro` instead. |
| `KIE_AI_API_KEY` | Optional, for the cartoon portrait pipeline. |
| `DATA_DIR` | Disk mount, default `/data` in the Docker image. |
| `COUNCIL_RUNNER` | `opencode` (default when the CLI exists), `viewer`, or `api`. |

The chat model list comes from `opencode models`. Add another provider key (for example `OPENAI_API_KEY` or `ANTHROPIC_API_KEY`) in the Render dashboard if you want those models in the picker, and change `LEADER_MODEL` to match.

## Plans

`render.yaml` uses Render's **Starter** plan so the disk is available. The app, the OpenCode CLI, Python, and image processing can be tight in 512 MB. If a deep-research build is killed for memory, switch the service to **Standard**.

Deep research runs inside the web service. Keep the service awake; a sleeping instance cannot finish a build.

## Local development

```bash
npm run opencode:sync
npm start
```

Optional local password:

```bash
APP_PASSWORD=your-password npm start
```

## Data and resets

Everything mutable lives on `/data`:

- `sessions/`
- `build/`
- `brains/`
- `agents/` and `opencode-agents/`
- `roster.json`
- `seats.md`
- `portraits/`

The image seeds this data on first boot. If you add new core seats or portraits to a later image, an existing disk will not merge them automatically. Delete the disk (or copy the new files into it) to reseed.

## Vercel (read-only viewer)

Vercel runs the room as a **viewer**: every seat with its cartoon portraits, plus the example councils that ship in `sessions/`, replaying exactly as they do locally. Chat, adding a leader, and deep research are disabled, because Vercel functions have no writable disk and no `opencode` process.

You do not need a Vercel CLI or a build server. The repo already contains:

- `vercel.json`: static output from `public/`, with `/api/*` and `/healthz` rewired to one function
- `api/index.mjs`: the read-only API (seats, sessions, usage, health)
- `scripts/vercel-build.mjs`: copies `app/public` to `public/`, then bakes the roster, portraits, and example sessions into `api/_data/` at build time

### One-time setup

1. The code is already on GitHub at `https://github.com/Cheragshah/think-tank`. If you fork or copy it, push to your own repo first.
2. Go to [vercel.com/new](https://vercel.com/new) and sign in with GitHub.
3. Click **Import** beside the `think-tank` repo. (If it is not listed, click **Adjust GitHub App Permissions** and grant access.)
4. On the configure screen, leave everything at the defaults. `vercel.json` supplies the build step (`npm run vercel:build`) and the output directory (`public`), so there is nothing to type:
   - Framework Preset: **Other**
   - Root Directory: leave as is
   - Environment Variables: none required
5. Click **Deploy**. The first build takes about a minute.
6. Open the `https://<project>.vercel.app` URL. The newest example council starts playing; **Past sessions** lists the rest.

Every push to `main` redeploys automatically.

### What works and what does not

| Works on Vercel | Needs the full app (Render or local) |
|---|---|
| The room, all 19 seats, cartoon portraits | Chat with the Chair |
| Replaying saved councils, PDF download | Starting a new council |
| Leaders list and each seat's board | Adding a leader by name / deep research |
| `/healthz` | Session saving, live streaming |

The page shows a **Read-only room** bar so visitors know why the chat button is absent.

### Password protection

Vercel serves `app/public` from its CDN, so an app-level Basic Auth gate cannot cover the static files. If the demo should not be public, use Vercel's **Deployment Protection** (Project → Settings → Deployment Protection) or keep the repo private.

### Preview locally before deploying

```bash
npm run vercel:build
COUNCIL_RUNNER=viewer npm start
```

Open http://localhost:4730. That is the same view Vercel serves, without the serverless layer.

