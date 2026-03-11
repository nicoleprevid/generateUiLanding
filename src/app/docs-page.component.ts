import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

@Component({
  selector: 'app-docs-page',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="min-h-screen bg-[#f7f5f2] text-slate-900">
      <header class="border-b border-slate-200/70 bg-[#f7f5f2]/80 backdrop-blur">
        <nav class="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a class="text-sm font-semibold uppercase tracking-[0.2em] text-slate-800" routerLink="/">
            Generate UI
          </a>
          <div class="hidden items-center gap-6 text-sm text-slate-600 md:flex">
            <a class="transition hover:text-slate-900" routerLink="/">Home</a>
            <a class="transition hover:text-slate-900" routerLink="/plan/dev">Dev Plan</a>
            <a class="transition hover:text-slate-900" routerLink="/docs">Docs</a>
            <a class="transition hover:text-slate-900" href="https://github.com" target="_blank" rel="noreferrer">
              GitHub
            </a>
          </div>
          <a
            class="rounded-full border border-slate-300/70 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-900 shadow-sm transition hover:bg-slate-50"
            routerLink="/plan/dev"
          >
            Dev Plan
          </a>
        </nav>
      </header>

      <main class="mx-auto max-w-5xl px-6 py-12">
        <div [innerHTML]="docsHtml"></div>
      </main>
    </div>
  `
})
export class DocsPageComponent {
  private readonly sanitizer = inject(DomSanitizer);

  readonly docsHtml: SafeHtml = this.sanitizer.bypassSecurityTrustHtml(String.raw`
    <div class="mb-10 space-y-4">
      <p class="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Docs</p>
      <h1 class="text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">GenerateUI CLI</h1>
      <p class="text-lg text-slate-600">
        Generate CRUD screens (List, Create/Edit, Delete), typed API services, and routes from your
        OpenAPI spec with real Angular code you can own and evolve.
      </p>
      <p class="text-slate-600">
        Goal: stop rewriting repetitive CRUD and start with a functional, scalable UI foundation.
      </p>
    </div>

    <div class="mb-12 overflow-hidden rounded-3xl border border-slate-200 bg-white/80 shadow-xl shadow-slate-900/10">
      <div class="flex min-h-[240px] items-center justify-center bg-gradient-to-br from-slate-100 via-white to-slate-100">
        <img src="assets/image.png" alt="Example" class="max-h-64 w-auto object-contain" />
      </div>
    </div>

    <section class="space-y-6">
      <div class="space-y-3">
        <h2 class="text-2xl font-semibold text-slate-900">What GenerateUI Does</h2>
        <p class="text-slate-600">Given an <span class="font-semibold text-slate-900">openapi.yaml</span> (or <span class="font-semibold text-slate-900">.json</span>), GenerateUI can generate:</p>
        <ul class="list-disc space-y-2 pl-6 text-slate-600">
          <li><code class="rounded bg-slate-100 px-2 py-1 text-sm">screens.json</code> (detected screens/endpoints)</li>
          <li>one folder per feature/screen</li>
          <li>typed API services and DTOs</li>
          <li>plug-and-play routes</li>
          <li>basic CRUD UI (list + form + delete confirmation)</li>
          <li>UI states (loading / empty / error)</li>
        </ul>
        <p class="text-slate-600">GenerateUI is code generation, not runtime rendering.</p>
      </div>

      <div class="space-y-3">
        <h2 class="text-2xl font-semibold text-slate-900">Before You Start (Quick Checklist)</h2>
        <ul class="list-disc space-y-2 pl-6 text-slate-600">
          <li>Node.js (LTS recommended)</li>
          <li>A valid OpenAPI v3.x file</li>
          <li>An Angular project (for Angular generation) &gt; v.15</li>
          <li>Optional: a design system (Material, PrimeNG, internal DS)</li>
        </ul>
        <div class="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          <p class="font-semibold">Important:</p>
          <ul class="list-disc space-y-1 pl-5">
            <li>Incomplete OpenAPI specs (missing schemas, responses, or types) may limit what can be generated.</li>
            <li>Some public APIs require query params (e.g. <code class="rounded bg-amber-100 px-1 py-0.5">fields=...</code>).</li>
          </ul>
        </div>
      </div>

      <div class="space-y-4">
        <h2 class="text-2xl font-semibold text-slate-900">Installation</h2>
        <div class="grid gap-4 md:grid-cols-2">
          <div class="rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-sm">
            <p class="text-sm font-semibold text-slate-900">Global install</p>
            <pre class="mt-3 overflow-x-auto rounded-xl bg-slate-900 p-4 text-sm text-slate-100"><code>npm install -g generate-ui-cli</code></pre>
          </div>
          <div class="rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-sm">
            <p class="text-sm font-semibold text-slate-900">Local install</p>
            <pre class="mt-3 overflow-x-auto rounded-xl bg-slate-900 p-4 text-sm text-slate-100"><code>npm install -D generate-ui-cli</code></pre>
          </div>
        </div>
        <pre class="overflow-x-auto rounded-xl bg-slate-900 p-4 text-sm text-slate-100"><code>npx generate-ui --help</code></pre>
      </div>

      <div class="space-y-4">
        <h2 class="text-2xl font-semibold text-slate-900">Recommended Workflow</h2>
        <ol class="list-decimal space-y-2 pl-6 text-slate-600">
          <li>Read the OpenAPI and generate <code class="rounded bg-slate-100 px-2 py-1 text-sm">screens.json</code></li>
          <li>Generate Angular code from <code class="rounded bg-slate-100 px-2 py-1 text-sm">screens.json</code></li>
        </ol>
      </div>

      <div class="space-y-4">
        <h2 class="text-2xl font-semibold text-slate-900">1) Generate screens.json</h2>
        <pre class="overflow-x-auto rounded-xl bg-slate-900 p-4 text-sm text-slate-100"><code>generate-ui generate --openapi youropenapi.yaml</code></pre>
        <p class="text-slate-600">What happens after this command:</p>
        <ul class="list-disc space-y-2 pl-6 text-slate-600">
          <li>GenerateUI reads your OpenAPI and detects endpoints.</li>
          <li>It identifies CRUD-like operations (list, get by id, create, update, delete).</li>
          <li>It maps request/response schemas.</li>
          <li>If your project has a <code class="rounded bg-slate-100 px-1 py-0.5 text-sm">src/</code> folder, GenerateUI creates <code class="rounded bg-slate-100 px-1 py-0.5 text-sm">src/generate-ui/</code>.</li>
          <li>Otherwise it creates <code class="rounded bg-slate-100 px-1 py-0.5 text-sm">generate-ui/</code> next to your OpenAPI file.</li>
          <li>Inside it you get <code class="rounded bg-slate-100 px-1 py-0.5 text-sm">generated/</code>, <code class="rounded bg-slate-100 px-1 py-0.5 text-sm">overlays/</code>, <code class="rounded bg-slate-100 px-1 py-0.5 text-sm">screens.json</code>, <code class="rounded bg-slate-100 px-1 py-0.5 text-sm">routes.json</code>, and <code class="rounded bg-slate-100 px-1 py-0.5 text-sm">routes.gen.ts</code>.</li>
        </ul>
        <p class="text-slate-600">What you should review now:</p>
        <ul class="list-disc space-y-2 pl-6 text-slate-600">
          <li>Are all expected screens present?</li>
          <li>Are screen and route names correct?</li>
          <li>Are required query params represented?</li>
          <li>Do the detected fields match your API schemas?</li>
        </ul>
        <p class="text-slate-600">Tip: this is the best moment to adjust naming and structure before generating code.</p>
      </div>

      <div class="space-y-4">
        <h2 class="text-2xl font-semibold text-slate-900">2) Generate Angular code from screens.json</h2>
        <pre class="overflow-x-auto rounded-xl bg-slate-900 p-4 text-sm text-slate-100"><code>generate-ui angular</code></pre>
        <p class="text-slate-600">What happens after this command:</p>
        <ul class="list-disc space-y-2 pl-6 text-slate-600">
          <li>For each screen defined in <code class="rounded bg-slate-100 px-1 py-0.5 text-sm">screens.json</code>, GenerateUI creates a feature folder, list + form components, typed services, DTOs, and route definitions.</li>
          <li><code class="rounded bg-slate-100 px-1 py-0.5 text-sm">menu.json</code> and <code class="rounded bg-slate-100 px-1 py-0.5 text-sm">menu.gen.ts</code> are generated when present.</li>
        </ul>
        <div class="grid gap-4 md:grid-cols-2">
          <div class="rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-sm">
            <p class="text-sm font-semibold text-slate-900">Generated</p>
            <p class="mt-2 text-sm text-slate-600">
              <code class="rounded bg-slate-100 px-1 py-0.5 text-sm">features/generated/</code> →
              generated code (always overwritten)
            </p>
          </div>
          <div class="rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-sm">
            <p class="text-sm font-semibold text-slate-900">Overrides</p>
            <p class="mt-2 text-sm text-slate-600">
              <code class="rounded bg-slate-100 px-1 py-0.5 text-sm">features/overrides/</code> →
              your custom edits (never overwritten)
            </p>
          </div>
        </div>
        <p class="text-slate-600">Tip: when you regenerate and want to see what changed, compare files with:</p>
        <pre class="overflow-x-auto rounded-xl bg-slate-900 p-4 text-sm text-slate-100"><code>diff -u features/generated/&lt;Feature&gt;/&lt;Feature&gt;.component.ts \\
  features/overrides/&lt;Feature&gt;/&lt;Feature&gt;.component.ts</code></pre>
        <p class="text-slate-600">Interactive merge:</p>
        <pre class="overflow-x-auto rounded-xl bg-slate-900 p-4 text-sm text-slate-100"><code>generate-ui merge --feature ProductsAdmin</code></pre>
        <p class="text-slate-600">Options:</p>
        <ul class="list-disc space-y-2 pl-6 text-slate-600">
          <li><code class="rounded bg-slate-100 px-1 py-0.5 text-sm">--file component.ts|component.html|component.scss|all</code></li>
          <li><code class="rounded bg-slate-100 px-1 py-0.5 text-sm">--tool code|meld|kdiff3|bc</code> (default: <code class="rounded bg-slate-100 px-1 py-0.5 text-sm">code</code>)</li>
        </ul>
      </div>

      <div class="space-y-4">
        <h2 class="text-2xl font-semibold text-slate-900">Optional paths</h2>
        <pre class="overflow-x-auto rounded-xl bg-slate-900 p-4 text-sm text-slate-100"><code>generate-ui angular \\
  --schemas /path/to/generate-ui \\
  --features /path/to/angular/features</code></pre>
        <p class="text-slate-600">Custom output folder for generate:</p>
        <pre class="overflow-x-auto rounded-xl bg-slate-900 p-4 text-sm text-slate-100"><code>generate-ui generate --openapi youropenapi.yaml --output /path/to/generate-ui</code></pre>
      </div>

      <div class="space-y-4">
        <h2 class="text-2xl font-semibold text-slate-900">Smart admin screens (Dev plan)</h2>
        <p class="text-slate-600">
          When you are logged in and Dev features are enabled, GenerateUI creates one Admin screen per
          entity when it finds a collection GET endpoint.
        </p>
        <ul class="list-disc space-y-2 pl-6 text-slate-600">
          <li><code class="rounded bg-slate-100 px-1 py-0.5 text-sm">GET /products</code> → <code class="rounded bg-slate-100 px-1 py-0.5 text-sm">ProductsAdmin</code></li>
          <li><code class="rounded bg-slate-100 px-1 py-0.5 text-sm">GET /users</code> → <code class="rounded bg-slate-100 px-1 py-0.5 text-sm">UsersAdmin</code></li>
        </ul>
        <p class="text-slate-600">If the API also includes:</p>
        <ul class="list-disc space-y-2 pl-6 text-slate-600">
          <li><code class="rounded bg-slate-100 px-1 py-0.5 text-sm">GET /entity/&#123;id&#125;</code> → detail screens</li>
          <li><code class="rounded bg-slate-100 px-1 py-0.5 text-sm">PUT/PATCH /entity/&#123;id&#125;</code> → edit screens</li>
          <li><code class="rounded bg-slate-100 px-1 py-0.5 text-sm">DELETE /entity/&#123;id&#125;</code> → delete confirmation</li>
        </ul>
      </div>

      <div class="space-y-4">
        <h2 class="text-2xl font-semibold text-slate-900">generateui-config.json (optional)</h2>
        <pre class="overflow-x-auto rounded-xl bg-slate-900 p-4 text-sm text-slate-100"><code>{
  "appTitle": "Rick & Morty Admin",
  "defaultRoute": "GetCharacter",
  "menu": {
    "autoInject": true
  }
}</code></pre>
        <ul class="list-disc space-y-2 pl-6 text-slate-600">
          <li>If <code class="rounded bg-slate-100 px-1 py-0.5 text-sm">menu.autoInject</code> is false, the menu layout is not injected.</li>
          <li><code class="rounded bg-slate-100 px-1 py-0.5 text-sm">defaultRoute</code> must match a path in <code class="rounded bg-slate-100 px-1 py-0.5 text-sm">routes.gen.ts</code>.</li>
          <li>You can override the menu by adding <code class="rounded bg-slate-100 px-1 py-0.5 text-sm">menu.overrides.json</code>.</li>
        </ul>
        <pre class="overflow-x-auto rounded-xl bg-slate-900 p-4 text-sm text-slate-100"><code>{
  "views": {
    "ProductsAdmin": "cards",
    "GetProducts": "table"
  }
}</code></pre>
      </div>

      <div class="space-y-4">
        <h2 class="text-2xl font-semibold text-slate-900">Login (Dev plan)</h2>
        <pre class="overflow-x-auto rounded-xl bg-slate-900 p-4 text-sm text-slate-100"><code>generate-ui login</code></pre>
        <ul class="list-disc space-y-2 pl-6 text-slate-600">
          <li>You authenticate your device to unlock Dev features.</li>
          <li>Dev features include safe regeneration, UI overrides, and unlimited generations.</li>
        </ul>
      </div>

      <div class="space-y-4">
        <h2 class="text-2xl font-semibold text-slate-900">Telemetry</h2>
        <p class="text-slate-600">
          GenerateUI collects anonymous usage data such as CLI version, OS, and executed commands.
          Telemetry can be disabled by setting <code class="rounded bg-slate-100 px-1 py-0.5 text-sm">telemetry=false</code>
          in <code class="rounded bg-slate-100 px-1 py-0.5 text-sm">~/.generateui/config.json</code>.
        </p>
      </div>

      <div class="space-y-4">
        <h2 class="text-2xl font-semibold text-slate-900">Plugging Routes into Your App</h2>
        <pre class="overflow-x-auto rounded-xl bg-slate-900 p-4 text-sm text-slate-100"><code>import { generatedRoutes } from '../generate-ui/routes.gen';

