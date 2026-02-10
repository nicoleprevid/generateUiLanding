import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';

export const STACKBLITZ_URL = 'https://stackblitz.com/edit/SEU-PROJETO';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="min-h-screen scroll-smooth bg-[#f7f5f2] text-slate-900">
      <div class="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          class="absolute -top-24 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-amber-200/60 blur-[140px]"
        ></div>
        <div
          class="absolute top-48 right-[-120px] h-[420px] w-[420px] rounded-full bg-emerald-200/50 blur-[140px]"
        ></div>
        <div
          class="absolute bottom-[-120px] left-[-160px] h-[420px] w-[420px] rounded-full bg-sky-200/60 blur-[160px]"
        ></div>
      </div>

      <header
        class="fixed left-0 right-0 top-0 z-50 border-b border-slate-200/70 bg-[#f7f5f2]/70 backdrop-blur-xl"
      >
        <nav class="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div class="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-slate-800">
            Generate UI
          </div>
          <div class="hidden items-center gap-6 text-sm text-slate-600 md:flex">
            <a class="transition hover:text-slate-900" href="#product">Product</a>
            <a class="transition hover:text-slate-900" href="#demo">Demo</a>
            <a class="transition hover:text-slate-900" href="#pricing">Pricing</a>
            <a class="transition hover:text-slate-900" routerLink="/docs">Docs</a>
            <a
              class="transition hover:text-slate-900"
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
          </div>
          <a
            class="rounded-full border border-slate-300/70 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-900 shadow-sm transition hover:bg-slate-50"
            href="#demo"
          >
            Try Demo
          </a>
        </nav>
      </header>

      <main class="relative pt-28">
        <section id="product" class="mx-auto max-w-6xl px-6 pb-16 pt-12">
          <div class="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <div class="space-y-8">
              <div class="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-700 shadow-sm">
                OpenAPI-first
                <span class="h-1 w-1 rounded-full bg-slate-400"></span>
                Angular-ready
              </div>
              <h1 class="text-4xl font-semibold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
                Generate backoffice screens from your OpenAPI spec.
              </h1>
              <p class="text-lg text-slate-600 sm:text-xl">
                CRUD pages, tables, and forms in minutes — regenerate safely when your API changes.
              </p>
              <div class="flex flex-wrap gap-3">
                <a
                  class="rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
                  href="#demo"
                >
                  Try the Demo
                </a>
                <a
                  class="rounded-full border border-slate-300/70 bg-white px-6 py-3 text-sm font-semibold text-slate-900 shadow-sm transition hover:bg-slate-50"
                  href="#pricing"
                >
                  See Pricing
                </a>
                <a
                  class="rounded-full border border-slate-300/70 bg-white px-6 py-3 text-sm font-semibold text-slate-900 shadow-sm transition hover:bg-slate-50"
                  routerLink="/docs"
                >
                  Read Docs
                </a>
              </div>
              <div class="flex flex-wrap gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                <span class="rounded-full border border-slate-200 bg-white px-3 py-1 shadow-sm">OpenAPI-first</span>
                <span class="rounded-full border border-slate-200 bg-white px-3 py-1 shadow-sm">Angular-ready</span>
                <span class="rounded-full border border-slate-200 bg-white px-3 py-1 shadow-sm">Template-driven</span>
                <span class="rounded-full border border-slate-200 bg-white px-3 py-1 shadow-sm">Regenerate-safe</span>
              </div>
            </div>
            <div class="relative">
              <div
                class="rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-2xl shadow-slate-900/10 backdrop-blur"
              >
                <div class="space-y-6">
                  <div class="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-slate-500">
                    <span>Generated UI</span>
                    <span>v2.3</span>
                  </div>
                  <div class="space-y-3">
                    <div class="h-3 w-3/4 rounded-full bg-slate-100"></div>
                    <div class="h-3 w-full rounded-full bg-slate-100"></div>
                    <div class="h-3 w-2/3 rounded-full bg-slate-100"></div>
                  </div>
                  <div class="grid gap-3 sm:grid-cols-2">
                    <div class="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                      <div class="text-xs uppercase tracking-[0.2em] text-slate-500">Accounts</div>
                      <div class="mt-3 h-16 rounded-xl bg-gradient-to-br from-emerald-200 to-transparent"></div>
                    </div>
                    <div class="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                      <div class="text-xs uppercase tracking-[0.2em] text-slate-500">Invoices</div>
                      <div class="mt-3 h-16 rounded-xl bg-gradient-to-br from-sky-200 to-transparent"></div>
                    </div>
                  </div>
                  <div class="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                    <div class="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-slate-500">
                      <span>Regenerate Safe</span>
                      <span class="rounded-full bg-emerald-100 px-2 py-1 text-emerald-700">
                        No conflicts
                      </span>
                    </div>
                    <div class="mt-4 h-2 w-full rounded-full bg-slate-100">
                      <div class="h-2 w-2/3 rounded-full bg-emerald-300"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="demo" class="mx-auto max-w-6xl px-6 py-16">
          <div class="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div class="space-y-3">
              <p class="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Demo</p>
              <h2 class="text-3xl font-semibold text-slate-900 sm:text-4xl">Try it live. No install.</h2>
              <p class="text-slate-600">
                Paste an OpenAPI spec → generate screens → see the UI instantly.
              </p>
            </div>
            <a
              class="inline-flex items-center justify-center rounded-full border border-slate-300/70 bg-white px-5 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-900 shadow-sm transition hover:bg-slate-50"
              [href]="stackblitzUrl"
              target="_blank"
              rel="noreferrer"
            >
              Open in new tab
            </a>
          </div>
          <div
            class="mt-8 overflow-hidden rounded-3xl border border-slate-200 bg-white/80 shadow-xl shadow-slate-900/10 backdrop-blur"
          >
            <iframe
              class="h-[620px] w-full"
              [src]="stackblitzEmbedUrl"
              title="StackBlitz Demo"
              loading="lazy"
            ></iframe>
          </div>
        </section>

        <section class="mx-auto max-w-6xl px-6 py-16">
          <div class="space-y-8">
            <div>
              <p class="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">How It Works</p>
              <h2 class="text-3xl font-semibold text-slate-900 sm:text-4xl">From spec to UI in three steps.</h2>
            </div>
            <div class="grid gap-4 md:grid-cols-3">
              <div class="rounded-2xl border border-slate-200 bg-white/80 p-6 shadow-sm backdrop-blur">
                <p class="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">01</p>
                <h3 class="mt-4 text-lg font-semibold text-slate-900">Generate schemas first</h3>
                <p class="mt-3 text-sm text-slate-600">
                  Run to create <span class="text-slate-900">screens.json</span> and routes metadata.
                </p>
                <span
                  class="mt-4 inline-flex items-center rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-700 shadow-sm"
                >
                  generate-ui generate
                </span>
              </div>
              <div class="rounded-2xl border border-slate-200 bg-white/80 p-6 shadow-sm backdrop-blur">
                <p class="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">02</p>
                <h3 class="mt-4 text-lg font-semibold text-slate-900">Review screens.json</h3>
                <p class="mt-3 text-sm text-slate-600">
                  Adjust names, routes, and required params before generating code.
                </p>
                <span
                  class="mt-4 inline-flex items-center rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-700 shadow-sm"
                >
                  screens.json
                </span>
              </div>
              <div class="rounded-2xl border border-slate-200 bg-white/80 p-6 shadow-sm backdrop-blur">
                <p class="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">03</p>
                <h3 class="mt-4 text-lg font-semibold text-slate-900">Generate Angular code</h3>
                <p class="mt-3 text-sm text-slate-600">
                  Run and iterate safely on the generated UI.
                </p>
                <span
                  class="mt-4 inline-flex items-center rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-700 shadow-sm"
                >
                  generate-ui angular
                </span>
              </div>
            </div>
          </div>
        </section>

        <section id="docs" class="mx-auto max-w-6xl px-6 py-16">
          <div class="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <div class="space-y-4">
              <p class="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Docs</p>
              <h2 class="text-3xl font-semibold text-slate-900 sm:text-4xl">Templates, tokens, and guardrails.</h2>
              <p class="text-slate-600">
                Ship a product-like admin faster with opinionated templates, built-in theming,
                and safe regeneration built for continuous APIs.
              </p>
            </div>
            <div class="grid gap-4 sm:grid-cols-2">
              <div class="rounded-2xl border border-slate-200 bg-white/80 p-5 shadow-sm backdrop-blur">
                <h3 class="text-base font-semibold text-slate-900">CRUD screens that look like a real product</h3>
                <p class="mt-2 text-sm text-slate-600">Polished layouts, readable spacing, usable defaults.</p>
              </div>
              <div class="rounded-2xl border border-slate-200 bg-white/80 p-5 shadow-sm backdrop-blur">
                <h3 class="text-base font-semibold text-slate-900">Regenerate safely</h3>
                <p class="mt-2 text-sm text-slate-600">
                  Generated files refresh, and you compare diffs against overlays to keep edits safe.
                </p>
              </div>
              <div class="rounded-2xl border border-slate-200 bg-white/80 p-5 shadow-sm backdrop-blur">
                <h3 class="text-base font-semibold text-slate-900">Better templates</h3>
                <p class="mt-2 text-sm text-slate-600">Layouts inspired by Linear, Stripe, and modern SaaS.</p>
              </div>
              <div class="rounded-2xl border border-slate-200 bg-white/80 p-5 shadow-sm backdrop-blur">
                <h3 class="text-base font-semibold text-slate-900">Built for speed</h3>
                <p class="mt-2 text-sm text-slate-600">Ship in hours, not weeks, with consistent UI.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="pricing" class="mx-auto max-w-6xl px-6 py-16">
          <div class="space-y-10">
            <div class="space-y-3">
              <p class="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Pricing</p>
              <h2 class="text-3xl font-semibold text-slate-900 sm:text-4xl">Ship fast, scale safely.</h2>
            </div>
            <div class="grid gap-4 lg:grid-cols-3">
              <div class="flex h-full flex-col rounded-2xl border border-slate-200 bg-white/80 p-6 shadow-sm backdrop-blur">
                <h3 class="text-lg font-semibold text-slate-900">Free</h3>
                <p class="mt-2 text-sm text-slate-600">For proofs of concept.</p>
                <div class="mt-6 space-y-2 text-sm text-slate-600">
                  <p>1 project</p>
                  <p>2 generations total</p>
                </div>
                <button
                  class="mt-8 rounded-full border border-slate-300/70 bg-white px-5 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-900 shadow-sm transition hover:bg-slate-50"
                >
                  Start Free
                </button>
              </div>
              <div
                class="flex h-full flex-col rounded-2xl border border-slate-900 bg-slate-900 p-6 shadow-lg shadow-slate-900/30"
              >
                <h3 class="text-lg font-semibold text-white">Dev</h3>
                <p class="mt-2 text-3xl font-semibold text-white">$39/mo</p>
                <div class="mt-6 space-y-2 text-sm text-slate-200">
                  <p>Unlimited generations</p>
                  <p>Regenerate when API changes</p>
                  <p>Better templates</p>
                </div>
                <button
                  class="mt-8 rounded-full bg-white px-5 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-900 transition hover:bg-slate-100"
                >
                  Get Dev
                </button>
              </div>
              <div class="flex h-full flex-col rounded-2xl border border-slate-200 bg-white/80 p-6 shadow-sm backdrop-blur">
                <h3 class="text-lg font-semibold text-slate-900">Team</h3>
                <p class="mt-2 text-3xl font-semibold text-slate-900">$299/mo</p>
                <div class="mt-6 space-y-2 text-sm text-slate-600">
                  <p>Multi-user</p>
                  <p>Premium templates</p>
                  <p>Basic support</p>
                </div>
                <button
                  class="mt-8 rounded-full border border-slate-300/70 bg-white px-5 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-900 shadow-sm transition hover:bg-slate-50"
                >
                  Get Team
                </button>
              </div>
            </div>
            <p class="text-sm text-slate-500">
              Need Enterprise (SSO, SLA, custom templates)? Contact.
            </p>
          </div>
        </section>

        <section class="mx-auto max-w-6xl px-6 py-16">
          <div class="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div class="space-y-4">
              <p class="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">FAQ</p>
              <h2 class="text-3xl font-semibold text-slate-900 sm:text-4xl">Answers to common questions.</h2>
            </div>
            <div class="space-y-3">
              <details
                class="rounded-2xl border border-slate-200 bg-white/80 p-5 text-sm text-slate-600 shadow-sm backdrop-blur"
              >
                <summary class="cursor-pointer text-base font-semibold text-slate-900">
                  Can I regenerate without losing custom code?
                </summary>
                <p class="mt-3 text-slate-600">
                  Yes. Templates are structured to keep your overrides safe during regeneration.
                </p>
              </details>
              <details
                class="rounded-2xl border border-slate-200 bg-white/80 p-5 text-sm text-slate-600 shadow-sm backdrop-blur"
              >
                <summary class="cursor-pointer text-base font-semibold text-slate-900">
                  Which frameworks are supported?
                </summary>
                <p class="mt-3 text-slate-600">
                  Angular-first today, with more frontend targets on the roadmap.
                </p>
              </details>
              <details
                class="rounded-2xl border border-slate-200 bg-white/80 p-5 text-sm text-slate-600 shadow-sm backdrop-blur"
              >
                <summary class="cursor-pointer text-base font-semibold text-slate-900">
                  Can teams standardize templates?
                </summary>
                <p class="mt-3 text-slate-600">
                  Teams can publish custom templates and keep UI consistent across products.
                </p>
              </details>
            </div>
          </div>
        </section>

        <section class="mx-auto max-w-6xl px-6 py-16">
          <div
            class="rounded-3xl border border-slate-200 bg-white/90 p-10 text-center shadow-2xl shadow-slate-900/10 backdrop-blur"
          >
            <p class="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Ready</p>
            <h2 class="mt-4 text-3xl font-semibold text-slate-900 sm:text-4xl">Stop wasting weeks on CRUD.</h2>
            <a
              class="mt-6 inline-flex rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
              href="#demo"
            >
              Try the Demo
            </a>
          </div>
        </section>
      </main>

      <footer class="border-t border-slate-200/70 py-8">
        <div class="mx-auto max-w-6xl px-6 text-sm text-slate-500">© Generate UI</div>
      </footer>
    </div>
  `
})
export class HomePageComponent {
  private readonly sanitizer = inject(DomSanitizer);

  readonly stackblitzUrl = STACKBLITZ_URL;
  readonly stackblitzEmbedUrl: SafeResourceUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
    `${STACKBLITZ_URL}?embed=1&view=preview&hideNavigation=1&hideExplorer=1`
  );
}
