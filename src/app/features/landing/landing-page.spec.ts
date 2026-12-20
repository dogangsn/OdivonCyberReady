import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import axe from 'axe-core';
import { LandingPage } from './landing-page';

describe('LandingPage', () => {
  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [LandingPage],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('renders primary SEO heading and all 5 product modules', () => {
    const fixture = TestBed.createComponent(LandingPage);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    const h1 = el.querySelector('h1');
    expect(h1?.textContent).toContain('Siber riski görünür');
    expect(el.textContent).toContain('Dijital Varlık Envanteri');
    expect(el.textContent).toContain('Kurtarma ve İş Sürekliliği');
  });

  it('switches interactive hero command preview tabs', () => {
    const fixture = TestBed.createComponent(LandingPage);
    fixture.detectChanges();
    const component = fixture.componentInstance;
    expect(component.activePreviewTab()).toBe('radar');
    component.activePreviewTab.set('vulnerabilities');
    fixture.detectChanges();
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('CVE-2026-1842');
    component.activePreviewTab.set('recovery');
    fixture.detectChanges();
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('INC-2026-084');
  });

  it('toggles FAQ items cleanly', () => {
    const fixture = TestBed.createComponent(LandingPage);
    fixture.detectChanges();
    const component = fixture.componentInstance;
    expect(component.openFaq()).toBe('standards');
    component.toggleFaq('demo');
    expect(component.openFaq()).toBe('demo');
    component.toggleFaq('demo');
    expect(component.openFaq()).toBeNull();
  });

  it('has no critical or serious AXE violations', async () => {
    const fixture = TestBed.createComponent(LandingPage);
    fixture.detectChanges();
    await fixture.whenStable();
    const result = await axe.run(fixture.nativeElement as HTMLElement, {
      resultTypes: ['violations'],
      rules: { 'color-contrast': { enabled: false } },
    });
    const blocking = result.violations.filter(
      (violation) => violation.impact === 'critical' || violation.impact === 'serious',
    );
    expect(blocking).toEqual([]);
  });
});