export const routes = [
  // ...your existing routes
  ...generatedRoutes
];</code></pre>
      </div>

      <div class="space-y-4">
        <h2 class="text-2xl font-semibold text-slate-900">Angular ≥ 15 (standalone) setup</h2>
        <ol class="list-decimal space-y-2 pl-6 text-slate-600">
          <li>Generate files with <code class="rounded bg-slate-100 px-1 py-0.5 text-sm">generate-ui generate</code> then <code class="rounded bg-slate-100 px-1 py-0.5 text-sm">generate-ui angular</code>.</li>
          <li>Import generated routes in <code class="rounded bg-slate-100 px-1 py-0.5 text-sm">src/app/app.routes.ts</code>.</li>
          <li>Ensure <code class="rounded bg-slate-100 px-1 py-0.5 text-sm">provideRouter</code> is used in <code class="rounded bg-slate-100 px-1 py-0.5 text-sm">src/main.ts</code>.</li>
          <li>Check <code class="rounded bg-slate-100 px-1 py-0.5 text-sm">@angular/router</code> is installed.</li>
        </ol>
      </div>

      <div class="space-y-4">
        <h2 class="text-2xl font-semibold text-slate-900">Example Generated Structure</h2>
        <pre class="overflow-x-auto rounded-xl bg-slate-900 p-4 text-sm text-slate-100"><code>src/generate-ui/
  generated/
  overlays/
  routes.json
  routes.gen.ts
  screens.json

