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
            <a class="transition hover:text-slate-900" routerLink="/docs">Docs</a>
            <a class="transition hover:text-slate-900" href="https://github.com/nicoleprevid/GenerateUI" target="_blank" rel="noreferrer">
              GitHub
            </a>
          </div>
          <a
            class="rounded-full border border-slate-300/70 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-900 shadow-sm transition hover:bg-slate-50"
            href="https://github.com/nicoleprevid/GenerateUI"
            target="_blank"
            rel="noreferrer"
          >
            View on GitHub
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
    <div class="space-y-10">
      <section class="space-y-4">
        <p class="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Docs</p>
        <h1 class="text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">GenerateUI</h1>
        <p class="max-w-4xl text-lg leading-8 text-slate-600">
          GenerateUI is an open source CLI that reads an OpenAPI 3.x spec and generates Angular CRUD screens, generated Angular services, routes, and menu artifacts so your API can be used through a simple visual interface.
        </p>
        <p class="text-slate-600">
          This repository is a monorepo. The published CLI package is
          <code class="rounded bg-slate-100 px-2 py-1 text-sm">generate-ui-cli</code>.
        </p>
        <div class="rounded-2xl border border-orange-200 bg-orange-50 px-4 py-3 text-sm text-orange-900">
          Use your OpenAPI spec to give people a cleaner, easier way to work with your API through forms, listings, and navigation that feel like a product.
        </div>
      </section>

      <section class="space-y-4">
        <h2 class="text-2xl font-semibold text-slate-900">What It Generates</h2>
        <p class="text-slate-600">
          From an <code class="rounded bg-slate-100 px-1 py-0.5 text-sm">openapi.yaml</code>,
          <code class="rounded bg-slate-100 px-1 py-0.5 text-sm">openapi.yml</code>, or
          <code class="rounded bg-slate-100 px-1 py-0.5 text-sm">openapi.json</code>, GenerateUI can generate:
        </p>
        <ul class="list-disc space-y-2 pl-6 text-slate-600">
          <li>screen schemas in <code class="rounded bg-slate-100 px-1 py-0.5 text-sm">generate-ui/generated</code> and <code class="rounded bg-slate-100 px-1 py-0.5 text-sm">generate-ui/overlays</code></li>
          <li>route metadata in <code class="rounded bg-slate-100 px-1 py-0.5 text-sm">routes.json</code></li>
          <li>Angular routes in <code class="rounded bg-slate-100 px-1 py-0.5 text-sm">routes.gen.ts</code></li>
          <li>menu artifacts in <code class="rounded bg-slate-100 px-1 py-0.5 text-sm">menu.json</code>, <code class="rounded bg-slate-100 px-1 py-0.5 text-sm">menu.overrides.json</code>, and <code class="rounded bg-slate-100 px-1 py-0.5 text-sm">menu.gen.ts</code></li>
          <li>Angular feature code under <code class="rounded bg-slate-100 px-1 py-0.5 text-sm">features/generated</code></li>
          <li>a safe customization area under <code class="rounded bg-slate-100 px-1 py-0.5 text-sm">features/overrides</code></li>
        </ul>
        <p class="text-slate-600">
          The generator writes source code and JSON configuration files. It is not a runtime renderer.
        </p>
      </section>

      <section class="space-y-4">
        <h2 class="text-2xl font-semibold text-slate-900">Requirements</h2>
        <ul class="list-disc space-y-2 pl-6 text-slate-600">
          <li>Node.js <code class="rounded bg-slate-100 px-1 py-0.5 text-sm">&gt;= 18.20.0</code></li>
          <li>an OpenAPI 3.x file</li>
          <li>an Angular project for Angular output</li>
        </ul>
        <div class="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          Incomplete specs reduce generation quality. Missing
          <code class="rounded bg-amber-100 px-1 py-0.5">operationId</code>, response schemas,
          or field types usually lead to weaker results.
        </div>
      </section>

      <section class="space-y-4">
        <h2 class="text-2xl font-semibold text-slate-900">Install</h2>
        <div class="grid gap-4 md:grid-cols-2">
          <div class="rounded-2xl border border-slate-200 bg-white/90 p-4 shadow-sm">
            <p class="text-sm font-semibold text-slate-900">Global</p>
            <pre class="mt-3 overflow-x-auto rounded-xl bg-slate-900 p-4 text-sm text-slate-100"><code>npm install -g generate-ui-cli</code></pre>
          </div>
          <div class="rounded-2xl border border-slate-200 bg-white/90 p-4 shadow-sm">
            <p class="text-sm font-semibold text-slate-900">Local</p>
            <pre class="mt-3 overflow-x-auto rounded-xl bg-slate-900 p-4 text-sm text-slate-100"><code>npm install -D generate-ui-cli</code></pre>
          </div>
        </div>
        <p class="text-slate-600">Then check the CLI:</p>
        <pre class="overflow-x-auto rounded-xl bg-slate-900 p-4 text-sm text-slate-100"><code>npx generate-ui --help</code></pre>
      </section>

      <section class="space-y-4">
        <h2 class="text-2xl font-semibold text-slate-900">Quick Start</h2>
        <p class="text-slate-600">
          Create <code class="rounded bg-slate-100 px-1 py-0.5 text-sm">generateui-config.json</code> in your Angular project root:
        </p>
        <pre class="overflow-x-auto rounded-xl bg-slate-900 p-4 text-sm text-slate-100"><code>{
  "openapi": "openapi.yaml",
  "schemas": "src/generate-ui",
  "features": "src/app/features",
  "appTitle": "Store",
  "defaultRoute": "",
  "menu": {
    "autoInject": true
  },
  "views": {
    "ProductsAdmin": "cards"
  }
}</code></pre>
        <p class="text-slate-600">Line-by-line explanation:</p>
        <pre class="overflow-x-auto rounded-xl bg-slate-950 p-4 text-sm leading-7 text-slate-100"><code><span class="text-slate-500">&#123;</span>
  <span class="text-emerald-300">// Path to the OpenAPI file that GenerateUI will read as the source of truth.</span>
  <span class="text-sky-300">"openapi"</span><span class="text-slate-400">:</span> <span class="text-amber-200">"openapi.yaml"</span><span class="text-slate-400">,</span>

  <span class="text-emerald-300">// Preferred schema output folder. GenerateUI first uses this value from generateui-config.json</span>
  <span class="text-emerald-300">// when it exists; if no schema/output path is configured, it falls back to its internal resolution logic.</span>
  <span class="text-sky-300">"schemas"</span><span class="text-slate-400">:</span> <span class="text-amber-200">"src/generate-ui"</span><span class="text-slate-400">,</span>

  <span class="text-emerald-300">// Folder where Angular feature code will be generated.</span>
  <span class="text-sky-300">"features"</span><span class="text-slate-400">:</span> <span class="text-amber-200">"src/app/features"</span><span class="text-slate-400">,</span>

  <span class="text-emerald-300">// Title shown in the injected menu/layout when menu auto-injection is enabled.</span>
  <span class="text-sky-300">"appTitle"</span><span class="text-slate-400">:</span> <span class="text-amber-200">"Store"</span><span class="text-slate-400">,</span>

  <span class="text-emerald-300">// Default route to redirect to from the app root. Empty means no explicit default redirect.</span>
  <span class="text-sky-300">"defaultRoute"</span><span class="text-slate-400">:</span> <span class="text-amber-200">""</span><span class="text-slate-400">,</span>

  <span class="text-sky-300">"menu"</span><span class="text-slate-400">:</span> <span class="text-slate-500">&#123;</span>
    <span class="text-emerald-300">// When true, GenerateUI tries to inject its base menu layout into the Angular app.</span>
    <span class="text-sky-300">"autoInject"</span><span class="text-slate-400">:</span> <span class="text-violet-300">true</span>
  <span class="text-slate-500">&#125;</span><span class="text-slate-400">,</span>

  <span class="text-sky-300">"views"</span><span class="text-slate-400">:</span> <span class="text-slate-500">&#123;</span>
    <span class="text-emerald-300">// Sets the preferred default view for this generated screen. Here, ProductsAdmin starts in cards mode.</span>
    <span class="text-sky-300">"ProductsAdmin"</span><span class="text-slate-400">:</span> <span class="text-amber-200">"cards"</span>
  <span class="text-slate-500">&#125;</span>
