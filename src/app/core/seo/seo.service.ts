import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';

export interface RouteSeoData {
  readonly title: string;
  readonly description: string;
  readonly robots?: string;
  readonly canonicalPath?: string;
}

const SITE_URL = 'https://cyberready.odivon.com';
const DEFAULT_SEO: RouteSeoData = {
  title: 'OdivonCyberReady — NIS2, ISO 27001 ve Siber Dayanıklılık Platformu',
  description:
    'OdivonCyberReady ile dijital varlık envanteri, ISO 27001 & NIS2 güvenlik kontrolleri, zafiyet yönetimi, siber olay müdahalesi ve iş sürekliliğini tek merkezden yönetin.',
  robots: 'index, follow',
  canonicalPath: '/',
};

@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);
  private started = false;

  start(): void {
    if (this.started) return;
    this.started = true;
    this.applyCurrentRoute();
    this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe(() => this.applyCurrentRoute());
  }

  private applyCurrentRoute(): void {
    let active = this.route;
    while (active.firstChild) {
      active = active.firstChild;
    }
    const seo = (active.snapshot.data['seo'] as RouteSeoData | undefined) ?? DEFAULT_SEO;
    const canonicalPath = seo.canonicalPath ?? '/';
    const canonicalUrl = `${SITE_URL}${canonicalPath === '/' ? '/' : canonicalPath}`;
    const robots = seo.robots ?? 'noindex, follow';

    this.title.setTitle(seo.title);
    this.meta.updateTag({ name: 'description', content: seo.description });
    this.meta.updateTag({ name: 'robots', content: robots });
    this.meta.updateTag({ property: 'og:title', content: seo.title });
    this.meta.updateTag({ property: 'og:description', content: seo.description });
    this.meta.updateTag({ property: 'og:url', content: canonicalUrl });
    this.meta.updateTag({ name: 'twitter:title', content: seo.title });
    this.meta.updateTag({ name: 'twitter:description', content: seo.description });

    let canonical = this.document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = this.document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      this.document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);
  }
}