src/app/features/
  users/
    users.component.ts
    users.service.gen.ts
    users.gen.ts
  orders/
    orders.component.ts
    orders.service.gen.ts
    orders.gen.ts</code></pre>
      </div>

      <div class="space-y-4">
        <h2 class="text-2xl font-semibold text-slate-900">After Generation: How to Customize Safely</h2>
        <ul class="list-disc space-y-2 pl-6 text-slate-600">
          <li>Customize UI (design system components, masks, validators)</li>
          <li>Add business logic (conditional fields, permissions)</li>
          <li>Improve UX (pagination, filtering, empty/error states)</li>
        </ul>
      </div>

      <div class="space-y-4">
        <h2 class="text-2xl font-semibold text-slate-900">Overrides and Regeneration Behavior</h2>
        <p class="text-slate-600">
          You can edit files inside <code class="rounded bg-slate-100 px-1 py-0.5 text-sm">overlays/</code> to customize labels,
          placeholders, hints, and other details. When your API changes and you regenerate, GenerateUI updates what is safe to change
          from the OpenAPI, but preserves what you defined in overlays.
        </p>
      </div>

      <div class="space-y-4">
        <h2 class="text-2xl font-semibold text-slate-900">Theme / colors / fonts (quick change)</h2>
        <pre class="overflow-x-auto rounded-xl bg-slate-900 p-4 text-sm text-slate-100"><code>:root {
  --bg-page: #f7f3ef;
  --bg-surface: #ffffff;
  --bg-ink: #0f172a;
  --color-text: #111827;
  --color-muted: #6b7280;
  --color-primary: #0f766e;
  --color-primary-strong: #0891b2;
  --color-accent: #f97316;
  --shadow-card: 0 24px 60px rgba(15, 23, 42, 0.12);
}</code></pre>
        <p class="text-slate-600">Fonts are defined in <code class="rounded bg-slate-100 px-1 py-0.5 text-sm">styles.css</code>.</p>
        <pre class="overflow-x-auto rounded-xl bg-slate-900 p-4 text-sm text-slate-100"><code>@import url("https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700&display=swap");

