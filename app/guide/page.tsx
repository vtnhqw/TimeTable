import "./guide.css";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, BookOpen, Star } from "lucide-react";
import { GuideCode } from "@/components/GuideCode";
import { GuidePlatform } from "@/components/GuidePlatform";
import { GuideSetup } from "@/components/GuideSetup";
export const metadata: Metadata = {
  title: "Guide · Timetable Wallpaper",
  description:
    "Make a timetable wallpaper, run your own copy, and configure your Gemini API key.",
};
const repo = "https://github.com/vtnhqw/TimeTable";
export default function GuidePage() {
  return (
    <main className="guide-page">
      <div className="guide-toolbar">
        <Link className="guide-back" href="/">
          <ArrowLeft size={16} /> Back to studio
        </Link>
        <a href={repo} className="button secondary guide-star">
          <Star size={16} aria-hidden="true" /> Star on GitHub
        </a>
      </div>
      <header className="guide-intro">
        <BookOpen size={28} />
        <p className="guide-eyebrow">TIMETABLE GUIDE</p>
        <h1>Your schedule, on your lock screen.</h1>
        <p>
          A quick walkthrough for making a wallpaper and running your own copy
          with a Gemini API key.
        </p>
      </header>
      <nav className="guide-paths" aria-label="Choose your starting point">
        <a href="#using">
          <strong>Make a wallpaper →</strong>
          <span>Upload, review and download. No setup needed.</span>
        </a>
        <a href="#setup">
          <strong>Set up your own copy →</strong>
          <span>Set up your own copy in three steps.</span>
        </a>
      </nav>
      <section id="using">
        <h2>Make your first wallpaper</h2>
        <ol>
          <li>
            <strong>Upload your timetable.</strong> Use a clear image, or start
            with the sample schedule or manual entry.
          </li>
          <li>
            <strong>Review the classes.</strong> Compare days, times and rooms
            with the original. AI can make mistakes; edit, add or delete classes
            as needed.
          </li>
          <li>
            <strong>Make it yours.</strong> Choose your device, wallpaper theme,
            colors and label style. Short names or initials help crowded
            schedules.
          </li>
          <li>
            <strong>Download the PNG.</strong> Save it to Photos and set it as
            your lock screen. The preview clock is not included in the image.
          </li>
        </ol>
        <aside>
          Manual entry, the sample schedule, customization and export work
          without an API key. AI is only used to read your uploaded timetable.
        </aside>
        <p>
          The header theme changes the website appearance. Your wallpaper theme
          is a separate choice under customization or Adjust wallpaper.
        </p>
      </section>
      <GuideSetup>
        <p className="guide-checklist">
          1. Download project → 2. Add Gemini key → 3. Start app
        </p>
        <p>
          On the hosted website, image reading uses the owner’s configured
          service. To use your own key, run your own copy. There is no key-entry
          box on the public website.
        </p>
        <p>
          <strong>Fork</strong> means making your own copy on GitHub.{" "}
          <strong>Clone</strong> means downloading the code onto your computer.
          Forking is optional for local use; it is useful if you want to publish
          changes or deploy your own copy.
        </p>
        <p>
          Install{" "}
          <a href="https://nodejs.org/en/download">Node.js 22.6 or newer</a> and{" "}
          <a href="https://git-scm.com/downloads">Git</a>, then open Terminal or
          PowerShell.
        </p>
        <h3>1. Download the project</h3>
        <GuideCode>{`git clone https://github.com/vtnhqw/TimeTable.git
cd TimeTable
npm install`}</GuideCode>
        <p>
          If you forked first, replace <code>vtnhqw</code> with your GitHub
          username in the clone URL.
        </p>
        <h3 id="api">2. Add your Gemini key</h3>
        <p>
          Duplicate <code>.env.example</code> in the project folder and name the
          copy <code>.env.local</code>:
        </p>
        <GuidePlatform />
        <p>
          Gemini is the supported provider today. OpenAI, Claude and other
          provider keys are not interchangeable with a Gemini key.
        </p>
        <ol>
          <li>
            Open{" "}
            <a href="https://aistudio.google.com/api-keys">Google AI Studio</a>{" "}
            and create an API key for your project.
          </li>
          <li>
            Open <code>.env.local</code> in your editor and fill in{" "}
            <code>GEMINI_API_KEY</code>. Keep the key private.
          </li>
          <li>Save the file and restart the development server.</li>
        </ol>
        <GuideCode>{`GEMINI_API_KEY=your_real_key_here
GEMINI_MODEL=gemini-3.5-flash-lite`}</GuideCode>
        <p>
          The model must accept images and structured JSON. Check{" "}
          <a href="https://ai.google.dev/gemini-api/docs/models">
            available Gemini models
          </a>{" "}
          and your project’s access before changing it. Quotas and billing
          depend on the model and project; a free tier is not unlimited.
        </p>
        <aside>
          Keep your key server-side. Never add NEXT_PUBLIC_ to its name, commit
          .env.local, or paste a real key into issues, screenshots or the
          README.
        </aside>
        <h3>3. Start the app</h3>
        <GuideCode>{`npm run dev`}</GuideCode>
        <p>
          Open <a href="http://localhost:3000">localhost:3000</a>. Keep the
          terminal running; Ctrl+C stops it. You can leave the key empty to try
          manual entry. Restart after changing your key.
        </p>
      </GuideSetup>
      <details className="guide-advanced">
        <summary>Deploying your copy</summary>
        <p>
          Use a host that runs a Next.js Node server. Add GEMINI_API_KEY and
          GEMINI_MODEL in the host’s server environment settings, then deploy or
          redeploy. Do not upload .env.local or use a static-only export.
        </p>
        <GuideCode>{`npm run build
npm start`}</GuideCode>
        <p>
          For a public deployment, configure authentication or rate limits with
          your host to control use of your API quota. Same-origin upload checks
          are not authentication.
        </p>
      </details>
      <details className="guide-advanced" id="privacy">
        <summary>What happens to your data?</summary>
        <p>
          The browser prepares the image, your app’s server sends it to Google
          Gemini, and the returned classes are validated before review. This app
          does not persist uploaded images on its server. Google’s processing is
          subject to its current{" "}
          <a href="https://ai.google.dev/gemini-api/terms">API terms</a>.
        </p>
        <p>
          Schedules and style choices are saved in this browser, with temporary
          session storage as a fallback. The original image stays in memory.
          Start over clears the saved schedule and resets styles. The Guide
          opens in this tab. Back to studio restores your saved classes and
          settings; the original image may need to be uploaded again.
        </p>
      </details>
      <details className="guide-advanced" id="help">
        <summary>Quick troubleshooting</summary>
        <dl>
          <dt>Image reading is unavailable</dt>
          <dd>
            For your own copy, check the key in .env.local and restart the
            server. On the hosted app, retry later or enter classes manually.
          </dd>
          <dt>The key or model is rejected</dt>
          <dd>
            Check the key’s project permissions, the exact model ID and model
            access in AI Studio. Do not share the key when asking for help.
          </dd>
          <dt>Quota or billing limit reached</dt>
          <dd>
            Check your project’s usage and billing in AI Studio. Wait for the
            quota to reset or use manual entry.
          </dd>
          <dt>The timetable was read incorrectly</dt>
          <dd>
            Use a sharper image with the whole timetable and time labels
            visible. Review and correct the extracted classes.
          </dd>
          <dt>Labels are shortened</dt>
          <dd>
            Choose Short or Initials, reduce text size, or open Full schedule
            details to read the complete names and rooms.
          </dd>
        </dl>
      </details>
    </main>
  );
}
