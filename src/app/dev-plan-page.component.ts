import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-dev-plan-page',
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
      <div class="mx-auto max-w-5xl px-6 py-16 sm:py-24">
        <div class="rounded-3xl border border-slate-200 bg-white/90 p-8 shadow-xl shadow-slate-900/10 sm:p-12">
          <p class="text-xs font-semibold uppercase tracking-[0.2em] text-slate-600">Dev Plan</p>
          <h1 class="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            Everything you need for real iteration
          </h1>
          <p class="mt-4 text-base text-slate-600">
            Unlock unlimited generations, safe regeneration, UI override protection, and smart admin generation.
          </p>

          <div class="mt-8 grid gap-4 sm:grid-cols-2">
            <section class="rounded-2xl border border-slate-200 bg-white p-5">
              <h2 class="text-sm font-semibold uppercase tracking-[0.15em] text-slate-700">Included in Dev</h2>
              <ul class="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-600">
                <li>Unlimited UI generations while subscription is active.</li>
                <li>Safe regeneration to avoid destructive updates.</li>
                <li>UI overrides protection for custom changes.</li>
                <li>Smart admin screens inferred from OpenAPI.</li>
              </ul>
            </section>
            <section class="rounded-2xl border border-slate-200 bg-white p-5">
              <h2 class="text-sm font-semibold uppercase tracking-[0.15em] text-slate-700">How access works</h2>
              <ul class="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-600">
                <li>Sign in with your Dev account (or create one).</li>
                <li>Activate billing for the Dev plan.</li>
                <li>Use CLI and generate production-ready screens.</li>
              </ul>
            </section>
          </div>

          <div class="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-4 text-sm text-emerald-900">
            Login is required to proceed to payment. Login alone does not activate Dev access.
            After login, you will be redirected to Stripe checkout automatically.
          </div>

          <div class="mt-6 flex flex-wrap gap-3">
            <a
              class="rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-white shadow-lg shadow-slate-900/30 ring-2 ring-slate-900/20 transition hover:-translate-y-0.5 hover:bg-slate-800 hover:shadow-xl"
              [href]="devLoginUrl()"
            >
              Login to Continue to Payment
            </a>
            <a
              class="rounded-full border border-slate-300/70 bg-white px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-900 shadow-sm transition hover:bg-slate-50"
              routerLink="/docs"
            >
              Go to Docs
            </a>
            <a
              class="rounded-full border border-slate-300/70 bg-white px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-900 shadow-sm transition hover:bg-slate-50"
              routerLink="/"
            >
              Back to Home
            </a>
          </div>

          <p *ngIf="isResolvingAccess()" class="mt-4 text-sm text-slate-600">
            Checking your Dev access...
          </p>
          <div *ngIf="isLoggedIn()" class="mt-8 rounded-2xl border border-slate-200 bg-white p-5">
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
        </div>
      </div>
    </div>
  `
})
export class DevPlanPageComponent {
  private readonly apiBase = 'https://generateuibackend-production.up.railway.app';

  readonly isCancelling = signal(false);
  readonly isResolvingAccess = signal(false);
  readonly cancelError = signal('');
  readonly isLoggedIn = signal(false);
  readonly hasDevAccess = signal(false);
  readonly devLoginUrl = signal('');

  constructor() {
    this.devLoginUrl.set(`${this.apiBase}/`);

    void this.resolveDevAccessAndRedirect();
  }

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
          returnUrl: `${window.location.origin}/plan/dev`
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

  private async resolveDevAccessAndRedirect(): Promise<void> {
    this.isResolvingAccess.set(true);

    try {
      const accessResult = await this.fetchHasDevAccess();
      if (accessResult === null) {
        return;
      }

      this.isLoggedIn.set(true);
      this.hasDevAccess.set(accessResult);
    } finally {
      this.isResolvingAccess.set(false);
    }
  }

  private async fetchHasDevAccess(): Promise<boolean | null> {
    const response = await fetch(`${this.apiBase}/me`, {
      method: 'GET',
      credentials: 'include'
    });

    if (!response.ok) {
      if (response.status === 401 || response.status === 403) {
        return null;
      }
      return false;
    }

    const data = (await response.json()) as Record<string, unknown>;
    return this.readHasDevAccess(data);
  }

  private readHasDevAccess(data: Record<string, unknown>): boolean {
    const directFlag = data['hasDevAccess'] ?? data['devAccess'] ?? data['active'];
    if (typeof directFlag === 'boolean') {
      return directFlag;
    }

    const plan = data['plan'] ?? data['subscriptionPlan'] ?? data['tier'];
    const status = data['status'];
    if (typeof plan === 'string' && plan.toLowerCase() === 'dev') {
      if (typeof status === 'string') {
        const normalized = status.toLowerCase();
        return normalized === 'active' || normalized === 'trialing';
      }
      return true;
    }

    return false;
  }
}
