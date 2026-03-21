import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-dev-plan-success-page',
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
          <p class="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">Payment confirmed</p>
          <h1 class="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            Dev Plan activated successfully
          </h1>
          <p class="mt-4 text-base text-slate-600">
            Your access is now unlocked. You can start using all Dev plan features in Generate UI right away.
          </p>

          <div class="mt-8 grid gap-4 sm:grid-cols-2">
            <section class="rounded-2xl border border-slate-200 bg-white p-5">
              <h2 class="text-sm font-semibold uppercase tracking-[0.15em] text-slate-700">What you can do now</h2>
              <ul class="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-600">
                <li>Generate UIs without limits while your subscription is active.</li>
                <li>Use safe regeneration to refresh screens without breaking structure.</li>
                <li>Keep UI customizations protected with overrides preservation.</li>
                <li>Generate smart admin screens directly from your OpenAPI.</li>
              </ul>
            </section>
            <section class="rounded-2xl border border-slate-200 bg-white p-5">
              <h2 class="text-sm font-semibold uppercase tracking-[0.15em] text-slate-700">Next steps</h2>
              <ol class="mt-3 list-decimal space-y-2 pl-5 text-sm text-slate-600">
                <li>Log in to the CLI using <span class="font-semibold text-slate-900">generate-ui login</span>.</li>
                <li>Run <span class="font-semibold text-slate-900">generate-ui generate</span>.</li>
                <li>Run <span class="font-semibold text-slate-900">generate-ui angular</span>.</li>
                <li>Review generated files and customize them for your project.</li>
              </ol>
            </section>
          </div>

          <div class="mt-8 rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4 text-sm text-amber-900">
            You can cancel your subscription at any time in the billing portal. Dev plan access remains available
            until the end of your current paid billing period.
          </div>

          <div class="mt-6 rounded-2xl border border-slate-200 bg-white p-5">
            <h2 class="text-sm font-semibold uppercase tracking-[0.15em] text-slate-700">Manage subscription</h2>
            <p class="mt-2 text-sm text-slate-600">
              Use the button below to open the Stripe billing portal.
            </p>

            <div class="mt-4">
              <button
                class="rounded-full border border-red-300 bg-red-50 px-5 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-red-700 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-60"
                type="button"
                [disabled]="isCancelling()"
                (click)="cancelDevSubscription()"
              >
                {{ isCancelling() ? 'Opening portal...' : 'Open Billing Portal' }}
              </button>
            </div>

            <p *ngIf="cancelError()" class="mt-3 text-sm text-red-700">{{ cancelError() }}</p>
          </div>

          <div class="mt-8 flex flex-wrap gap-3">
            <a
              class="rounded-full bg-slate-900 px-5 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-slate-800"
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
export class DevPlanSuccessPageComponent {
  private readonly apiBase = 'https://generateuibackend-production.up.railway.app';

  readonly isCancelling = signal(false);
  readonly cancelError = signal('');

  async cancelDevSubscription(): Promise<void> {
    this.cancelError.set('');

    this.isCancelling.set(true);
    try {
      const response = await fetch(`${this.apiBase}/billing/customer-portal-session`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        credentials: 'include',
        body: JSON.stringify({
          returnUrl: `${window.location.origin}/checkout/success/dev`
        })
      });

      if (!response.ok) {
        const errorText = await response.text();
        this.cancelError.set(`Portal request failed (${response.status}). ${errorText || 'Please try again.'}`);
        return;
      }

      const data = (await response.json()) as Record<string, unknown>;
      const urlValue = data['url'] ?? data['portalUrl'] ?? data['portal_url'];
      if (typeof urlValue === 'string' && urlValue.length > 0) {
        window.location.assign(urlValue);
        return;
      }

      this.cancelError.set('Portal URL not returned. Please try again.');
    } catch {
      this.cancelError.set('Request failed. Please check your connection and try again.');
    } finally {
      this.isCancelling.set(false);
    }
  }
}
