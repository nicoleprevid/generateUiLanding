import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="min-h-screen scroll-smooth bg-[#f7f5f2] text-slate-900">
      <div class="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          class="absolute -top-24 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-orange-200/70 blur-[140px]"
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
          <div class="text-sm font-semibold uppercase tracking-[0.2em] text-slate-800">Generate UI</div>
          <div class="hidden items-center gap-6 text-sm text-slate-600 md:flex">
            <a class="transition hover:text-slate-900" href="#product">Product</a>
            <a class="transition hover:text-slate-900" href="#demo">Demo</a>
            <a class="transition hover:text-slate-900" href="#opensource">Open Source</a>
            <a class="transition hover:text-slate-900" routerLink="/docs">Docs</a>
            <a
              class="transition hover:text-slate-900"
              href="https://github.com/nicoleprevid/GenerateUI"
              target="_blank"
              rel="noreferrer"
            >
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

      <main class="relative mx-auto max-w-6xl px-6 pb-16 pt-28 sm:pt-32">
        <section id="product" class="pb-16 pt-12">
          <div class="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <div class="space-y-8">
              <div class="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-700 shadow-sm">
                OpenAPI-first
                <span class="h-1 w-1 rounded-full bg-orange-400"></span>
                Open source
              </div>
              <h1 class="max-w-4xl text-4xl font-semibold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
                Turn every API endpoint into a simple app people can actually use.
              </h1>
              <p class="max-w-3xl text-lg text-slate-600 sm:text-xl">
                Generate UI turns your OpenAPI spec into polished CRUD screens, clear forms, clean listings, and a
                ready-to-use menu so your API feels like a product instead of technical documentation.
              </p>

              <div class="flex flex-wrap gap-3">
                <a
                  class="rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
                  href="https://stackblitz.com/edit/stackblitz-starters-byjqc1w8?file=src%2Fmain.ts"
                  target="_blank"
                  rel="noreferrer"
                >
                  Open Demo
                </a>
                <a
                  class="rounded-full border border-slate-300/70 bg-white px-6 py-3 text-sm font-semibold text-slate-900 shadow-sm transition hover:bg-slate-50"
                  href="#opensource"
                >
                  See What You Get
                </a>
                <a
                  class="rounded-full border border-slate-300/70 bg-white px-6 py-3 text-sm font-semibold text-slate-900 shadow-sm transition hover:bg-slate-50"
                  routerLink="/docs"
                >
                  Read Docs
                </a>
              </div>

              <div class="flex flex-wrap gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                <span class="rounded-full border border-slate-200 bg-white px-3 py-1 shadow-sm">Every endpoint</span>
                <span class="rounded-full border border-slate-200 bg-white px-3 py-1 shadow-sm">Polished CRUD</span>
                <span class="rounded-full border border-slate-200 bg-white px-3 py-1 shadow-sm">Generated menu</span>
                <span class="rounded-full border border-slate-200 bg-white px-3 py-1 shadow-sm">Open source</span>
              </div>
            </div>

            <div class="relative">
              <div
                class="rounded-3xl border border-slate-200 bg-white/85 p-6 shadow-2xl shadow-slate-900/10 backdrop-blur"
              >
                <div class="space-y-6">
                  <div class="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-slate-500">
                    <span>Visual API app</span>
                    <span>OpenAPI -> UI</span>
                  </div>
                  <div class="rounded-2xl border border-slate-200 bg-orange-50 p-4">
                    <div class="flex items-center justify-between">
                      <div>
                        <p class="text-xs uppercase tracking-[0.2em] text-slate-500">Endpoint</p>
                        <p class="mt-1 text-sm font-semibold text-slate-900">GET /products</p>
                      </div>
                      <span class="rounded-full bg-orange-200 px-2 py-1 text-xs font-semibold text-orange-900">
                        ready list
                      </span>
                    </div>
                    <div class="mt-4 grid gap-2">
                      <div class="h-3 w-full rounded-full bg-white"></div>
                      <div class="h-3 w-5/6 rounded-full bg-white"></div>
                      <div class="h-3 w-3/4 rounded-full bg-white"></div>
                    </div>
                  </div>
                  <div class="grid gap-3 sm:grid-cols-2">
                    <div class="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                      <div class="text-xs uppercase tracking-[0.2em] text-slate-500">Form</div>
                      <div class="mt-3 space-y-2">
                        <div class="h-10 rounded-xl bg-slate-100"></div>
                        <div class="h-10 rounded-xl bg-slate-100"></div>
                        <div class="h-10 rounded-xl bg-slate-100"></div>
                      </div>
                    </div>
                    <div class="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                      <div class="text-xs uppercase tracking-[0.2em] text-slate-500">Menu</div>
                      <div class="mt-3 space-y-2">
                        <div class="h-8 rounded-full bg-emerald-100"></div>
                        <div class="h-8 rounded-full bg-slate-100"></div>
                        <div class="h-8 rounded-full bg-slate-100"></div>
                      </div>
                    </div>
                  </div>
                  <div class="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                    <div class="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-slate-500">
                      <span>No technical surface</span>
                      <span class="rounded-full bg-emerald-100 px-2 py-1 text-emerald-700">
                        ready to use
                      </span>
                    </div>
                    <div class="mt-4 h-2 w-full rounded-full bg-slate-100">
                      <div class="h-2 w-4/5 rounded-full bg-orange-300"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="demo" class="py-16">
          <div class="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div class="space-y-3">
              <p class="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Demo</p>
              <h2 class="text-3xl font-semibold text-slate-900 sm:text-4xl">See your API become a usable interface.</h2>
              <p class="text-slate-600">
                Paste an OpenAPI spec, generate the screens, and explore your API as a navigable product instead of raw routes and JSON.
              </p>
            </div>
            <a
              class="inline-flex items-center justify-center rounded-full border border-slate-300/70 bg-white px-5 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-900 shadow-sm transition hover:bg-slate-50"
              href="https://stackblitz.com/edit/stackblitz-starters-byjqc1w8?file=src%2Fmain.ts"
              target="_blank"
              rel="noreferrer"
            >
              Open in new tab
            </a>
          </div>
          <div
            class="mt-8 rounded-3xl border border-slate-200 bg-white/85 p-8 shadow-xl shadow-slate-900/10 backdrop-blur"
          >
            <div class="space-y-5">
              <div class="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-orange-900">
                Interactive demo
                <span class="h-1.5 w-1.5 rounded-full bg-orange-500"></span>
                Opens reliably in a new tab
              </div>
              <div class="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
                <p class="max-w-3xl text-slate-600 xl:pr-8">
                  Run the project in StackBlitz with the full editor and preview, then come back here for docs and setup guidance.
                </p>
                <div class="flex shrink-0 flex-wrap gap-3">
                  <a
                    class="rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
                    href="https://stackblitz.com/edit/stackblitz-starters-byjqc1w8?file=src%2Fmain.ts"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Launch StackBlitz
                  </a>
                  <a
                    class="rounded-full border border-slate-300/70 bg-white px-6 py-3 text-sm font-semibold text-slate-900 shadow-sm transition hover:bg-slate-50"
                    routerLink="/docs"
                  >
                    Open Docs
                  </a>
                </div>
              </div>
            </div>
            <div class="mt-8 rounded-3xl border border-slate-200 bg-[#f7f5f2] p-4 shadow-lg shadow-slate-900/10">
                <div class="flex items-center justify-between px-2 pb-3 text-xs uppercase tracking-[0.2em] text-slate-500">
                  <span>Example generated screen</span>
                  <span>Products API</span>
                </div>
                <div class="overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-inner shadow-slate-900/5">
                  <div class="grid min-h-[430px] grid-cols-[220px_1fr]">
                    <aside class="border-r border-slate-200 bg-[#fbfaf8] p-6">
                      <div class="flex items-center gap-3">
                        <span class="h-5 w-5 rounded-full bg-blue-600"></span>
                        <span class="font-serif text-2xl font-semibold text-slate-900">Store</span>
                      </div>
                      <p class="mt-10 text-xs font-semibold uppercase tracking-[0.28em] text-slate-400">Products</p>
                      <div class="mt-5 space-y-4 font-serif text-[15px] font-semibold text-slate-800">
                        <div class="rounded-2xl bg-slate-800 px-5 py-4 text-white shadow-lg shadow-slate-900/15">
                          Get All Products
                        </div>
                        <div class="px-1 py-3">Get Product By ID</div>
                        <div class="px-1 py-3">Update A Product</div>
                        <div class="px-1 py-3">Delete A Product</div>
                        <div class="px-1 py-3">Create A New Product</div>
                      </div>
                    </aside>
                    <div class="bg-white p-6">
                      <div class="rounded-[26px] border border-slate-200 bg-white px-6 py-7 shadow-sm">
                        <div class="h-1 w-full rounded-full bg-blue-500"></div>
                        <div class="mt-6 flex items-start justify-between gap-6">
                          <div>
                            <h3 class="font-serif text-4xl font-semibold tracking-tight text-slate-900">
                              Get all products
                            </h3>
                            <p class="mt-3 text-sm font-medium uppercase tracking-[0.24em] text-slate-400">
                              GET /PRODUCTS
                            </p>
                          </div>
                          <button
                            class="mt-20 rounded-2xl bg-blue-600 px-7 py-4 text-base font-semibold text-white shadow-lg shadow-blue-600/20"
                            type="button"
                          >
                            Load
                          </button>
                        </div>
                      </div>

                      <div class="mt-6 overflow-hidden rounded-[26px] border border-slate-200 bg-white shadow-sm">
                        <div class="grid grid-cols-[84px_1.2fr_1.4fr] gap-4 border-b border-slate-200 px-6 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
                          <span>ID</span>
                          <span>Title</span>
                          <span>Description</span>
                        </div>
                        <div class="divide-y divide-slate-200">
                          <div class="grid grid-cols-[84px_1.2fr_1.4fr] gap-4 px-6 py-4 text-sm text-slate-800">
                            <span>1</span>
                            <span class="font-medium">Essence Mascara Lash Princess</span>
                            <span class="truncate">Popular mascara with dramatic volume and length.</span>
                          </div>
                          <div class="grid grid-cols-[84px_1.2fr_1.4fr] gap-4 px-6 py-4 text-sm text-slate-800">
                            <span>2</span>
                            <span class="font-medium">Eyeshadow Palette with Mirror</span>
                            <span class="truncate">Versatile range of tones for day and night looks.</span>
                          </div>
                          <div class="grid grid-cols-[84px_1.2fr_1.4fr] gap-4 px-6 py-4 text-sm text-slate-800">
                            <span>3</span>
                            <span class="font-medium">Powder Canister</span>
                            <span class="truncate">Finely milled powder with a lightweight feel.</span>
                          </div>
                          <div class="grid grid-cols-[84px_1.2fr_1.4fr] gap-4 px-6 py-4 text-sm text-slate-800">
                            <span>4</span>
                            <span class="font-medium">Red Lipstick</span>
                            <span class="truncate">Classic bold color with a smooth satin finish.</span>
                          </div>
                          <div class="grid grid-cols-[84px_1.2fr_1.4fr] gap-4 px-6 py-4 text-sm text-slate-800">
                            <span>5</span>
                            <span class="font-medium">Red Nail Polish</span>
                            <span class="truncate">Glossy red hue designed for a high-shine look.</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
            </div>
          </div>
        </section>

        <section class="py-16">
          <div class="space-y-8">
            <div>
              <p class="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Why it matters</p>
              <h2 class="text-3xl font-semibold text-slate-900 sm:text-4xl">
                Like Swagger, without feeling technical.
              </h2>
            </div>
            <div class="grid gap-4 md:grid-cols-3">
              <div class="rounded-2xl border border-slate-200 bg-white/80 p-6 shadow-sm backdrop-blur">
                <p class="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">01</p>
                <h3 class="mt-4 text-lg font-semibold text-slate-900">Every endpoint becomes usable</h3>
                <p class="mt-3 text-sm text-slate-600">
                  Create, edit, list, and detail screens make your API usable without asking people to read schemas first.
                </p>
              </div>
              <div class="rounded-2xl border border-slate-200 bg-white/80 p-6 shadow-sm backdrop-blur">
                <p class="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">02</p>
                <h3 class="mt-4 text-lg font-semibold text-slate-900">Forms and lists look product-ready</h3>
                <p class="mt-3 text-sm text-slate-600">
                  Inputs, tables, cards, and actions ship with a cleaner UI so the experience feels intentional from day one.
                </p>
              </div>
              <div class="rounded-2xl border border-slate-200 bg-white/80 p-6 shadow-sm backdrop-blur">
                <p class="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">03</p>
                <h3 class="mt-4 text-lg font-semibold text-slate-900">Navigation is already there</h3>
                <p class="mt-3 text-sm text-slate-600">
                  People can open the app and understand where to click without relying on Swagger or a developer sitting next to them.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section class="py-16">
          <div class="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <div class="space-y-4">
              <p class="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Docs</p>
              <h2 class="text-3xl font-semibold text-slate-900 sm:text-4xl">Built to give your API a front end fast.</h2>
              <p class="text-slate-600">
                Start with a working UI, customize what matters, and keep moving as your API evolves.
              </p>
            </div>
            <div class="grid gap-4 sm:grid-cols-2">
              <div class="rounded-2xl border border-slate-200 bg-white/80 p-5 shadow-sm backdrop-blur">
                <h3 class="text-base font-semibold text-slate-900">A UI you can actually show</h3>
                <p class="mt-2 text-sm text-slate-600">Clean layout, readable spacing, and a structure that feels presentable from the start.</p>
              </div>
              <div class="rounded-2xl border border-slate-200 bg-white/80 p-5 shadow-sm backdrop-blur">
                <h3 class="text-base font-semibold text-slate-900">Safe regeneration</h3>
                <p class="mt-2 text-sm text-slate-600">
                  Refresh generated output without losing control of the customizations you care about.
                </p>
              </div>
              <div class="rounded-2xl border border-slate-200 bg-white/80 p-5 shadow-sm backdrop-blur">
                <h3 class="text-base font-semibold text-slate-900">Everything is available</h3>
                <p class="mt-2 text-sm text-slate-600">Anyone can try it, adapt it, and use it in their own workflow.</p>
              </div>
              <div class="rounded-2xl border border-slate-200 bg-white/80 p-5 shadow-sm backdrop-blur">
                <h3 class="text-base font-semibold text-slate-900">Built for fast value</h3>
                <p class="mt-2 text-sm text-slate-600">Go from spec to navigable UI in hours instead of weeks.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="opensource" class="py-16">
          <div class="space-y-10">
            <div class="space-y-3">
              <p class="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Open Source</p>
              <h2 class="text-3xl font-semibold text-slate-900 sm:text-4xl">Everything is available to everyone.</h2>
              <p class="max-w-3xl text-slate-600">
                Point it at your API and generate the full experience without plan gates.
              </p>
            </div>
            <div class="grid gap-4 lg:grid-cols-2">
              <div class="flex h-full flex-col rounded-2xl border border-slate-200 bg-white/80 p-6 shadow-sm backdrop-blur">
                <h3 class="text-lg font-semibold text-slate-900">What you get</h3>
                <div class="mt-6 space-y-2 text-sm text-slate-600">
                  <p>CRUD screens for listing, creating, editing, and viewing resources.</p>
                  <p>Navigation menus and routes generated from your OpenAPI spec.</p>
                  <p>Forms and lists with a more consistent visual experience.</p>
                  <p>A simple flow for regenerating and continuing to evolve the app.</p>
                </div>
                <a
                  class="mt-8 inline-flex w-fit rounded-full bg-slate-900 px-5 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-slate-800"
                  href="https://github.com/nicoleprevid/GenerateUI"
                  target="_blank"
                  rel="noreferrer"
                >
                  View Repository
                </a>
              </div>
              <div class="rounded-2xl border border-slate-200 bg-white/80 p-6 shadow-sm backdrop-blur">
                <h3 class="text-base font-semibold text-slate-900">How to use it today</h3>
                <div class="mt-4 space-y-2 text-sm text-slate-600">
                  <p>1. Install the CLI in your Angular project.</p>
                  <p>2. Point it to your OpenAPI file.</p>
                  <p>3. Run <span class="font-semibold text-slate-900">generate-ui generate</span>.</p>
                  <p>4. Open the app and use your API through a visual interface.</p>
                </div>
                <a
                  class="mt-6 inline-flex rounded-full border border-slate-300/70 bg-white px-5 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-900 shadow-sm transition hover:bg-slate-50"
                  routerLink="/docs"
                >
                  Read the docs
                </a>
                <div class="mt-6 rounded-2xl border border-orange-200 bg-orange-50 px-5 py-4 text-sm text-orange-900">
                  Instead of handing people Swagger, give them a simple interface backed by the same endpoints.
                </div>
              </div>
            </div>
          </div>
        </section>

        <section class="py-16">
          <div class="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div class="space-y-4">
              <p class="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">FAQ</p>
              <h2 class="text-3xl font-semibold text-slate-900 sm:text-4xl">Quick answers.</h2>
            </div>
            <div class="space-y-3">
              <details
                class="rounded-2xl border border-slate-200 bg-white/80 p-5 text-sm text-slate-600 shadow-sm backdrop-blur"
              >
                <summary class="cursor-pointer text-base font-semibold text-slate-900">
                  Can I regenerate without losing customizations?
                </summary>
                <p class="mt-3">
                  Yes. You can keep iterating without starting over or losing the parts you already shaped.
                </p>
              </details>
              <details
                class="rounded-2xl border border-slate-200 bg-white/80 p-5 text-sm text-slate-600 shadow-sm backdrop-blur"
              >
                <summary class="cursor-pointer text-base font-semibold text-slate-900">
                  Is this only for technical teams?
                </summary>
                <p class="mt-3">
                  No. The point is to make your API easier to use through a simple interface, not harder through technical docs.
                </p>
              </details>
            </div>
          </div>
        </section>
      </main>
    </div>
  `
})
export class HomePageComponent {}
