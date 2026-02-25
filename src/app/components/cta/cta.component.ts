import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScrollRevealDirective } from '../../directives/scroll-reveal.directive';
import { MouseParallaxDirective } from '../../directives/mouse-parallax.directive';
import { I18nService } from '../../services/i18n.service';

@Component({
  selector: 'app-cta',
  standalone: true,
  imports: [CommonModule, ScrollRevealDirective, MouseParallaxDirective],
  template: `
    <section class="cta section" id="download">
      <div class="cta-bg">
        <div class="gradient-orb orb-1" appMouseParallax [parallaxIntensity]="15"></div>
        <div class="gradient-orb orb-2" appMouseParallax [parallaxIntensity]="-12"></div>
        <div class="gradient-orb orb-3" appMouseParallax [parallaxIntensity]="10"></div>
        <div class="grid-pattern"></div>
      </div>

      <div class="container cta-content">
        <div class="cta-card" appScrollReveal revealDirection="scale">
          <div class="cta-text">
            <span class="cta-badge">{{ i18n.t('cta.badge') }}</span>
            <h2>{{ i18n.t('cta.title') }} <span class="text-gradient text-gradient-animated">{{ i18n.t('cta.titleHighlight') }}</span></h2>
            <p>{{ i18n.t('cta.subtitle') }}</p>

            <div class="download-buttons">
              <a href="#" class="store-btn btn-ripple" (click)="createRipple($event)">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                </svg>
                <div>
                  <span class="store-label">{{ i18n.t('cta.storeLabel1') }}</span>
                  <span class="store-name">App Store</span>
                </div>
              </a>
              <a href="#" class="store-btn btn-ripple" (click)="createRipple($event)">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3 20.5v-17c0-.83.94-1.3 1.6-.8l12.8 8.5c.6.4.6 1.2 0 1.6L4.6 21.3c-.66.5-1.6.03-1.6-.8zm1.5-14.7v12.4L14.5 12 4.5 5.8zM16 12l4 2.67V9.33L16 12z"/>
                </svg>
                <div>
                  <span class="store-label">{{ i18n.t('cta.storeLabel2') }}</span>
                  <span class="store-name">Google Play</span>
                </div>
              </a>
            </div>

            <div class="privacy-guarantee">
              <div class="guarantee-item" *ngFor="let item of i18n.ta('cta.guarantees')">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                </svg>
                <span>{{ item }}</span>
              </div>
            </div>
          </div>

          <div class="cta-visual">
            <div class="qr-card">
              <div class="qr-placeholder">
                <div class="qr-pattern">
                  <div class="qr-block" *ngFor="let row of qrRows; let r = index">
                    <div class="qr-cell" *ngFor="let cell of row; let c = index"
                         [class.filled]="cell"
                         [style.animationDelay]="(r * 0.05 + c * 0.05) + 's'">
                    </div>
                  </div>
                </div>
              </div>
              <p>{{ i18n.t('cta.qrText') }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .cta {
      position: relative;
      overflow: hidden;
      background: linear-gradient(180deg, white 0%, #f0f0ff 100%);
    }

    .cta-bg {
      position: absolute;
      inset: 0;
      pointer-events: none;
    }

    .gradient-orb {
      position: absolute;
      border-radius: 50%;
      filter: blur(80px);
      will-change: transform;
    }

    .orb-1 {
      width: 500px;
      height: 500px;
      background: linear-gradient(135deg, #0ea5e9, #33C3F0);
      top: -200px;
      right: -100px;
      opacity: 0.15;
    }

    .orb-2 {
      width: 400px;
      height: 400px;
      background: linear-gradient(135deg, #33C3F0, #38bdf8);
      bottom: -200px;
      left: -100px;
      opacity: 0.12;
    }

    .orb-3 {
      width: 300px;
      height: 300px;
      background: linear-gradient(135deg, #38bdf8, #7dd3fc);
      top: 50%;
      left: 50%;
      opacity: 0.1;
    }

    .grid-pattern {
      position: absolute;
      inset: 0;
      background-image:
        linear-gradient(rgba(79, 70, 229, 0.03) 1px, transparent 1px),
        linear-gradient(90deg, rgba(79, 70, 229, 0.03) 1px, transparent 1px);
      background-size: 60px 60px;
    }

    .cta-content {
      position: relative;
      z-index: 1;
    }

    .cta-card {
      display: grid;
      grid-template-columns: 1fr auto;
      gap: 60px;
      align-items: center;
      padding: 60px;
      background: rgba(255, 255, 255, 0.8);
      backdrop-filter: blur(20px);
      border-radius: var(--radius-2xl);
      border: 1px solid rgba(79, 70, 229, 0.1);
      box-shadow: var(--shadow-xl);
    }

    .cta-badge {
      display: inline-block;
      padding: 8px 20px;
      background: var(--primary-50);
      color: var(--primary-600);
      border-radius: var(--radius-full);
      font-size: 0.875rem;
      font-weight: 600;
      margin-bottom: 24px;
    }

    .cta-text h2 {
      margin-bottom: 16px;
      line-height: 1.2;
    }

    .text-gradient-animated {
      background: linear-gradient(135deg, #0ea5e9 0%, #33C3F0 25%, #38bdf8 50%, #33C3F0 75%, #0ea5e9 100%);
      background-size: 200% auto;
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      animation: gradient-shift 4s ease infinite;
    }

    .cta-text p {
      color: var(--neutral-600);
      font-size: 1.1rem;
      margin-bottom: 32px;
      line-height: 1.7;
    }

    .download-buttons {
      display: flex;
      gap: 16px;
      margin-bottom: 32px;
    }

    .store-btn {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 14px 24px;
      background: var(--neutral-900);
      color: white;
      border-radius: var(--radius-lg);
      text-decoration: none;
      transition: all 0.4s cubic-bezier(0.23, 1, 0.32, 1);
      position: relative;
      overflow: hidden;
    }

    .store-btn:hover {
      background: var(--primary-600);
      transform: translateY(-3px) scale(1.02);
      box-shadow: 0 10px 30px rgba(79, 70, 229, 0.3);
    }

    .store-label {
      display: block;
      font-size: 0.7rem;
      opacity: 0.7;
    }

    .store-name {
      display: block;
      font-weight: 700;
      font-size: 1.1rem;
    }

    .privacy-guarantee {
      display: flex;
      gap: 24px;
      flex-wrap: wrap;
    }

    .guarantee-item {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 0.85rem;
      color: var(--neutral-600);
      font-weight: 500;
    }

    .guarantee-item svg {
      color: var(--success);
    }

    /* QR Card */
    .qr-card {
      text-align: center;
    }

    .qr-placeholder {
      width: 200px;
      height: 200px;
      background: white;
      border-radius: var(--radius-xl);
      padding: 20px;
      box-shadow: var(--shadow-lg);
      margin-bottom: 12px;
    }

    .qr-pattern {
      width: 100%;
      height: 100%;
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .qr-block {
      display: flex;
      gap: 2px;
      flex: 1;
    }

    .qr-cell {
      flex: 1;
      border-radius: 2px;
      background: var(--neutral-100);
      transition: background 0.3s ease;
    }

    .qr-cell.filled {
      background: var(--neutral-800);
      animation: fade-in-up 0.5s cubic-bezier(0.16, 1, 0.3, 1) both;
    }

    .qr-card p {
      font-size: 0.85rem;
      color: var(--neutral-500);
      font-weight: 500;
    }

    @media (max-width: 768px) {
      .cta-card {
        grid-template-columns: 1fr;
        padding: 30px;
        text-align: center;
      }

      .download-buttons {
        flex-direction: column;
      }

      .privacy-guarantee {
        justify-content: center;
      }

      .cta-visual {
        display: none;
      }
    }

    /* Dark Mode */
    :host-context(html.dark) .cta { background: transparent; }
    :host-context(html.dark) .cta-card { background: rgba(30, 41, 59, 0.8); border-color: #334155; }
    :host-context(html.dark) .cta-badge { background: rgba(51, 195, 240, 0.15); color: #38bdf8; }
    :host-context(html.dark) .cta-text h2 { color: #f1f5f9; }
    :host-context(html.dark) .cta-text p { color: #94a3b8; }
    :host-context(html.dark) .guarantee-item { color: #94a3b8; }
    :host-context(html.dark) .store-btn { background: #334155; }
    :host-context(html.dark) .store-btn:hover { background: #0ea5e9; box-shadow: 0 10px 30px rgba(51, 195, 240, 0.3); }
    :host-context(html.dark) .qr-placeholder { background: #1e293b; box-shadow: 0 4px 12px rgba(0,0,0,0.3); }
    :host-context(html.dark) .qr-cell { background: #334155; }
    :host-context(html.dark) .qr-cell.filled { background: #f1f5f9; }
    :host-context(html.dark) .qr-card p { color: #94a3b8; }
  `]
})
export class CtaComponent {
  constructor(public i18n: I18nService) { }
  guarantees = [
    '100% Confidencial',
    'Sin datos vendidos',
    'Encriptación militar'
  ];

  // Simple QR-like pattern
  qrRows = Array.from({ length: 8 }, () =>
    Array.from({ length: 8 }, () => Math.random() > 0.4)
  );

  createRipple(event: MouseEvent) {
    const button = event.currentTarget as HTMLElement;
    const rect = button.getBoundingClientRect();
    const ripple = document.createElement('span');
    const size = Math.max(rect.width, rect.height);

    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = (event.clientX - rect.left - size / 2) + 'px';
    ripple.style.top = (event.clientY - rect.top - size / 2) + 'px';
    ripple.classList.add('ripple');

    const existing = button.querySelector('.ripple');
    if (existing) existing.remove();

    button.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  }
}