<span class="text-slate-500">&#125;</span></code></pre>
        <p class="text-slate-600">Run the default flow:</p>
        <pre class="overflow-x-auto rounded-xl bg-slate-900 p-4 text-sm text-slate-100"><code>generate-ui generate</code></pre>
        <p class="text-slate-600">
          This command reads the OpenAPI file, creates or updates screen schemas, and generates Angular code.
        </p>
        <p class="text-slate-600">After generating, start your Angular app and open it in the browser.</p>
        <p class="text-slate-600">Common examples:</p>
        <pre class="overflow-x-auto rounded-xl bg-slate-900 p-4 text-sm text-slate-100"><code>npm start</code></pre>
        <p class="text-slate-600">or:</p>
        <pre class="overflow-x-auto rounded-xl bg-slate-900 p-4 text-sm text-slate-100"><code>ng serve</code></pre>
        <p class="text-slate-600">Then open the local URL shown by Angular, usually:</p>
        <pre class="overflow-x-auto rounded-xl bg-slate-900 p-4 text-sm text-slate-100"><code>http://localhost:4200</code></pre>
        <p class="text-slate-600">
          If your project is a very small Angular starter, you may need to connect the generated routes in
          <code class="rounded bg-slate-100 px-1 py-0.5 text-sm">src/main.ts</code>.
        </p>
      </section>

      <section class="space-y-4">
        <h2 class="text-2xl font-semibold text-slate-900">CLI Commands</h2>
        <p class="text-slate-600">Default flow:</p>
        <pre class="overflow-x-auto rounded-xl bg-slate-900 p-4 text-sm text-slate-100"><code>generate-ui generate</code></pre>
        <p class="text-slate-600">Useful options:</p>
        <ul class="list-disc space-y-2 pl-6 text-slate-600">
          <li><code class="rounded bg-slate-100 px-1 py-0.5 text-sm">--openapi &lt;path&gt;</code></li>
          <li><code class="rounded bg-slate-100 px-1 py-0.5 text-sm">--output &lt;path&gt;</code></li>
          <li><code class="rounded bg-slate-100 px-1 py-0.5 text-sm">--features &lt;path&gt;</code></li>
          <li><code class="rounded bg-slate-100 px-1 py-0.5 text-sm">--watch</code></li>
          <li><code class="rounded bg-slate-100 px-1 py-0.5 text-sm">--debug</code></li>
        </ul>
        <p class="text-slate-600">Advanced flow:</p>
        <pre class="overflow-x-auto rounded-xl bg-slate-900 p-4 text-sm text-slate-100"><code>generate-ui schema
