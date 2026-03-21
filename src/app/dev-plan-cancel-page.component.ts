import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-dev-plan-cancel-page',
  standalone: true,
  imports: [RouterLink],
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
            <a class="transition hover:text-slate-900" href="https://github.com/nicoleprevid/GenerateUI" target="_blank" rel="noreferrer">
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
      <div class="mx-auto max-w-4xl px-6 py-16 sm:py-24">
        <div class="rounded-3xl border border-slate-200 bg-white/90 p-8 shadow-xl shadow-slate-900/10 sm:p-12">
          <p class="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">Checkout canceled</p>
          <h1 class="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            Your Dev plan checkout was not completed
          </h1>
          <p class="mt-4 text-base text-slate-600">
            No worries. You were not charged, and your current plan remains unchanged.
          </p>

          <div class="mt-8 rounded-2xl border border-slate-200 bg-white p-5 text-sm text-slate-600">
            <p>
              If this was accidental, you can restart checkout and activate the Dev plan in just a few clicks.
            </p>
          </div>

          <div class="mt-8 flex flex-wrap gap-3">
            <a
              class="rounded-full bg-slate-900 px-5 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-slate-800"
              href="/#pricing"
            >
              Try Again
            </a>
            <a
              class="rounded-full border border-slate-300/70 bg-white px-5 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-900 shadow-sm transition hover:bg-slate-50"
              routerLink="/docs"
            >
              Go to Docs
            </a>
            <a
              class="rounded-full border border-slate-300/70 bg-white px-5 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-900 shadow-sm transition hover:bg-slate-50"
              routerLink="/"
            >
              Back to Home
            </a>
          </div>
        </div>
      </div>
    </div>
  `
})
export class DevPlanCancelPageComponent {}
