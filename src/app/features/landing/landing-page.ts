import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthStore } from '../../core/auth/auth-store';
import { PRODUCT_NAVIGATION } from '../../domain/domain-navigation';
import { PRODUCT } from '../../domain/product-manifest';

type PreviewTab = 'radar' | 'vulnerabilities' | 'recovery';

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
    <div class="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#070b14] dark:text-slate-100">
      <a
        href="#landing-main"
        class="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[80] odv-btn-primary"
      >
        İçeriğe geç
      </a>

      <!-- Top Dark Hero + Glass Navbar Wrapper -->
      <div class="relative overflow-hidden bg-[#060916] text-white">
        <div aria-hidden="true" class="odv-cyber-grid pointer-events-none absolute inset-0 opacity-60"></div>
        <div
          aria-hidden="true"
          class="pointer-events-none absolute -top-40 start-1/2 h-[34rem] w-[54rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-violet-600/30 via-indigo-500/25 to-cyan-500/20 blur-3xl"
        ></div>
        <div
          aria-hidden="true"
          class="pointer-events-none absolute -bottom-32 end-0 size-[26rem] rounded-full bg-fuchsia-600/15 blur-3xl"
        ></div>

        <!-- Sticky Glass Header -->
        <header class="sticky top-0 z-30 border-b border-white/10 bg-[#060916]/75 backdrop-blur-xl">
          <div class="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
            <a routerLink="/" class="flex items-center gap-3 text-white no-underline">
              <span
                class="relative grid size-10 place-items-center rounded-2xl bg-gradient-to-br from-violet-500 via-indigo-600 to-cyan-500 text-white shadow-lg shadow-violet-600/30"
              >
                <span class="material-symbols-rounded" aria-hidden="true">verified_user</span>
                <span class="absolute -bottom-0.5 -end-0.5 size-2.5 rounded-full bg-emerald-400 ring-2 ring-[#060916]"></span>
              </span>
              <div>
                <strong class="block text-base font-black tracking-tight">{{ product.name }}</strong>
                <span class="block text-[11px] font-semibold text-slate-400">
                  Odivon Siber Dayanıklılık
                </span>
              </div>
            </a>

            <nav aria-label="Tanıtım menüsü" class="hidden items-center gap-1 rounded-full border border-white/10 bg-white/5 p-1 text-xs font-bold text-slate-300 md:flex">
              <a href="#moduller" class="rounded-full px-4 py-2 transition hover:bg-white/10 hover:text-white">Modüller</a>
              <a href="#mevzuat" class="rounded-full px-4 py-2 transition hover:bg-white/10 hover:text-white">Mevzuat</a>
              <a href="#nasil-calisir" class="rounded-full px-4 py-2 transition hover:bg-white/10 hover:text-white">Nasıl Çalışır</a>
              <a href="#sss" class="rounded-full px-4 py-2 transition hover:bg-white/10 hover:text-white">SSS</a>
            </nav>

            <div class="flex items-center gap-2">
              <button
                type="button"
                class="inline-grid size-10 place-items-center rounded-xl border border-white/10 bg-white/5 text-slate-200 transition hover:bg-white/10"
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
                <a
                  routerLink="/login"
                  class="hidden rounded-xl px-4 py-2.5 text-sm font-bold text-slate-200 transition hover:bg-white/10 hover:text-white sm:inline-flex"
                >
                  Giriş Yap
                </a>
                <a routerLink="/register" class="odv-btn-primary text-sm">Ücretsiz Başla</a>
              }
            </div>
          </div>
        </header>

        <!-- Hero Content -->
        <section class="relative pb-20 pt-14 sm:pb-28 sm:pt-20">
          <div class="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1.08fr_.92fr] lg:items-center lg:px-8">
            <div>
              <div
                class="mb-6 inline-flex items-center gap-2.5 rounded-full border border-violet-400/25 bg-violet-500/10 px-4 py-1.5 text-xs font-bold text-violet-200 backdrop-blur"
              >
                <span class="relative flex size-2">
                  <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
                  <span class="relative inline-flex size-2 rounded-full bg-emerald-400"></span>
                </span>
                NIS2 · ISO 27001 · KVKK · DORA Hazırlık Platformu
              </div>

              <h1 class="m-0 text-4xl font-black leading-[1.06] tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.5rem]">
                Siber riski görünür,
                <span class="bg-gradient-to-r from-violet-400 via-indigo-300 to-cyan-300 bg-clip-text text-transparent">
                  uyum aksiyonlarını
                </span>
                ölçülebilir kılın.
              </h1>

              <p class="mt-6 max-w-xl text-base leading-7 text-slate-300 sm:text-lg">
                Dijital varlık envanteri, ISO 27001 &amp; NIS2 kontrolleri, CVE zafiyet takibi,
                siber olay müdahalesi ve iş sürekliliği tatbikatlarını tek bir kanıta dayalı
                komuta merkezinde yönetin.
              </p>

              <div class="mt-8 flex flex-wrap items-center gap-3">
                @if (auth.isAuthenticated()) {
                  <a routerLink="/overview" class="odv-btn-primary px-6 py-3.5 text-sm sm:text-base">
                    <span class="material-symbols-rounded" aria-hidden="true">rocket_launch</span>
                    Çalışma Alanını Aç
                  </a>
                } @else {
                  <a routerLink="/register" class="odv-btn-primary px-6 py-3.5 text-sm sm:text-base">
                    <span class="material-symbols-rounded" aria-hidden="true">rocket_launch</span>
                    Ücretsiz Hesap Oluştur
                  </a>
                }
                <button
                  type="button"
                  class="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-bold text-white backdrop-blur transition hover:border-white/30 hover:bg-white/10 sm:text-base"
                  (click)="launchDemo()"
                >
                  <span class="material-symbols-rounded text-cyan-300" aria-hidden="true">play_circle</span>
                  Canlı Demoyu İncele
                </button>
              </div>

              <dl class="mt-10 grid max-w-lg grid-cols-3 gap-5 border-t border-white/10 pt-6">
                <div>
                  <dt class="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Modül</dt>
                  <dd class="m-0 mt-1 text-2xl font-black text-white">5 Çekirdek</dd>
                </div>
                <div>
                  <dt class="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Dil &amp; RTL</dt>
                  <dd class="m-0 mt-1 text-2xl font-black text-white">8 Dil</dd>
                </div>
                <div>
                  <dt class="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Denetim</dt>
                  <dd class="m-0 mt-1 text-2xl font-black text-emerald-300">%100 Kanıt</dd>
                </div>
              </dl>
            </div>

            <!-- Interactive Executive Cyber Command Window -->
            <div class="relative">
              <div
                aria-hidden="true"
                class="pointer-events-none absolute -inset-1 rounded-[1.6rem] bg-gradient-to-tr from-violet-500/30 via-indigo-500/10 to-cyan-400/30 blur-lg"
              ></div>
              <div class="odv-glass relative overflow-hidden shadow-2xl">
                <!-- Window Chrome -->
                <div class="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-5 py-3.5">
                  <div class="flex items-center gap-2">
                    <span class="size-2.5 rounded-full bg-rose-400/80"></span>
                    <span class="size-2.5 rounded-full bg-amber-400/80"></span>
                    <span class="size-2.5 rounded-full bg-emerald-400/80"></span>
                    <span class="ms-2 font-mono text-[11px] text-slate-400">cyberready.odivon.com</span>
                  </div>
                  <span class="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/15 px-2.5 py-0.5 text-[10px] font-extrabold text-emerald-300">
                    <span class="size-1.5 rounded-full bg-emerald-400"></span>
                    CANLI RADAR
                  </span>
                </div>

                <!-- Interactive Preview Tabs -->
                <div class="flex gap-1.5 border-b border-white/10 px-5 py-3" role="tablist" aria-label="Önizleme sekmeleri">
                  <button
                    type="button"
                    role="tab"
                    [attr.aria-selected]="activePreviewTab() === 'radar'"
                    class="rounded-lg px-3 py-1.5 text-xs font-bold transition"
                    [class.bg-violet-500/25]="activePreviewTab() === 'radar'"
                    [class.text-white]="activePreviewTab() === 'radar'"
                    [class.text-slate-400]="activePreviewTab() !== 'radar'"
                    (click)="activePreviewTab.set('radar')"
                  >
                    Uyum Radarı
                  </button>
                  <button
                    type="button"
                    role="tab"
                    [attr.aria-selected]="activePreviewTab() === 'vulnerabilities'"
                    class="rounded-lg px-3 py-1.5 text-xs font-bold transition"
                    [class.bg-violet-500/25]="activePreviewTab() === 'vulnerabilities'"
                    [class.text-white]="activePreviewTab() === 'vulnerabilities'"
                    [class.text-slate-400]="activePreviewTab() !== 'vulnerabilities'"
                    (click)="activePreviewTab.set('vulnerabilities')"
                  >
                    Zafiyetler (CVE)
                  </button>
                  <button
                    type="button"
                    role="tab"
                    [attr.aria-selected]="activePreviewTab() === 'recovery'"
                    class="rounded-lg px-3 py-1.5 text-xs font-bold transition"
                    [class.bg-violet-500/25]="activePreviewTab() === 'recovery'"
                    [class.text-white]="activePreviewTab() === 'recovery'"
                    [class.text-slate-400]="activePreviewTab() !== 'recovery'"
                    (click)="activePreviewTab.set('recovery')"
                  >
                    Olay &amp; Kurtarma
                  </button>
                </div>

                <!-- Tab Panels -->
                <div class="p-5">
                  @if (activePreviewTab() === 'radar') {
                    <div class="grid grid-cols-2 gap-3">
                      <div class="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                        <span class="text-[11px] font-semibold text-slate-400">Genel Uyum Skoru</span>
                        <div class="mt-1 flex items-baseline gap-2">
                          <strong class="text-3xl font-black text-emerald-300">%92</strong>
                          <span class="text-[11px] font-bold text-emerald-400">+4.2%</span>
                        </div>
                        <div class="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
                          <div class="h-full w-[92%] rounded-full bg-gradient-to-r from-violet-400 to-emerald-400"></div>
                        </div>
                      </div>
                      <div class="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                        <span class="text-[11px] font-semibold text-slate-400">Dijital Varlıklar</span>
                        <div class="mt-1 flex items-baseline gap-2">
                          <strong class="text-3xl font-black text-white">1.248</strong>
                          <span class="text-[11px] font-bold text-cyan-300">32 tesis</span>
                        </div>
                        <div class="mt-3 flex gap-1.5 text-[10px] font-bold text-slate-300">
                          <span class="rounded bg-white/10 px-1.5 py-0.5">Bulut</span>
                          <span class="rounded bg-white/10 px-1.5 py-0.5">Sunucu</span>
                          <span class="rounded bg-white/10 px-1.5 py-0.5">API</span>
                        </div>
                      </div>
                    </div>

                    <div class="mt-4 space-y-2.5">
                      <div class="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
                        <div class="flex items-center justify-between text-xs font-bold">
                          <span>ISO/IEC 27001:2022</span>
                          <span class="text-emerald-300">%94</span>
                        </div>
                        <div class="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
                          <div class="h-full w-[94%] rounded-full bg-emerald-400"></div>
                        </div>
                      </div>
                      <div class="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
                        <div class="flex items-center justify-between text-xs font-bold">
                          <span>NIS2 Direktifi Kontrolleri</span>
                          <span class="text-violet-300">%89</span>
                        </div>
                        <div class="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
                          <div class="h-full w-[89%] rounded-full bg-violet-400"></div>
                        </div>
                      </div>
                      <div class="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
                        <div class="flex items-center justify-between text-xs font-bold">
                          <span>KVKK Teknik Tedbirler</span>
                          <span class="text-cyan-300">%96</span>
                        </div>
                        <div class="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
                          <div class="h-full w-[96%] rounded-full bg-cyan-400"></div>
                        </div>
                      </div>
                    </div>
                  } @else if (activePreviewTab() === 'vulnerabilities') {
                    <div class="space-y-3">
                      <div class="flex items-center justify-between rounded-xl border border-rose-500/30 bg-rose-500/10 p-4">
                        <div>
                          <span class="font-mono text-[11px] font-bold text-rose-300">CVE-2026-1842 · CVSS 9.1</span>
                          <strong class="mt-0.5 block text-sm text-white">Müşteri API Gateway</strong>
                          <span class="text-xs text-slate-300">Yama penceresi: 26.10 · Platform Ekibi</span>
                        </div>
                        <span class="rounded-full bg-rose-500/20 px-2.5 py-1 text-[11px] font-extrabold text-rose-200">
                          Kritik
                        </span>
                      </div>
                      <div class="flex items-center justify-between rounded-xl border border-amber-500/25 bg-amber-500/10 p-4">
                        <div>
                          <span class="font-mono text-[11px] font-bold text-amber-300">CVE-2026-1409 · CVSS 7.4</span>
                          <strong class="mt-0.5 block text-sm text-white">Kurumsal Kimlik Sağlayıcı</strong>
                          <span class="text-xs text-slate-300">Azaltım kuralı WAF üzerinde aktif</span>
                        </div>
                        <span class="rounded-full bg-amber-500/20 px-2.5 py-1 text-[11px] font-extrabold text-amber-200">
                          Yüksek
                        </span>
                      </div>
                      <div class="flex items-center justify-between rounded-xl border border-emerald-500/25 bg-emerald-500/10 p-4">
                        <div>
                          <span class="font-mono text-[11px] font-bold text-emerald-300">CVE-2026-0981 · CVSS 5.3</span>
                          <strong class="mt-0.5 block text-sm text-white">Üretim Veritabanı Kümesi</strong>
                          <span class="text-xs text-slate-300">Yama doğrulandı · Kanıt yüklendi</span>
                        </div>
                        <span class="rounded-full bg-emerald-500/20 px-2.5 py-1 text-[11px] font-extrabold text-emerald-200">
                          Kapalı
                        </span>
                      </div>
                    </div>
                  } @else {
                    <div class="space-y-3">
                      <div class="grid grid-cols-2 gap-3">
                        <div class="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                          <span class="text-[11px] font-semibold text-slate-400">Hedef RTO</span>
                          <strong class="mt-1 block text-2xl font-black text-cyan-300">2 saat</strong>
                          <span class="text-[11px] text-emerald-400">Son tatbikat: 96 dk</span>
                        </div>
                        <div class="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                          <span class="text-[11px] font-semibold text-slate-400">Hedef RPO</span>
                          <strong class="mt-1 block text-2xl font-black text-violet-300">15 dk</strong>
                          <span class="text-[11px] text-emerald-400">Yedek doğrulama OK</span>
                        </div>
                      </div>
                      <div class="rounded-xl border border-white/10 bg-white/[0.04] p-4">
                        <div class="flex items-center justify-between">
                          <span class="font-mono text-xs font-bold text-violet-300">INC-2026-084</span>
                          <span class="rounded-full bg-emerald-400/15 px-2.5 py-0.5 text-[10px] font-extrabold text-emerald-300">
                            24 sa NIS2 Bildirimi Hazır
                          </span>
                        </div>
                        <strong class="mt-1.5 block text-sm">Olay Müdahale Playbook &amp; Denetim İzi</strong>
                        <p class="mb-0 mt-1 text-xs text-slate-400">
                          SIEM tespiti, etki analizi ve kök neden raporu zaman damgasıyla arşivlendi.
                        </p>
                      </div>
                    </div>
                  }
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <main id="landing-main">
        <!-- Compliance Standards Bar -->
        <section
          id="mevzuat"
          aria-labelledby="standards-heading"
          class="border-b border-slate-200 bg-white py-10 dark:border-slate-800/80 dark:bg-[#0b1120]"
        >
          <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2
              id="standards-heading"
              class="m-0 text-center text-[11px] font-extrabold uppercase tracking-[.22em] text-slate-500 dark:text-slate-400"
            >
              Tek Platformda Tüm Siber Güvenlik ve Uyumluluk Çerçeveleri
            </h2>
            <ul class="mt-6 grid grid-cols-2 gap-3 p-0 list-none sm:grid-cols-3 lg:grid-cols-6">
              @for (framework of frameworks; track framework) {
                <li
                  class="flex items-center justify-center rounded-2xl border border-slate-200/80 bg-slate-50 px-3 py-3 text-center text-xs font-extrabold text-slate-700 transition hover:border-violet-300 hover:bg-violet-50/50 hover:text-violet-700 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-200 dark:hover:border-violet-500/40 dark:hover:text-violet-300"
                >
                  {{ framework }}
                </li>
              }
            </ul>
          </div>
        </section>

        <!-- Asymmetric Bento Grid for 5 Core Modules -->
        <section id="moduller" aria-labelledby="modules-heading" class="py-20 sm:py-28">
          <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div class="mx-auto max-w-2xl text-center">
              <span class="inline-flex rounded-full bg-violet-100 px-3.5 py-1 text-xs font-extrabold text-violet-700 dark:bg-violet-500/15 dark:text-violet-300">
                Uçtan Uca Mimari
              </span>
              <h2 id="modules-heading" class="mb-3 mt-4 text-3xl font-black tracking-tight text-slate-950 dark:text-white sm:text-4xl">
                Beş modülde modern siber dayanıklılık
              </h2>
              <p class="m-0 text-sm leading-6 text-slate-600 dark:text-slate-300 sm:text-base">
                Dağınık tablolar yerine her varlık, kontrol, CVE zafiyeti ve olay kaydını birbirine
                bağlayan canlı bir operasyon çalışma alanı.
              </p>
            </div>

            <!-- Bento Grid -->
            <div class="mt-14 grid gap-5 lg:grid-cols-12">
              <!-- Bento 1: Dijital Varlık Envanteri (7 cols) -->
              <article class="odv-card flex flex-col justify-between p-7 hover:border-violet-300 dark:hover:border-violet-500/40 lg:col-span-7">
                <div>
                  <div class="flex items-center justify-between">
                    <span class="grid size-12 place-items-center rounded-2xl bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300">
                      <span class="material-symbols-rounded" aria-hidden="true">{{ modules[0].icon }}</span>
                    </span>
                    <span class="rounded-full bg-slate-100 px-3 py-1 font-mono text-[11px] font-bold text-slate-600 dark:bg-white/5 dark:text-slate-300">
                      01 · ENVANTER
                    </span>
                  </div>
                  <h3 class="mb-2 mt-5 text-xl font-black text-slate-950 dark:text-white">
                    {{ modules[0].title }}
                  </h3>
                  <p class="m-0 max-w-xl text-sm leading-6 text-slate-600 dark:text-slate-300">
                    {{ modules[0].description }} Hostname, IP, sahip ekip, veri sınıflandırması ve
                    lokasyon bazlı kritik sistem haritasını anlık güncel tutun.
                  </p>
                </div>
                <div class="mt-6 flex flex-wrap gap-2">
                  <span class="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 font-mono text-xs font-semibold text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200">
                    api-gw-prod-01 · 10.20.4.18
                  </span>
                  <span class="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300">
                    Veri Sınıfı: Gizli
                  </span>
                  <span class="rounded-xl border border-violet-200 bg-violet-50 px-3 py-1.5 text-xs font-bold text-violet-700 dark:border-violet-500/30 dark:bg-violet-500/10 dark:text-violet-300">
                    Bulut &amp; On-Prem
                  </span>
                </div>
              </article>

              <!-- Bento 2: Güvenlik Kontrolleri (5 cols) -->
              <article class="odv-card flex flex-col justify-between p-7 hover:border-violet-300 dark:hover:border-violet-500/40 lg:col-span-5">
                <div>
                  <div class="flex items-center justify-between">
                    <span class="grid size-12 place-items-center rounded-2xl bg-indigo-100 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300">
                      <span class="material-symbols-rounded" aria-hidden="true">{{ modules[1].icon }}</span>
                    </span>
                    <span class="rounded-full bg-slate-100 px-3 py-1 font-mono text-[11px] font-bold text-slate-600 dark:bg-white/5 dark:text-slate-300">
                      02 · KONTROL
                    </span>
                  </div>
                  <h3 class="mb-2 mt-5 text-xl font-black text-slate-950 dark:text-white">
                    {{ modules[1].title }}
                  </h3>
                  <p class="m-0 text-sm leading-6 text-slate-600 dark:text-slate-300">
                    {{ modules[1].description }}
                  </p>
                </div>
                <div class="mt-6 space-y-2.5 rounded-2xl bg-slate-50 p-4 dark:bg-white/[0.03]">
                  <div class="flex items-center justify-between text-xs font-bold">
                    <span>ISO 27001 A.8</span>
                    <span class="text-emerald-600 dark:text-emerald-400">Uygulandı · %94</span>
                  </div>
                  <div class="h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                    <div class="h-full w-[94%] rounded-full bg-gradient-to-r from-violet-600 to-emerald-500"></div>
                  </div>
                </div>
              </article>

              <!-- Bento 3: Zafiyet Yönetimi (4 cols) -->
              <article class="odv-card flex flex-col justify-between p-6 hover:border-violet-300 dark:hover:border-violet-500/40 lg:col-span-4">
                <div>
                  <div class="flex items-center justify-between">
                    <span class="grid size-11 place-items-center rounded-2xl bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300">
                      <span class="material-symbols-rounded" aria-hidden="true">{{ modules[2].icon }}</span>
                    </span>
                    <span class="rounded-full bg-rose-50 px-2.5 py-1 font-mono text-[11px] font-bold text-rose-700 dark:bg-rose-500/15 dark:text-rose-300">
                      CVSS 9.1
                    </span>
                  </div>
                  <h3 class="mb-2 mt-5 text-lg font-black text-slate-950 dark:text-white">
                    {{ modules[2].title }}
                  </h3>
                  <p class="m-0 text-sm leading-6 text-slate-600 dark:text-slate-300">
                    {{ modules[2].description }}
                  </p>
                </div>
                <div class="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs font-bold text-slate-500 dark:border-white/10 dark:text-slate-400">
                  <span>CVE &amp; Yama Takvimi</span>
                  <span class="text-violet-600 dark:text-violet-400">SLA Takibi</span>
                </div>
              </article>

              <!-- Bento 4: Siber Olay Yönetimi (4 cols) -->
              <article class="odv-card flex flex-col justify-between p-6 hover:border-violet-300 dark:hover:border-violet-500/40 lg:col-span-4">
                <div>
                  <div class="flex items-center justify-between">
                    <span class="grid size-11 place-items-center rounded-2xl bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300">
                      <span class="material-symbols-rounded" aria-hidden="true">{{ modules[3].icon }}</span>
                    </span>
                    <span class="rounded-full bg-amber-50 px-2.5 py-1 font-mono text-[11px] font-bold text-amber-700 dark:bg-amber-500/15 dark:text-amber-300">
                      SEV-1..4
                    </span>
                  </div>
                  <h3 class="mb-2 mt-5 text-lg font-black text-slate-950 dark:text-white">
                    {{ modules[3].title }}
                  </h3>
                  <p class="m-0 text-sm leading-6 text-slate-600 dark:text-slate-300">
                    {{ modules[3].description }}
                  </p>
                </div>
                <div class="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs font-bold text-slate-500 dark:border-white/10 dark:text-slate-400">
                  <span>SIEM &amp; IOC Kaydı</span>
                  <span class="text-violet-600 dark:text-violet-400">24 sa Bildirim</span>
                </div>
              </article>

              <!-- Bento 5: Kurtarma ve İş Sürekliliği (4 cols) -->
              <article class="odv-card flex flex-col justify-between p-6 hover:border-violet-300 dark:hover:border-violet-500/40 lg:col-span-4">
                <div>
                  <div class="flex items-center justify-between">
                    <span class="grid size-11 place-items-center rounded-2xl bg-sky-100 text-sky-700 dark:bg-sky-500/15 dark:text-sky-300">
                      <span class="material-symbols-rounded" aria-hidden="true">{{ modules[4].icon }}</span>
                    </span>
                    <span class="rounded-full bg-sky-50 px-2.5 py-1 font-mono text-[11px] font-bold text-sky-700 dark:bg-sky-500/15 dark:text-sky-300">
                      RTO / RPO
                    </span>
                  </div>
                  <h3 class="mb-2 mt-5 text-lg font-black text-slate-950 dark:text-white">
                    {{ modules[4].title }}
                  </h3>
                  <p class="m-0 text-sm leading-6 text-slate-600 dark:text-slate-300">
                    {{ modules[4].description }}
                  </p>
                </div>
                <div class="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs font-bold text-slate-500 dark:border-white/10 dark:text-slate-400">
                  <span>DR Tatbikat Kanıtı</span>
                  <span class="text-violet-600 dark:text-violet-400">RTO 2 sa</span>
                </div>
              </article>
            </div>
          </div>
        </section>

        <!-- How It Works + Enterprise Highlights -->
        <section
          id="nasil-calisir"
          aria-labelledby="workflow-heading"
          class="border-y border-slate-200 bg-white py-20 dark:border-slate-800/80 dark:bg-[#0b1120] sm:py-28"
        >
          <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div class="mx-auto max-w-2xl text-center">
              <span class="inline-flex rounded-full bg-indigo-100 px-3.5 py-1 text-xs font-extrabold text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300">
                Operasyon Akışı
              </span>
              <h2 id="workflow-heading" class="mb-3 mt-4 text-3xl font-black tracking-tight text-slate-950 dark:text-white sm:text-4xl">
                3 adımda denetime hazır siber dayanıklılık
              </h2>
            </div>

            <div class="mt-14 grid gap-6 lg:grid-cols-3">
              @for (step of workflowSteps; track step.number) {
                <article class="odv-card relative p-7">
                  <div class="flex items-center justify-between">
                    <span
                      class="inline-flex items-center rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-3 py-1 font-mono text-xs font-extrabold text-white"
                    >
                      ADIM {{ step.number }}
                    </span>
                    <span
                      class="grid size-11 place-items-center rounded-2xl bg-slate-100 text-slate-700 dark:bg-white/5 dark:text-violet-300"
                    >
                      <span class="material-symbols-rounded" aria-hidden="true">{{ step.icon }}</span>
                    </span>
                  </div>
                  <h3 class="mb-2 mt-5 text-lg font-black text-slate-950 dark:text-white">{{ step.title }}</h3>
                  <p class="m-0 text-sm leading-6 text-slate-600 dark:text-slate-300">
                    {{ step.description }}
                  </p>
                </article>
              }
            </div>

            <div class="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              @for (item of highlights; track item.title) {
                <div class="rounded-2xl border border-slate-200/80 bg-slate-50 p-5 transition hover:border-violet-300 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-violet-500/40">
                  <span class="grid size-10 place-items-center rounded-xl bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300">
                    <span class="material-symbols-rounded" aria-hidden="true">{{ item.icon }}</span>
                  </span>
                  <h3 class="mb-1.5 mt-4 text-sm font-black text-slate-950 dark:text-white">{{ item.title }}</h3>
                  <p class="m-0 text-xs leading-5 text-slate-600 dark:text-slate-400">
                    {{ item.description }}
                  </p>
                </div>
              }
            </div>
          </div>
        </section>

        <!-- FAQ Section -->
        <section id="sss" aria-labelledby="faq-heading" class="py-20 sm:py-28">
          <div class="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <div class="text-center">
              <span class="inline-flex rounded-full bg-violet-100 px-3.5 py-1 text-xs font-extrabold text-violet-700 dark:bg-violet-500/15 dark:text-violet-300">
                Sık Sorulan Sorular
              </span>
              <h2 id="faq-heading" class="mb-3 mt-4 text-3xl font-black tracking-tight text-slate-950 dark:text-white sm:text-4xl">
                Merak edilenler
              </h2>
            </div>

            <div class="mt-10 space-y-3">
              @for (item of faqs; track item.id) {
                <article
                  class="odv-card overflow-hidden"
                  [class.border-violet-400]="openFaq() === item.id"
                >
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
                        class="grid size-8 shrink-0 place-items-center rounded-full bg-slate-100 text-violet-600 transition dark:bg-white/5 dark:text-violet-300"
                        [class.rotate-180]="openFaq() === item.id"
                        aria-hidden="true"
                      >
                        <span class="material-symbols-rounded !text-lg">expand_more</span>
                      </span>
                    </button>
                  </h3>
                  @if (openFaq() === item.id) {
                    <div
                      [id]="'faq-panel-' + item.id"
                      class="border-t border-slate-100 px-6 pb-5 pt-4 text-sm leading-6 text-slate-600 dark:border-white/10 dark:text-slate-300"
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
        <section aria-labelledby="cta-heading" class="pb-24">
          <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div
              class="relative overflow-hidden rounded-[2rem] bg-[#060916] px-6 py-14 text-center text-white shadow-2xl sm:px-14 sm:py-20"
            >
              <div aria-hidden="true" class="odv-cyber-grid pointer-events-none absolute inset-0 opacity-50"></div>
              <div
                aria-hidden="true"
                class="pointer-events-none absolute -top-24 start-1/2 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-violet-600/35 via-indigo-500/30 to-cyan-500/25 blur-3xl"
              ></div>
              <div class="relative mx-auto max-w-2xl">
                <span class="inline-flex rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-bold text-violet-200">
                  Kurulumsuz Başlayın
                </span>
                <h2 id="cta-heading" class="mb-0 mt-4 text-3xl font-black tracking-tight sm:text-4xl">
                  Siber dayanıklılık operasyonunuzu bugün başlatın
                </h2>
                <p class="mt-4 text-sm leading-6 text-slate-300 sm:text-base">
                  Denetim baskısını son güne bırakmayın. OdivonCyberReady ile tüm varlık, kontrol,
                  zafiyet ve olay hazırlık süreçlerinizi tek merkezden yönetin.
                </p>
                <div class="mt-8 flex flex-wrap items-center justify-center gap-3">
                  <a routerLink="/register" class="odv-btn-primary px-6 py-3.5 text-sm sm:text-base">
                    Ücretsiz Çalışma Alanı Oluştur
                  </a>
                  <button
                    type="button"
                    class="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-bold text-white backdrop-blur transition hover:bg-white/15 sm:text-base"
                    (click)="launchDemo()"
                  >
                    Demo Hesabıyla İncele
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <!-- Footer -->
      <footer class="border-t border-slate-200 bg-white py-10 dark:border-slate-800/80 dark:bg-[#050811]">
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
  readonly activePreviewTab = signal<PreviewTab>('radar');
  readonly openFaq = signal<string | null>('standards');

  readonly frameworks = [
    'ISO/IEC 27001:2022',
    'NIS2 Direktifi',
    'KVKK Teknik Tedbirler',
    'NIST CSF 2.0',
    'DORA Dayanıklılık',
    'SOC 2 Type II',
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
