import { DOCUMENT } from '@angular/common';
import { inject, Injectable } from '@angular/core';
import { ActivatedRouteSnapshot } from '@angular/router';
import { Meta, Title } from '@angular/platform-browser';

type RouteSeo = {
  title?: string;
  description?: string;
  robots?: string;
};

@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);

  applyRouteSeo(route: ActivatedRouteSnapshot): void {
    const seo = this.readDeepestSeo(route);
    if (!seo) {
      return;
    }

    if (seo.title) {
      this.title.setTitle(seo.title);
      this.meta.updateTag({ property: 'og:title', content: seo.title });
      this.meta.updateTag({ name: 'twitter:title', content: seo.title });
    }

    if (seo.description) {
      this.meta.updateTag({ name: 'description', content: seo.description });
      this.meta.updateTag({ property: 'og:description', content: seo.description });
      this.meta.updateTag({ name: 'twitter:description', content: seo.description });
    }

    if (seo.robots) {
      this.meta.updateTag({ name: 'robots', content: seo.robots });
    }

    this.updateCanonicalUrl();
  }

  private readDeepestSeo(route: ActivatedRouteSnapshot): RouteSeo | undefined {
    let current: ActivatedRouteSnapshot | null = route;
    let seo: RouteSeo | undefined;

    while (current) {
      const routeSeo = current.data['seo'] as RouteSeo | undefined;
      if (routeSeo) {
        seo = routeSeo;
      }
      current = current.firstChild ?? null;
    }

    return seo;
  }

  private updateCanonicalUrl(): void {
    if (!this.document.defaultView) {
      return;
    }

    const href = this.document.defaultView.location.href;
    let canonical = this.document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;

    if (!canonical) {
      canonical = this.document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      this.document.head.appendChild(canonical);
    }

    canonical.setAttribute('href', href);
  }
}