generate-ui angular</code></pre>
        <ul class="list-disc space-y-2 pl-6 text-slate-600">
          <li><code class="rounded bg-slate-100 px-1 py-0.5 text-sm">schema</code> generates screen schemas and menu metadata from OpenAPI</li>
          <li><code class="rounded bg-slate-100 px-1 py-0.5 text-sm">angular</code> generates Angular code from <code class="rounded bg-slate-100 px-1 py-0.5 text-sm">overlays/*.screen.json</code></li>
          <li><code class="rounded bg-slate-100 px-1 py-0.5 text-sm">angular</code> watches <code class="rounded bg-slate-100 px-1 py-0.5 text-sm">*.screen.json</code> by default</li>
          <li><code class="rounded bg-slate-100 px-1 py-0.5 text-sm">generate-ui angular --no-watch</code> runs once and exits</li>
        </ul>
        <p class="text-slate-600">Merge generated vs customized files:</p>
        <pre class="overflow-x-auto rounded-xl bg-slate-900 p-4 text-sm text-slate-100"><code>generate-ui merge --feature ProductsAdmin</code></pre>
        <p class="text-slate-600">
          No paid activation flow is required. The project is positioned as open source, so you can install the CLI and start generating immediately.
        </p>
      </section>

      <section class="space-y-4">
        <h2 class="text-2xl font-semibold text-slate-900">Generated Structure</h2>
        <p class="text-slate-600">Typical output:</p>
        <pre class="overflow-x-auto rounded-xl bg-slate-900 p-4 text-sm text-slate-100"><code>src/generate-ui/
  generated/
  overlays/
  menu.json
  menu.overrides.json
  menu.gen.ts
  routes.json
  routes.gen.ts
src/app/features/
  generated/
  overrides/</code></pre>
        <p class="text-slate-600">Behavior:</p>
        <ul class="list-disc space-y-2 pl-6 text-slate-600">
          <li><code class="rounded bg-slate-100 px-1 py-0.5 text-sm">generated/</code> is regenerated</li>
          <li><code class="rounded bg-slate-100 px-1 py-0.5 text-sm">overlays/</code> is the editable source for screen-level customization</li>
          <li><code class="rounded bg-slate-100 px-1 py-0.5 text-sm">features/generated/</code> is regenerated</li>
          <li><code class="rounded bg-slate-100 px-1 py-0.5 text-sm">features/overrides/</code> is preserved for manual changes</li>
        </ul>
        <p class="text-slate-600">
          On the first Angular generation, the CLI can seed
          <code class="rounded bg-slate-100 px-1 py-0.5 text-sm">features/overrides/</code> from generated output to start the customization flow.
        </p>
      </section>

      <section class="space-y-4">
        <h2 class="text-2xl font-semibold text-slate-900">Customization</h2>
        <p class="text-slate-600">Main customization points:</p>
        <ul class="list-disc space-y-2 pl-6 text-slate-600">
          <li>edit <code class="rounded bg-slate-100 px-1 py-0.5 text-sm">generate-ui/overlays/*.screen.json</code> for labels, fields, layout hints, and table/card behavior</li>
          <li>edit <code class="rounded bg-slate-100 px-1 py-0.5 text-sm">generate-ui/menu.overrides.json</code> for menu labels, groups, and order</li>
          <li>edit <code class="rounded bg-slate-100 px-1 py-0.5 text-sm">generateui-config.json</code> for <code class="rounded bg-slate-100 px-1 py-0.5 text-sm">appTitle</code>, <code class="rounded bg-slate-100 px-1 py-0.5 text-sm">defaultRoute</code>, <code class="rounded bg-slate-100 px-1 py-0.5 text-sm">menu.autoInject</code>, and per-screen <code class="rounded bg-slate-100 px-1 py-0.5 text-sm">views</code></li>
        </ul>
        <p class="text-slate-600">
          Supported view values currently include table/list-style output and cards. In practice,
          <code class="rounded bg-slate-100 px-1 py-0.5 text-sm">list</code> is treated as table-style rendering.
        </p>
        <p class="text-slate-600">
          When <code class="rounded bg-slate-100 px-1 py-0.5 text-sm">defaultRoute</code> is configured,
          the Angular step attempts to inject that redirect into the app routes. When
          <code class="rounded bg-slate-100 px-1 py-0.5 text-sm">menu.autoInject</code> is not
          <code class="rounded bg-slate-100 px-1 py-0.5 text-sm">false</code>, the Angular step also attempts to inject the base menu layout/styles into the host app.
        </p>
      </section>

      <section class="space-y-4">
        <h2 class="text-2xl font-semibold text-slate-900">Angular App Integration</h2>
        <p class="text-slate-600">
          If you already have a normal Angular app, the most important step is to include the generated routes in your app router.
        </p>
        <p class="text-slate-600">Example <code class="rounded bg-slate-100 px-1 py-0.5 text-sm">src/app/app.routes.ts</code>:</p>
        <pre class="overflow-x-auto rounded-xl bg-slate-900 p-4 text-sm text-slate-100"><code>import { Routes } from '@angular/router'
import { generatedRoutes } from '../generate-ui/routes.gen'

export const routes: Routes = [
  ...generatedRoutes
]</code></pre>
        <p class="text-slate-600">
          And make sure your root layout renders a router outlet, for example in
          <code class="rounded bg-slate-100 px-1 py-0.5 text-sm">src/app/app.component.html</code>:
        </p>
        <pre class="overflow-x-auto rounded-xl bg-slate-900 p-4 text-sm text-slate-100"><code>&lt;router-outlet&gt;&lt;/router-outlet&gt;</code></pre>
        <p class="text-slate-600">Then run the Angular app:</p>
        <pre class="overflow-x-auto rounded-xl bg-slate-900 p-4 text-sm text-slate-100"><code>npm start</code></pre>
        <p class="text-slate-600">or:</p>
        <pre class="overflow-x-auto rounded-xl bg-slate-900 p-4 text-sm text-slate-100"><code>ng serve</code></pre>
        <p class="text-slate-600">
          Open the local URL, usually <code class="rounded bg-slate-100 px-1 py-0.5 text-sm">http://localhost:4200</code>,
          and you should be able to navigate to the generated pages.
        </p>
      </section>

      <section class="space-y-4">
        <h2 class="text-2xl font-semibold text-slate-900">Angular Starter Integration</h2>
        <p class="text-slate-600">
          Some small Angular starters keep everything inside <code class="rounded bg-slate-100 px-1 py-0.5 text-sm">src/main.ts</code>. In that case, use the generated routes there.
        </p>
        <p class="text-slate-600">Example with menu and pages:</p>
        <pre class="overflow-x-auto rounded-xl bg-slate-900 p-4 text-sm text-slate-100"><code>import { Component } from '@angular/core'
import { bootstrapApplication } from '@angular/platform-browser'
import { provideRouter, RouterOutlet } from '@angular/router'
import { generatedRoutes } from './generate-ui/routes.gen'
import { UiMenuComponent } from './app/ui/ui-menu/ui-menu.component'

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, UiMenuComponent],
  template: \`
    &lt;div class="app-shell"&gt;
      &lt;ui-menu title="Store"&gt;&lt;/ui-menu&gt;
      &lt;main class="app-content"&gt;
        &lt;router-outlet /&gt;
      &lt;/main&gt;
    &lt;/div&gt;
  \`,
  styles: [\`
    .app-shell {
      display: grid;
      grid-template-columns: 260px 1fr;
      gap: 24px;
      padding: 24px;
    }

    .app-content {
      min-width: 0;
    }
  \`]
})
export class App {}

bootstrapApplication(App, {
  providers: [provideRouter(generatedRoutes)]
})</code></pre>
        <p class="text-slate-600">
          This is enough to show the generated menu and render the generated pages in a minimal starter.
        </p>
        <p class="text-slate-600">
          Note: automatic menu injection currently expects
          <code class="rounded bg-slate-100 px-1 py-0.5 text-sm">app.ts</code>,
          <code class="rounded bg-slate-100 px-1 py-0.5 text-sm">app.html</code>, and
          <code class="rounded bg-slate-100 px-1 py-0.5 text-sm">app.css</code>.
          If your starter only has <code class="rounded bg-slate-100 px-1 py-0.5 text-sm">main.ts</code>,
          use the manual setup above.
        </p>
      </section>

      <section class="space-y-4">
        <h2 class="text-2xl font-semibold text-slate-900">Safe Regeneration Workflow</h2>
        <p class="text-slate-600">Recommended flow:</p>
        <ol class="list-decimal space-y-2 pl-6 text-slate-600">
          <li>update the OpenAPI spec</li>
          <li>run <code class="rounded bg-slate-100 px-1 py-0.5 text-sm">generate-ui generate</code></li>
          <li>review <code class="rounded bg-slate-100 px-1 py-0.5 text-sm">src/generate-ui/overlays</code></li>
          <li>review generated Angular output</li>
          <li>compare customized files with <code class="rounded bg-slate-100 px-1 py-0.5 text-sm">generate-ui merge --feature &lt;Feature&gt;</code></li>
        </ol>
        <p class="text-slate-600">This is the intended split:</p>
        <ul class="list-disc space-y-2 pl-6 text-slate-600">
          <li>change generation inputs in <code class="rounded bg-slate-100 px-1 py-0.5 text-sm">overlays/</code></li>
          <li>keep hand-edited Angular code in <code class="rounded bg-slate-100 px-1 py-0.5 text-sm">features/overrides/</code></li>
          <li>expect <code class="rounded bg-slate-100 px-1 py-0.5 text-sm">features/generated/</code> to be overwritten</li>
        </ul>
      </section>

      <section class="space-y-4">
        <h2 class="text-2xl font-semibold text-slate-900">Telemetry</h2>
        <p class="text-slate-600">
          The CLI includes telemetry hooks for install and command usage. The global flag
          <code class="rounded bg-slate-100 px-1 py-0.5 text-sm">--no-telemetry</code> disables telemetry for a command run.
        </p>
        <p class="text-slate-600">
          User config is also stored under <code class="rounded bg-slate-100 px-1 py-0.5 text-sm">~/.generateui/</code>.
        </p>
      </section>

      <section class="space-y-4">
        <h2 class="text-2xl font-semibold text-slate-900">Local Development</h2>
        <p class="text-slate-600">Repository structure:</p>
        <ul class="list-disc space-y-2 pl-6 text-slate-600">
          <li><code class="rounded bg-slate-100 px-1 py-0.5 text-sm">apps/cli</code>: published CLI package</li>
          <li><code class="rounded bg-slate-100 px-1 py-0.5 text-sm">apps/web-auth</code>: web auth app</li>
          <li><code class="rounded bg-slate-100 px-1 py-0.5 text-sm">packages/shared</code>: shared code placeholder</li>
        </ul>
        <p class="text-slate-600">Root scripts:</p>
        <pre class="overflow-x-auto rounded-xl bg-slate-900 p-4 text-sm text-slate-100"><code>npm run build:cli</code></pre>
      </section>

      <section class="space-y-4">
        <h2 class="text-2xl font-semibold text-slate-900">License</h2>
        <p class="text-slate-600">MIT</p>
      </section>
    </div>
  `);
}
