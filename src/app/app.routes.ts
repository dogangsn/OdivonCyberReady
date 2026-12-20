import { Routes } from '@angular/router';
import { authGuard } from './core/auth/auth.guard';
import { RouteSeoData } from './core/seo/seo.service';
import { PRODUCT_NAVIGATION } from './domain/domain-navigation';

const LANDING_SEO: RouteSeoData = {
  title: 'OdivonCyberReady — NIS2, ISO 27001 ve Siber Dayanıklılık Platformu',
  description:
    'OdivonCyberReady ile dijital varlık envanteri, ISO 27001 & NIS2 güvenlik kontrolleri, zafiyet yönetimi, siber olay müdahalesi ve iş sürekliliğini tek merkezden yönetin.',
  robots: 'index, follow',
  canonicalPath: '/',
};

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () => import('./features/landing/landing-page').then((m) => m.LandingPage),
    data: { seo: LANDING_SEO },
  },
  {
    path: 'login',
    loadComponent: () => import('./features/auth/auth-page').then((m) => m.AuthPage),
    data: {
      mode: 'login',
      seo: {
        title: 'Giriş Yap — OdivonCyberReady',
        description: 'OdivonCyberReady siber dayanıklılık ve uyumluluk operasyon merkezine güvenli giriş yapın.',
        robots: 'noindex, follow',
        canonicalPath: '/login',
      } satisfies RouteSeoData,
    },
  },
  {
    path: 'register',
    loadComponent: () => import('./features/auth/auth-page').then((m) => m.AuthPage),
    data: {
      mode: 'register',
      seo: {
        title: 'Hesap Oluştur — OdivonCyberReady',
        description: 'OdivonCyberReady çalışma alanınızı oluşturun ve siber uyumluluk süreçlerinizi başlatın.',
        robots: 'noindex, follow',
        canonicalPath: '/register',
      } satisfies RouteSeoData,
    },
  },
  {
    path: '',
    canActivate: [authGuard],
    loadComponent: () => import('./layout/app-shell').then((m) => m.AppShell),
    children: [
      {
        path: 'overview',
        loadComponent: () =>
          import('./features/workspace/workspace-page').then((m) => m.WorkspacePage),
        data: {
          view: 'overview',
          seo: {
            title: 'Genel Bakış — OdivonCyberReady',
            description: 'Siber dayanıklılık genel bakış ve canlı uyum radarı.',
            robots: 'noindex, nofollow',
            canonicalPath: '/overview',
          } satisfies RouteSeoData,
        },
      },
      ...PRODUCT_NAVIGATION.map((item) => ({
        path: item.path,
        loadComponent: () =>
          import('./features/workspace/workspace-page').then((m) => m.WorkspacePage),
        data: {
          view: 'domain',
          section: item.key,
          seo: {
            title: `${item.title} — OdivonCyberReady`,
            description: item.description,
            robots: 'noindex, nofollow',
            canonicalPath: `/${item.path}`,
          } satisfies RouteSeoData,
        },
      })),
      {
        path: 'activity',
        loadComponent: () =>
          import('./features/workspace/workspace-page').then((m) => m.WorkspacePage),
        data: {
          view: 'activity',
          seo: {
            title: 'Aktiviteler ve Denetim İzi — OdivonCyberReady',
            description: 'Ekip ve sistem tarafından gerçekleştirilen son denetim kayıtları.',
            robots: 'noindex, nofollow',
            canonicalPath: '/activity',
          } satisfies RouteSeoData,
        },
      },
      {
        path: 'settings',
        loadComponent: () =>
          import('./features/workspace/workspace-page').then((m) => m.WorkspacePage),
        data: {
          view: 'settings',
          seo: {
            title: 'Ayarlar — OdivonCyberReady',
            description: 'Çalışma alanı, bildirim ve entegrasyon tercihleri.',
            robots: 'noindex, nofollow',
            canonicalPath: '/settings',
          } satisfies RouteSeoData,
        },
      },
    ],
  },
  { path: '**', redirectTo: '' },
];
