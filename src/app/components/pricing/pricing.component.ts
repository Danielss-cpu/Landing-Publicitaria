import { Component, PLATFORM_ID, Inject } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { ScrollRevealDirective } from '../../directives/scroll-reveal.directive';
import { TiltEffectDirective } from '../../directives/tilt-effect.directive';
import { I18nService } from '../../services/i18n.service';

@Component({
  selector: 'app-pricing',
  standalone: true,
  imports: [CommonModule, ScrollRevealDirective, TiltEffectDirective],
  template: `
    <section class="pricing section" id="pricing">
      <div class="container">
        <div class="section-header" appScrollReveal revealDirection="blur">
          <span class="section-badge">{{ i18n.t('pricing.badge') }}</span>
          <h2>{{ i18n.t('pricing.title') }} <span class="text-gradient">{{ i18n.t('pricing.titleHighlight') }}</span></h2>
          <p>{{ i18n.t('pricing.subtitle') }}</p>
        </div>

        <!-- Billing Toggle -->
        <div class="billing-toggle" appScrollReveal [revealDelay]="100">
          <span [class.active]="!isAnnual">{{ i18n.t('pricing.monthly') }}</span>
          <button class="toggle-switch" (click)="toggleBilling()" [class.annual]="isAnnual">
            <div class="toggle-circle"></div>
          </button>
          <span [class.active]="isAnnual">
            {{ i18n.t('pricing.annual') }}
            <span class="save-badge">-20%</span>
          </span>
        </div>

        <div class="pricing-grid">
          <div class="pricing-card" *ngFor="let plan of i18n.ta('pricing.plans'); let i = index"
               [class.featured]="plan.featured"
               [class.shimmer-effect]="plan.featured"
               appScrollReveal [revealDelay]="i * 150" revealDirection="blur"
               appTiltEffect [tiltMaxAngle]="6" [tiltScale]="1.01" [tiltGlare]="true">

            <div class="popular-badge" *ngIf="plan.featured">
              <span>{{ i18n.t('pricing.popular') }}</span>
            </div>

            <div class="plan-header">
              <div class="plan-icon">{{ plan.icon }}</div>
              <h3>{{ plan.name }}</h3>
              <p>{{ plan.description }}</p>
            </div>

            <div class="plan-price">
              <div class="price-wrapper">
                <span class="currency">{{ i18n.t('pricing.currency') }}</span>
                <span class="amount" [class.price-animating]="priceAnimating">
                  {{ isAnnual ? plan.annualPrice : plan.monthlyPrice }}
                </span>
              </div>
              <span class="period">/{{ isAnnual ? i18n.t('pricing.year') : i18n.t('pricing.month') }}</span>
            </div>

            <ul class="plan-features">
              <li *ngFor="let feature of plan.features; let j = index"
                  [class.included]="feature.included">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                  <path *ngIf="feature.included" d="M20 6L9 17l-5-5"/>
                  <path *ngIf="!feature.included" d="M18 6L6 18M6 6l12 12"/>
                </svg>
                <span>{{ feature.text }}</span>
              </li>
            </ul>

            <button class="btn btn-ripple plan-btn"
                    [class.btn-primary]="plan.featured"
                    [class.btn-secondary]="!plan.featured"
                    (click)="createRipple($event)">
              {{ plan.cta }}
            </button>
          </div>
        </div>

        <!-- Trust Indicators -->
        <div class="trust-indicators" appScrollReveal revealDirection="blur" [revealDelay]="300">
          <div class="trust-item" *ngFor="let trust of i18n.ta('pricing.trustItems')">
            <span class="trust-icon">{{ trust.icon }}</span>
            <div>
              <strong>{{ trust.title }}</strong>
              <span>{{ trust.description }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .pricing {
      background: linear-gradient(180deg, white 0%, #f8fafc 100%);
    }

    .section-header {
      text-align: center;
      max-width: 700px;
      margin: 0 auto 40px;
    }

    .section-badge {
      display: inline-block;
      padding: 8px 20px;
      background: var(--primary-50);
      color: var(--primary-600);
      border-radius: var(--radius-full);
      font-size: 0.875rem;
      font-weight: 600;
      margin-bottom: 20px;
    }

    .section-header h2 {
      margin-bottom: 16px;
    }

    .section-header p {
      font-size: 1.125rem;
      color: var(--neutral-500);
    }

    /* Billing Toggle */
    .billing-toggle {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 16px;
      margin-bottom: 50px;
      font-weight: 600;
      color: var(--neutral-400);
    }

    .billing-toggle span.active {
      color: var(--neutral-800);
    }

    .save-badge {
      display: inline-block;
      padding: 3px 10px;
      background: var(--success);
      color: white;
      border-radius: var(--radius-full);
      font-size: 0.75rem;
      font-weight: 700;
      margin-left: 6px;
    }

    .toggle-switch {
      width: 56px;
      height: 30px;
      background: var(--neutral-200);
      border-radius: 15px;
      padding: 3px;
      cursor: pointer;
      transition: background 0.4s cubic-bezier(0.23, 1, 0.32, 1);
    }

    .toggle-switch.annual {
      background: var(--gradient-primary);
    }

    .toggle-circle {
      width: 24px;
      height: 24px;
      background: white;
      border-radius: 50%;
      box-shadow: var(--shadow-md);
      transition: transform 0.4s cubic-bezier(0.68, -0.6, 0.32, 1.6);
    }

    .toggle-switch.annual .toggle-circle {
      transform: translateX(26px);
    }

    /* Pricing Grid */
    .pricing-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 30px;
      max-width: 1100px;
      margin: 0 auto 60px;
    }

    .pricing-card {
      background: white;
      border-radius: var(--radius-2xl);
      padding: 40px;
      border: 2px solid var(--neutral-100);
      transition: all 0.5s cubic-bezier(0.23, 1, 0.32, 1);
      position: relative;
      overflow: hidden;
    }

    .pricing-card:hover {
      border-color: var(--primary-100);
      box-shadow: var(--shadow-xl);
    }

    .pricing-card.featured {
      border-color: var(--primary-500);
      box-shadow: var(--shadow-xl), 0 0 0 4px rgba(79, 70, 229, 0.1);
      transform: scale(1.04);
      z-index: 1;
    }

    .popular-badge {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      text-align: center;
      padding: 8px;
      background: var(--gradient-primary);
      color: white;
      font-size: 0.85rem;
      font-weight: 700;
    }

    .pricing-card.featured .plan-header {
      margin-top: 20px;
    }

    .plan-header {
      margin-bottom: 24px;
    }

    .plan-icon {
      font-size: 2.5rem;
      margin-bottom: 16px;
    }

    .plan-header h3 {
      font-size: 1.5rem;
      color: var(--neutral-800);
      margin-bottom: 8px;
    }

    .plan-header p {
      color: var(--neutral-500);
      font-size: 0.9rem;
    }

    .plan-price {
      display: flex;
      align-items: baseline;
      gap: 8px;
      margin-bottom: 32px;
      padding-bottom: 32px;
      border-bottom: 1px solid var(--neutral-100);
    }

    .price-wrapper {
      display: flex;
      align-items: flex-start;
    }

    .currency {
      font-size: 1.5rem;
      font-weight: 700;
      color: var(--neutral-800);
      line-height: 1.2;
    }

    .amount {
      font-family: var(--font-display);
      font-size: 4rem;
      font-weight: 800;
      line-height: 1;
      color: var(--neutral-800);
      transition: all 0.4s cubic-bezier(0.23, 1, 0.32, 1);
    }

    .amount.price-animating {
      animation: price-change 0.5s cubic-bezier(0.23, 1, 0.32, 1);
    }

    @keyframes price-change {
      0% { transform: translateY(0); opacity: 1; }
      40% { transform: translateY(-15px); opacity: 0; }
      60% { transform: translateY(15px); opacity: 0; }
      100% { transform: translateY(0); opacity: 1; }
    }

    .period {
      color: var(--neutral-400);
      font-weight: 500;
    }

    .plan-features {
      display: flex;
      flex-direction: column;
      gap: 16px;
      margin-bottom: 32px;
    }

    .plan-features li {
      display: flex;
      align-items: center;
      gap: 12px;
      font-size: 0.95rem;
      color: var(--neutral-600);
      transition: transform 0.2s ease;
    }

    .plan-features li:hover {
      transform: translateX(4px);
    }

    .plan-features li.included svg {
      color: var(--success);
    }

    .plan-features li:not(.included) {
      opacity: 0.4;
    }

    .plan-features li:not(.included) svg {
      color: var(--neutral-400);
    }

    .plan-btn {
      width: 100%;
      padding: 16px;
      font-size: 1rem;
      font-weight: 700;
      border-radius: var(--radius-lg);
      transition: all 0.3s cubic-bezier(0.23, 1, 0.32, 1);
    }

    .plan-btn:hover {
      transform: translateY(-3px);
    }

    /* Trust Indicators */
    .trust-indicators {
      display: flex;
      justify-content: center;
      gap: 40px;
      padding: 30px 0;
    }

    .trust-item {
      display: flex;
      align-items: center;
      gap: 12px;
      transition: transform 0.3s ease;
    }

    .trust-item:hover {
      transform: translateY(-2px);
    }

    .trust-icon {
      font-size: 1.5rem;
    }

    .trust-item strong {
      display: block;
      font-size: 0.85rem;
      color: var(--neutral-800);
    }

    .trust-item span {
      font-size: 0.8rem;
      color: var(--neutral-500);
    }

    @media (max-width: 1024px) {
      .pricing-grid {
        grid-template-columns: 1fr;
        max-width: 500px;
      }

      .pricing-card.featured {
        transform: none;
      }

      .trust-indicators {
        flex-wrap: wrap;
        gap: 20px;
      }
    }

    /* Dark Mode */
    :host-context(html.dark) .pricing { background: transparent; }
    :host-context(html.dark) .section-header h2 { color: #f1f5f9; }
    :host-context(html.dark) .section-header p { color: #94a3b8; }
    :host-context(html.dark) .section-badge { background: rgba(51, 195, 240, 0.15); }
    :host-context(html.dark) .billing-toggle { color: #94a3b8; }
    :host-context(html.dark) .billing-toggle span.active { color: #f1f5f9; }
    :host-context(html.dark) .toggle-switch { background: #334155; }
    :host-context(html.dark) .pricing-card { background: #1e293b; border-color: #334155; }
    :host-context(html.dark) .pricing-card:hover { border-color: #33C3F0; }
    :host-context(html.dark) .pricing-card.featured { border-color: #33C3F0; box-shadow: var(--shadow-xl), 0 0 0 4px rgba(51, 195, 240, 0.15); }
    :host-context(html.dark) .plan-header h3 { color: #f1f5f9; }
    :host-context(html.dark) .plan-header p { color: #94a3b8; }
    :host-context(html.dark) .currency,
    :host-context(html.dark) .amount { color: #f1f5f9; }
    :host-context(html.dark) .plan-price { border-bottom-color: #334155; }
    :host-context(html.dark) .plan-features li { color: #cbd5e1; }
    :host-context(html.dark) .trust-item strong { color: #f1f5f9; }
    :host-context(html.dark) .trust-item span { color: #94a3b8; }
  `]
})
export class PricingComponent {
  isAnnual = false;
  priceAnimating = false;
  private isBrowser: boolean;

  constructor(@Inject(PLATFORM_ID) platformId: Object, public i18n: I18nService) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  toggleBilling() {
    this.priceAnimating = true;
    this.isAnnual = !this.isAnnual;
    setTimeout(() => this.priceAnimating = false, 500);
  }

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
