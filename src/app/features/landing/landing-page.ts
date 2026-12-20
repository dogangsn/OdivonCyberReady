import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthStore } from '../../core/auth/auth-store';
import { PRODUCT_NAVIGATION } from '../../domain/domain-navigation';
import { PRODUCT } from '../../domain/product-manifest';

interface FaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

interface WorkflowStep {
  readonly number: string;
  readonly title: string;
  readonly description: string;
  readonly icon: string;
}

interface EnterpriseHighlight {
  readonly title: string;
  readonly description: string;
  readonly icon: string;
}

@Component({
  selector: 'app-landing-page',
  imports: [RouterLink],
  template: `
    <div class="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#0b1120] dark:text-slate-100">
      <a
        href="#landing-main"
        class="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[80] odv-btn-primary"
      >
        İçeriğe geç
      </a>

      <!-- Sticky Header -->
      <header
        class="sticky top-0 z-30 border-b border-slate-200/80 bg-white/85 backdrop-blur-md dark:border-slate-800/80 dark:bg-[#0b1120]/85"
      >
        <div class="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
          <a routerLink="/" class="flex items-center gap-3 text-inherit no-underline">
            <span
              class="grid size-10 place-items-center rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-700 text-white shadow-lg shadow-violet-600/20"
            >
              <span class="material-symbols-rounded" aria-hidden="true">verified_user</span>
            </span>
            <div>
              <strong class="block text-base font-black tracking-tight">{{ product.name }}</strong>
              <span class="block text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                Odivon Siber Dayanıklılık
              </span>
            </div>
          </a>

          <nav aria-label="Tanıtım menüsü" class="hidden items-center gap-6 text-sm font-semibold text-slate-600 dark:text-slate-300 md:flex">
            <a href="#moduller" class="transition hover:text-violet-600 dark:hover:text-violet-400">Modüller</a>
            <a href="#mevzuat" class="transition hover:text-violet-600 dark:hover:text-violet-400">Mevzuat</a>
            <a href="#nasil-calisir" class="transition hover:text-violet-600 dark:hover:text-violet-400">Nasıl Çalışır</a>
            <a href="#sss" class="transition hover:text-violet-600 dark:hover:text-violet-400">SSS</a>
          </nav>

          <div class="flex items-center gap-2">
            <button
              type="button"
              class="odv-icon-btn"
              (click)="toggleTheme()"
              [attr.aria-label]="dark() ? 'Açık temaya geç' : 'Koyu temaya geç'"
            >
              <span class="material-symbols-rounded" aria-hidden="true">
                {{ dark() ? 'light_mode' : 'dark_mode' }}
              </span>
            </button>
            @if (auth.isAuthenticated()) {
              <a routerLink="/overview" class="odv-btn-primary text-sm">
                <span class="material-symbols-rounded" aria-hidden="true">dashboard</span>
                Operasyon Merkezi
              </a>
            } @else {
              <a routerLink="/login" class="odv-btn-ghost hidden text-sm sm:inline-flex">Giriş Yap</a>
              <a routerLink="/register" class="odv-btn-primary text-sm">Ücretsiz Başla</a>
            }
          </div>
        </div>
      </header>

      <main id="landing-main">
        <!-- Hero Section -->
        <section class="relative overflow-hidden pb-16 pt-12 sm:pb-24 sm:pt-20">
          <div
            aria-hidden="true"
            class="pointer-events-none absolute -top-24 end-1/4 size-[30rem] rounded-full bg-violet-500/15 blur-3xl dark:bg-violet-600/20"
          ></div>
          <div
            aria-hidden="true"
            class="pointer-events-none absolute -bottom-24 start-1/4 size-[26rem] rounded-full bg-indigo-500/10 blur-3xl dark:bg-indigo-600/15"
          ></div>

          <div class="relative mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1.1fr_.9fr] lg:items-center lg:px-8">
            <div>
              <div
                class="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-3.5 py-1.5 text-xs font-extrabold text-violet-700 dark:border-violet-800/70 dark:bg-violet-950/60 dark:text-violet-300"
              >
                <span class="size-2 rounded-full bg-emerald-500"></span>
                NIS2 · ISO 27001 · KVKK · DORA Uyumluluk Merkezi
              </div>

              <h1 class="m-0 text-4xl font-black leading-[1.1] tracking-tight text-slate-950 dark:text-white sm:text-5xl lg:text-6xl">
                Siber riski görünür,
                <span class="bg-gradient-to-r from-violet-600 to-indigo-500 bg-clip-text text-transparent dark:from-violet-400 dark:to-sky-400">
                  uyum aksiyonlarını
                </span>
                ölçülebilir kılın.
              </h1>

              <p class="mt-6 max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-300 sm:text-lg">
                Varlık envanteri, ISO 27001 &amp; NIS2 güvenlik kontrolleri, CVE zafiyet takibi,
                siber olay müdahalesi ve iş sürekliliği tatbikatlarını tek bir kanıta dayalı
                operasyon merkezinde birleştirin.
              </p>

              <div class="mt-8 flex flex-wrap items-center gap-3">
                @if (auth.isAuthenticated()) {
                  <a routerLink="/overview" class="odv-btn-primary px-6 py-3 text-sm sm:text-base">
                    <span class="material-symbols-rounded" aria-hidden="true">rocket_launch</span>
                    Çalışma Alanını Aç
                  </a>
                } @else {
                  <a routerLink="/register" class="odv-btn-primary px-6 py-3 text-sm sm:text-base">
                    <span class="material-symbols-rounded" aria-hidden="true">rocket_launch</span>
                    Ücretsiz Hesap Oluştur
                  </a>
                }
                <button
                  type="button"
                  class="odv-btn-ghost border border-slate-300 bg-white px-5 py-3 text-sm dark:border-slate-700 dark:bg-slate-900 sm:text-base"
                  (click)="launchDemo()"
                >
                  <span class="material-symbols-rounded text-violet-600 dark:text-violet-400" aria-hidden="true">
                    play_circle
                  </span>
                  Canlı Demoyu İncele
                </button>
              </div>

              <dl class="mt-10 grid max-w-xl grid-cols-3 gap-4 border-t border-slate-200 pt-6 dark:border-slate-800">
                <div>
                  <dt class="text-xs font-semibold text-slate-500 dark:text-slate-400">Çekirdek Modül</dt>
                  <dd class="m-0 mt-1 text-2xl font-black text-slate-950 dark:text-white">5 Modül</dd>
                </div>
                <div>
                  <dt class="text-xs font-semibold text-slate-500 dark:text-slate-400">Çoklu Dil &amp; RTL</dt>
                  <dd class="m-0 mt-1 text-2xl font-black text-slate-950 dark:text-white">8 Dil</dd>
                </div>
                <div>
                  <dt class="text-xs font-semibold text-slate-500 dark:text-slate-400">Denetim İzi</dt>
                  <dd class="m-0 mt-1 text-2xl font-black text-slate-950 dark:text-white">%100 Kanıt</dd>
                </div>
              </dl>
            </div>

            <!-- Live Compliance Radar Visual Preview -->
            <div class="relative">
              <div
                class="odv-card overflow-hidden border-slate-800 bg-gradient-to-br from-slate-950 via-violet-950 to-slate-900 p-6 text-white shadow-2xl"
              >
                <div class="flex items-center justify-between border-b border-white/10 pb-4">
                  <div class="flex items-center gap-2.5">
                    <span class="size-2.5 animate-pulse rounded-full bg-emerald-400"></span>
                    <span class="text-xs font-extrabold uppercase tracking-wider text-emerald-300">
                      Canlı Uyum Radarı
                    </span>
                  </div>
                  <span class="rounded-full bg-white/10 px-2.5 py-1 font-mono text-[11px] text-violet-200">
                    cyberready.odivon.com
                  </span>
                </div>

                <div class="mt-5 grid grid-cols-2 gap-3">
                  <div class="rounded-2xl bg-white/10 p-4 backdrop-blur">
                    <span class="text-[11px] font-semibold text-slate-300">Genel Uyum Skoru</span>
                    <strong class="mt-1 block text-3xl font-black text-emerald-300">%92</strong>
                    <span class="mt-1 block text-[11px] text-slate-400">ISO 27001 &amp; NIS2</span>
                  </div>
                  <div class="rounded-2xl bg-white/10 p-4 backdrop-blur">
                    <span class="text-[11px] font-semibold text-slate-300">Takip Edilen Varlık</span>
                    <strong class="mt-1 block text-3xl font-black">1.248</strong>
                    <span class="mt-1 block text-[11px] text-slate-400">32 lokasyon · Bulut &amp; On-Prem</span>
                  </div>
                </div>

                <div class="mt-4 space-y-2.5">
                  <div class="flex items-center justify-between rounded-xl bg-white/5 px-4 py-3">
                    <div class="flex items-center gap-3">
                      <span class="material-symbols-rounded text-violet-300" aria-hidden="true">policy</span>
                      <div>
                        <strong class="block text-xs">ISO 27001 A.8.8 Teknik Zafiyet Yönetimi</strong>
                        <span class="text-[11px] text-slate-400">Kanıt onaylandı · Denetime hazır</span>
                      </div>
                    </div>
                    <span class="rounded-full bg-emerald-400/15 px-2.5 py-0.5 text-[11px] font-bold text-emerald-300">
                      Uyumlu
                    </span>
                  </div>
                  <div class="flex items-center justify-between rounded-xl bg-white/5 px-4 py-3">
                    <div class="flex items-center gap-3">
                      <span class="material-symbols-rounded text-amber-300" aria-hidden="true">bug_report</span>
                      <div>
                        <strong class="block text-xs">CVE-2026-1842 · CVSS 9.1</strong>
                        <span class="text-[11px] text-slate-400">API Gateway · Yama planlandı</span>
                      </div>
                    </div>
                    <span class="rounded-full bg-amber-400/15 px-2.5 py-0.5 text-[11px] font-bold text-amber-300">
                      Takipte
                    </span>
                  </div>
                  <div class="flex items-center justify-between rounded-xl bg-white/5 px-4 py-3">
                    <div class="flex items-center gap-3">
                      <span class="material-symbols-rounded text-sky-300" aria-hidden="true">settings_backup_restore</span>
                      <div>
                        <strong class="block text-xs">DR Tatbikatı · RTO 2 sa / RPO 15 dk</strong>
                        <span class="text-[11px] text-slate-400">Son test 96 dk · Başarılı</span>
                      </div>
                    </div>
                    <span class="rounded-full bg-sky-400/15 px-2.5 py-0.5 text-[11px] font-bold text-sky-300">
                      Hazır
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- Compliance Standards Strip -->
        <section
          id="mevzuat"
          aria-labelledby="standards-heading"
          class="border-y border-slate-200 bg-white py-10 dark:border-slate-800 dark:bg-slate-900/60"
        >
          <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2
              id="standards-heading"
              class="m-0 text-center text-xs font-extrabold uppercase tracking-[.2em] text-slate-500 dark:text-slate-400"
            >
              Desteklenen Standart ve Mevzuat Çerçeveleri
            </h2>
            <ul class="mt-6 flex flex-wrap items-center justify-center gap-3 p-0 list-none">
              @for (framework of frameworks; track framework) {
                <li
                  class="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-extrabold text-slate-700 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200"
                >
                  {{ framework }}
                </li>
              }
            </ul>
          </div>
        </section>

        <!-- 5 Core Modules -->
        <section id="moduller" aria-labelledby="modules-heading" class="py-16 sm:py-24">
          <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div class="mx-auto max-w-2xl text-center">
              <span class="text-xs font-extrabold uppercase tracking-[.2em] text-violet-600 dark:text-violet-400">
                Uçtan Uca Siber Dayanıklılık
              </span>
              <h2 id="modules-heading" class="mb-3 mt-3 text-3xl font-black tracking-tight sm:text-4xl">
                Beş modülde tam denetim hazırlığı
              </h2>
              <p class="m-0 text-sm leading-6 text-slate-600 dark:text-slate-300 sm:text-base">
                Dağınık Excel tablolarını bırakın. Varlıklarınızdan kurtarma tatbikatlarına kadar
                tüm siber güvenlik operasyonlarını standartlaştırılmış tek platformda yönetin.
              </p>
            </div>

            <div class="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              @for (item of modules; track item.key) {
                <article class="odv-card flex flex-col justify-between p-6 transition hover:-translate-y-0.5">
                  <div>
                    <span
                      class="grid size-12 place-items-center rounded-2xl bg-violet-50 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300"
                    >
                      <span class="material-symbols-rounded" aria-hidden="true">{{ item.icon }}</span>
                    </span>
                    <h3 class="mb-2 mt-5 text-lg font-black text-slate-950 dark:text-white">
                      {{ item.title }}
                    </h3>
                    <p class="m-0 text-sm leading-6 text-slate-600 dark:text-slate-300">
                      {{ item.description }}
                    </p>
                  </div>
                  <div class="mt-6 flex items-center gap-1.5 text-xs font-bold text-violet-600 dark:text-violet-400">
                    <span>{{ item.label }}</span>
                    <span class="material-symbols-rounded directional-icon !text-base" aria-hidden="true">
                      arrow_forward
                    </span>
                  </div>
                </article>
              }

              <!-- 6th Summary Card -->
              <article
                class="odv-card flex flex-col justify-between bg-gradient-to-br from-violet-600 to-indigo-700 p-6 text-white"
              >
                <div>
                  <span class="grid size-12 place-items-center rounded-2xl bg-white/15">
                    <span class="material-symbols-rounded" aria-hidden="true">auto_awesome</span>
                  </span>
                  <h3 class="mb-2 mt-5 text-lg font-black">Canlı Demo ile Hemen Keşfedin</h3>
                  <p class="m-0 text-sm leading-6 text-violet-100">
                    Kayıt oluşturma formları, filtreleme, kanıt ekleme ve denetim izi ekranlarını
                    kurulum gerekmeden şimdi inceleyin.
                  </p>
                </div>
                <button
                  type="button"
                  class="mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-extrabold text-violet-700 transition hover:bg-violet-50"
                  (click)="launchDemo()"
                >
                  <span class="material-symbols-rounded" aria-hidden="true">play_circle</span>
                  Demoyu Başlat
                </button>
              </article>
            </div>
          </div>
        </section>

        <!-- How It Works -->
        <section
          id="nasil-calisir"
          aria-labelledby="workflow-heading"
          class="border-y border-slate-200 bg-white py-16 dark:border-slate-800 dark:bg-slate-900/50 sm:py-24"
        >
          <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div class="mx-auto max-w-2xl text-center">
              <span class="text-xs font-extrabold uppercase tracking-[.2em] text-violet-600 dark:text-violet-400">
                Operasyon Akışı
              </span>
              <h2 id="workflow-heading" class="mb-3 mt-3 text-3xl font-black tracking-tight sm:text-4xl">
                3 adımda ölçülebilir siber hazırlık
              </h2>
            </div>

            <div class="mt-12 grid gap-6 lg:grid-cols-3">
              @for (step of workflowSteps; track step.number) {
                <article class="odv-card p-6">
                  <div class="flex items-center justify-between">
                    <span class="font-mono text-xs font-extrabold text-violet-600 dark:text-violet-400">
                      ADIM {{ step.number }}
                    </span>
                    <span
                      class="grid size-10 place-items-center rounded-xl bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-violet-300"
                    >
                      <span class="material-symbols-rounded" aria-hidden="true">{{ step.icon }}</span>
                    </span>
                  </div>
                  <h3 class="mb-2 mt-4 text-lg font-black">{{ step.title }}</h3>
                  <p class="m-0 text-sm leading-6 text-slate-600 dark:text-slate-300">
                    {{ step.description }}
                  </p>
                </article>
              }
            </div>

            <div class="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              @for (item of highlights; track item.title) {
                <div class="rounded-2xl border border-slate-200/80 bg-slate-50/80 p-5 dark:border-slate-800 dark:bg-slate-900">
                  <span class="material-symbols-rounded text-violet-600 dark:text-violet-400" aria-hidden="true">
                    {{ item.icon }}
                  </span>
                  <h3 class="mb-1.5 mt-3 text-sm font-black">{{ item.title }}</h3>
                  <p class="m-0 text-xs leading-5 text-slate-600 dark:text-slate-400">
                    {{ item.description }}
                  </p>
                </div>
              }
            </div>
          </div>
        </section>

        <!-- FAQ Section -->
        <section id="sss" aria-labelledby="faq-heading" class="py-16 sm:py-24">
          <div class="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <div class="text-center">
              <span class="text-xs font-extrabold uppercase tracking-[.2em] text-violet-600 dark:text-violet-400">
                Sık Sorulan Sorular
              </span>
              <h2 id="faq-heading" class="mb-3 mt-3 text-3xl font-black tracking-tight sm:text-4xl">
                Merak edilenler
              </h2>
            </div>

            <div class="mt-10 space-y-3">
              @for (item of faqs; track item.id) {
                <article class="odv-card overflow-hidden">
                  <h3 class="m-0">
                    <button
                      type="button"
                      class="flex w-full items-center justify-between gap-4 bg-transparent px-6 py-5 text-start text-sm font-extrabold text-slate-900 dark:text-white sm:text-base"
                      [attr.aria-expanded]="openFaq() === item.id"
                      [attr.aria-controls]="'faq-panel-' + item.id"
                      (click)="toggleFaq(item.id)"
                    >
                      <span>{{ item.question }}</span>
                      <span
                        class="material-symbols-rounded shrink-0 text-violet-600 transition-transform dark:text-violet-400"
                        [class.rotate-180]="openFaq() === item.id"
                        aria-hidden="true"
                      >
                        expand_more
                      </span>
                    </button>
                  </h3>
                  @if (openFaq() === item.id) {
                    <div
                      [id]="'faq-panel-' + item.id"
                      class="border-t border-slate-100 px-6 pb-5 pt-4 text-sm leading-6 text-slate-600 dark:border-slate-800 dark:text-slate-300"
                    >
                      {{ item.answer }}
                    </div>
                  }
                </article>
              }
            </div>
          </div>
        </section>

        <!-- Final CTA -->
        <section aria-labelledby="cta-heading" class="pb-20">
          <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div
              class="overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-violet-950 to-indigo-950 px-6 py-12 text-center text-white shadow-2xl sm:px-12 sm:py-16"
            >
              <h2 id="cta-heading" class="m-0 text-3xl font-black tracking-tight sm:text-4xl">
                Siber dayanıklılık operasyonunuzu bugün başlatın
              </h2>
              <p class="mx-auto mt-4 max-w-2xl text-sm leading-6 text-slate-300 sm:text-base">
                Denetim baskısını son güne bırakmayın. OdivonCyberReady ile tüm varlık, kontrol,
                zafiyet ve olay hazırlık süreçlerinizi tek merkezden yönetin.
              </p>
              <div class="mt-8 flex flex-wrap items-center justify-center gap-3">
                <a routerLink="/register" class="odv-btn-primary px-6 py-3 text-sm sm:text-base">
                  Ücretsiz Çalışma Alanı Oluştur
                </a>
                <button
                  type="button"
                  class="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/15 sm:text-base"
                  (click)="launchDemo()"
                >
                  Demo Hesabıyla İncele
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <!-- Footer -->
      <footer class="border-t border-slate-200 bg-white py-10 dark:border-slate-800 dark:bg-slate-950">
        <div
          class="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-xs text-slate-500 dark:text-slate-400 sm:flex-row sm:px-6 lg:px-8"
        >
          <div class="flex items-center gap-2.5">
            <span class="font-black text-slate-900 dark:text-white">{{ product.name }}</span>
            <span>·</span>
            <span>Odivon Güvenli Bulut Altyapısı</span>
          </div>
          <nav aria-label="Alt bilgi bağlantıları" class="flex flex-wrap items-center gap-5 font-semibold">
            <a href="#moduller" class="hover:text-violet-600 dark:hover:text-violet-400">Modüller</a>
            <a href="#mevzuat" class="hover:text-violet-600 dark:hover:text-violet-400">Mevzuat</a>
            <a href="#sss" class="hover:text-violet-600 dark:hover:text-violet-400">SSS</a>
            <a routerLink="/login" class="hover:text-violet-600 dark:hover:text-violet-400">Giriş Yap</a>
            <a
              href="https://odivon.com"
              target="_blank"
              rel="noopener noreferrer"
              class="hover:text-violet-600 dark:hover:text-violet-400"
            >
              odivon.com
            </a>
          </nav>
        </div>
      </footer>
    </div>
  `,
})
export class LandingPage {
  readonly product = PRODUCT;
  readonly modules = PRODUCT_NAVIGATION;
  readonly auth = inject(AuthStore);
  private readonly router = inject(Router);

