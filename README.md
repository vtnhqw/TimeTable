# Timetable Wallpaper

Turn a timetable image into an editable schedule and a phone wallpaper. Review classes, customize colors and labels, preview your device, and download a PNG.

**Found this useful? [Give TimeTable a ⭐ on GitHub](https://github.com/vtnhqw/TimeTable).**

## Using the app

1. Upload a clear timetable image, try the sample, or enter classes manually.
2. Check every day, time, subject and room. AI can misread images; correct missing or incorrect classes.
3. Choose your device, wallpaper colors, theme and labels.
4. Download the PNG, save to Photos and set it as your lock screen. The preview clock is not part of the exported image.

The header’s **Guide** button opens `/guide` in the same tab. Back to studio restores saved classes and settings; the original image may need to be uploaded again. Website light/dark mode is separate from the exported wallpaper theme. Change the latter in customization or **Adjust wallpaper**.

**No API key is needed for manual entry, samples, customization or PNG export.** Gemini is used only for image reading.

## Run your own copy

Install [Node.js](https://nodejs.org/en/download) 22.6 or newer and [Git](https://git-scm.com/downloads).

A **fork** is your own GitHub copy. A **clone** downloads the code onto your computer. You can clone this repository directly for local use. Fork first if you want your own repository for changes or deployment, then replace `vtnhqw` below with your username.

```sh
git clone https://github.com/vtnhqw/TimeTable.git
cd TimeTable
npm install
```

Duplicate `.env.example` as `.env.local` in the project root:

```sh
# macOS / Linux
cp .env.example .env.local
```

```powershell
# Windows PowerShell
Copy-Item .env.example .env.local
```

Add your key using the instructions below, or leave it empty for manual entry. Start the app:

```sh
npm run dev
```

Open [localhost:3000](http://localhost:3000). Keep the terminal running; Ctrl+C stops it.

## Gemini API setup

Gemini is currently the only supported provider. An OpenAI, Claude or other provider key cannot be substituted. On a hosted copy, image extraction uses that deployment’s key. To use your own key, run or deploy your own copy; the public interface has no API-key input.

1. Create a key in [Google AI Studio](https://aistudio.google.com/api-keys).
2. Edit `.env.local`:

```dotenv
GEMINI_API_KEY=your_real_key_here
GEMINI_MODEL=gemini-3.5-flash-lite
```

3. Save and restart the development server.

Use an image-capable model supporting structured JSON. Check [available models](https://ai.google.dev/gemini-api/docs/models), access, quotas and billing for your project. Free-tier availability and limits vary; do not assume unlimited use.

Keep the key server-only. Never prefix it with `NEXT_PUBLIC_`, commit `.env.local`, or include a key in screenshots or issues. `.env.local` is ignored by Git; `.env.example` is the shareable blank template. See [Google’s API key guidance](https://ai.google.dev/gemini-api/docs/api-key).

## Deploy your copy

Use a host supporting a Next.js Node server, not a static-only export. Configure `GEMINI_API_KEY` and `GEMINI_MODEL` in the host’s server environment settings, then deploy or redeploy. Do not upload `.env.local`.

```sh
npm run build
npm start
```

For a public deployment, configure host-level authentication or rate limits to control API quota usage. Same-origin checks are not authentication.

## How it works and privacy

The browser validates and prepares the uploaded image as JPEG (up to 4096 pixels per side and 6 million pixels). It sends the image to `/api/extract`; the server calls Gemini, validates returned classes and removes exact duplicates. Invalid sessions produce warnings. Review the results against the original image.

PNG, JPEG, WebP, AVIF, GIF and BMP uploads up to 20 MB are accepted when the browser can decode them. Animated images use one frame. Convert HEIC or PDF to an image first.

The app does not persist uploaded images on the server or log API keys. Images are sent to Google; consult its current [API terms](https://ai.google.dev/gemini-api/terms) for processing and data use. Classes and style choices are stored in this browser’s localStorage, with sessionStorage fallback. The original image stays in memory. Start over clears the saved schedule and resets styles.

## Troubleshooting

| Problem | What to check |
| --- | --- |
| Image reading unavailable | Check `.env.local`, key permissions and model access, then restart. Hosted users can retry later or enter classes manually. |
| Invalid key or unavailable model | Verify the key’s project, exact model ID and access in AI Studio. Never share the key when requesting help. |
| Quota or billing limit | Check usage and billing in AI Studio. Wait for the quota reset or use manual entry. |
| Incorrect extraction | Upload a sharper image including all timetable boundaries and time labels; edit the results. |
| Shortened labels | Choose Short or Initials, reduce text size, or open Full schedule details. |
| Lost original image after refresh | The image is kept in memory; upload it again. Saved classes and styles can still be restored. |

## Development and checks

```sh
npm run lint
npm test
npm run build
```

For browser checks, run the development server at `http://127.0.0.1:3000`, then:

```sh
npx playwright install chromium --only-shell
npm run test:ui
```

API tests mock Gemini responses while exercising validation, upload handling, errors and key handling. They do not prove live model accuracy or account access. A live check requires your configured key and may use quota.

Key files:

- `app/guide/page.tsx`: user and self-hosting guide.
- `app/api/extract/route.ts`: extraction endpoint.
- `lib/extraction/server.ts`: Gemini requests and validated results.
- `lib/extraction/client.ts`: image preparation and uploads.
- `components/`: upload, review, customization and preview UI.
- `lib/schema.ts`, `lib/storage.ts`, `lib/render.ts`: validation, saved schedules and wallpaper rendering.