body {
  font-family: "Manrope", "Helvetica Neue", Arial, sans-serif;
}</code></pre>
      </div>

      <div class="space-y-4">
        <h2 class="text-2xl font-semibold text-slate-900">Common Issues and Fixes</h2>
        <div class="rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-sm">
          <p class="font-semibold text-slate-900">"required option '-o, --openapi &lt;path&gt;' not specified"</p>
          <p class="mt-2 text-sm text-slate-600">Fix:</p>
          <pre class="mt-2 overflow-x-auto rounded-xl bg-slate-900 p-4 text-sm text-slate-100"><code>generate-ui generate --openapi /path/to/openapi.yaml</code></pre>
        </div>
        <div class="rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-sm">
          <p class="font-semibold text-slate-900">"An endpoint exists but no screen was generated"</p>
          <ul class="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-600">
            <li>operationId is missing</li>
            <li>request/response schemas are empty</li>
            <li>required response codes (200, 201) are missing</li>
          </ul>
          <p class="mt-2 text-sm text-slate-600">Recommendation: always define operationId and include schemas in responses.</p>
        </div>
        <div class="rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-sm">
          <p class="font-semibold text-slate-900">"Routes were generated but navigation does not work"</p>
          <ul class="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-600">
            <li>Generated routes not imported/spread</li>
            <li>Route prefixes mismatch menu</li>
            <li>Missing <code class="rounded bg-slate-100 px-1 py-0.5 text-sm">&lt;router-outlet&gt;</code></li>
          </ul>
        </div>
      </div>

      <div class="space-y-4">
        <h2 class="text-2xl font-semibold text-slate-900">Team Workflow Recommendation</h2>
        <ol class="list-decimal space-y-2 pl-6 text-slate-600">
          <li>Update OpenAPI</li>
          <li>Generate <code class="rounded bg-slate-100 px-1 py-0.5 text-sm">screens.json</code></li>
          <li>Review <code class="rounded bg-slate-100 px-1 py-0.5 text-sm">screens.json</code></li>
          <li>Generate Angular code</li>
          <li>Customize UI and business rules</li>
          <li>Commit</li>
        </ol>
      </div>

      <div class="space-y-4">
        <h2 class="text-2xl font-semibold text-slate-900">Tips for Better Results</h2>
        <ul class="list-disc space-y-2 pl-6 text-slate-600">
          <li>Use consistent operationIds (users_list, users_create, etc.)</li>
          <li>Define complete schemas (types, required, enums)</li>
          <li>Standardize responses (200, 201, 204)</li>
          <li>Document important query params (pagination, filters)</li>
          <li>If your API requires <code class="rounded bg-slate-100 px-1 py-0.5 text-sm">fields=...</code>, reflect it in screens.json</li>
        </ul>
      </div>

      <div class="space-y-4">
        <h2 class="text-2xl font-semibold text-slate-900">Roadmap (Example)</h2>
        <ul class="list-disc space-y-2 pl-6 text-slate-600">
          <li>Layout presets (minimal / enterprise / dashboard)</li>
          <li>Design system adapters (Material / PrimeNG / custom)</li>
          <li>Filters and real pagination</li>
          <li>React support</li>
        </ul>
      </div>

      <div class="space-y-3">
        <h2 class="text-2xl font-semibold text-slate-900">Contributing</h2>
        <p class="text-slate-600">Issues and PRs are welcome. If you use GenerateUI in a company or real project, let us know.</p>
      </div>

      <div class="space-y-3">
        <h2 class="text-2xl font-semibold text-slate-900">License</h2>
        <p class="text-slate-600">MIT</p>
      </div>

      <div class="space-y-3">
        <h2 class="text-2xl font-semibold text-slate-900">Local Files</h2>
        <ul class="list-disc space-y-2 pl-6 text-slate-600">
          <li><code class="rounded bg-slate-100 px-1 py-0.5 text-sm">~/.generateui/device.json</code></li>
          <li><code class="rounded bg-slate-100 px-1 py-0.5 text-sm">~/.generateui/token.json</code></li>
        </ul>
      </div>
    </section>
  `);
}