  readonly dark = signal(localStorage.getItem('odivon:theme') === 'dark');
  readonly openFaq = signal<string | null>('standards');

  readonly frameworks = [
    'ISO/IEC 27001:2022',
    'NIS2 Direktifi',
    'KVKK Teknik Tedbirler',
    'NIST CSF 2.0',
    'DORA Dayanıklılık',
  ] as const;

  readonly workflowSteps: readonly WorkflowStep[] = [
    {
      number: '01',
      title: 'Varlık ve Kapsam Envanteri',
      description:
        'Kritik sunucu, uygulama, ağ cihazı ve bulut servislerini sahip ekip ve veri sınıfı ile kayıt altına alın.',
      icon: 'dns',
    },
    {
      number: '02',
      title: 'Kontrol ve Zafiyet Takibi',
      description:
        'ISO 27001 / NIS2 kontrollerini ve CVE zafiyetlerini öncelik, yama penceresi ve sorumlu atamasıyla yönetin.',
      icon: 'fact_check',
    },
    {
      number: '03',
      title: 'Olay Müdahale ve Kanıt Paketi',
      description:
        'SEV-1..4 olay kayıtları, RTO/RPO kurtarma tatbikatları ve kanıt dosyalarıyla her an denetime hazır kalın.',
      icon: 'verified_user',
    },
  ];

  readonly highlights: readonly EnterpriseHighlight[] = [
    {
      icon: 'history',
      title: 'Kanıta Dayalı Denetim İzi',
      description: 'Her kayıt güncellemesi, belge yüklemesi ve onay adımı zaman damgasıyla izlenir.',
    },
    {
      icon: 'translate',
      title: '8 Dil ve RTL Desteği',
      description: 'Türkçe, İngilizce, Almanca, Fransızca, İspanyolca, İtalyanca, Felemenkçe ve Arapça RTL.',
    },
    {
      icon: 'accessibility_new',
      title: 'WCAG AA Erişilebilirlik',
      description: 'Klavye navigasyonu, yüksek kontrast ve ekran okuyucu uyumlu modern arayüz.',
    },
    {
      icon: 'cloud_done',
      title: 'Cloudflare Edge Hızı',
      description: 'Küresel CDN, otomatik sürüm güncellemesi ve MainAPI senkronizasyon mimarisi.',
    },
  ];

  readonly faqs: readonly FaqItem[] = [
    {
      id: 'standards',
      question: 'OdivonCyberReady hangi standart ve mevzuatları destekler?',
      answer:
        'ISO/IEC 27001:2022, NIS2 Direktifi, NIST CSF 2.0, DORA ve KVKK teknik tedbirleri için kontrol setleri, kanıt yönetimi ve denetim izi sunar.',
    },
    {
      id: 'demo',
      question: 'Kurulum yapmadan platformu deneyebilir miyiz?',
      answer:
        'Evet. Tanıtım sayfasından tek tıkla canlı demo çalışma alanına girerek tüm modülleri, formları ve uyum radarını anında inceleyebilirsiniz.',
    },
    {
      id: 'evidence',
      question: 'Zafiyet ve olay kayıtlarında kanıt saklama nasıl çalışır?',
      answer:
        'Her varlık, kontrol, CVE bulgusu ve olay kaydına PDF veya görsel kanıt dosyaları, sorumlu kişi, öncelik ve son tarih atanarak tam denetim izi oluşturulur.',
    },
    {
      id: 'languages',
      question: 'Çoklu dil ve uluslararası ekip desteği var mı?',
      answer:
        'OdivonCyberReady Türkçe dahil 8 dil ve Arapça RTL arayüz desteği ile çok lokasyonlu ekiplerin aynı platformda çalışmasını sağlar.',
    },
  ];

  constructor() {
    document.documentElement.classList.toggle('dark', this.dark());
  }

  toggleTheme(): void {
    this.dark.update((v) => !v);
    document.documentElement.classList.toggle('dark', this.dark());
    localStorage.setItem('odivon:theme', this.dark() ? 'dark' : 'light');
  }

  toggleFaq(id: string): void {
    this.openFaq.update((current) => (current === id ? null : id));
  }

  launchDemo(): void {
    this.auth.continueDemo();
    void this.router.navigateByUrl('/overview');
  }
}
