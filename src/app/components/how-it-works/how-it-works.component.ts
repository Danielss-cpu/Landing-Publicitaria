import { Component, AfterViewInit, PLATFORM_ID, Inject, OnDestroy } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { ScrollRevealDirective } from '../../directives/scroll-reveal.directive';
import { I18nService } from '../../services/i18n.service';

@Component({
  selector: 'app-how-it-works',
  standalone: true,
  imports: [CommonModule, ScrollRevealDirective],
  template: `
    <section class="how-it-works section" id="how-it-works">
      <div class="container">
        <div class="section-header" appScrollReveal revealDirection="blur">
          <span class="section-badge">{{ i18n.t('howItWorks.badge') }}</span>
          <h2>{{ i18n.t('howItWorks.title') }} <span class="text-gradient">{{ i18n.t('howItWorks.titleHighlight') }}</span></h2>
          <p>{{ i18n.t('howItWorks.subtitle') }}</p>
        </div>

        <div class="steps-container">
          <!-- Animated progress line -->
          <div class="steps-line">
            <div class="steps-line-fill" [style.width.%]="lineProgress"></div>
          </div>

          <div class="step" *ngFor="let step of i18n.ta('howItWorks.steps'); let i = index"
               appScrollReveal [revealDelay]="i * 200" revealDirection="blur">
            <div class="step-number" [class.active]="activeStep >= i">
              <span>{{ i + 1 }}</span>
              <div class="step-pulse"></div>
            </div>
            <div class="step-content">
              <div class="step-icon">{{ step.icon }}</div>
              <h3>{{ step.title }}</h3>
              <p>{{ step.description }}</p>
            </div>
          </div>
        </div>

        <!-- Security Banner -->
        <div class="security-banner" appScrollReveal revealDirection="scale">
          <div class="security-icon">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              <path d="M9 12l2 2 4-4"/>
            </svg>
          </div>
          <div class="security-content">
            <h4>{{ i18n.t('howItWorks.securityTitle') }}</h4>
            <p>{{ i18n.t('howItWorks.securityDesc') }}</p>
          </div>
          <div class="security-badges">
            <div class="badge-item" *ngFor="let badge of securityBadges"
                 appScrollReveal [revealDelay]="badge.delay" revealDirection="scale">
              <span>{{ badge.icon }}</span>
              <span>{{ badge.label }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .how-it-works {
      background: linear-gradient(180deg, #f8fafc 0%, white 100%);
    }

    .section-header {
      text-align: center;
      max-width: 700px;
      margin: 0 auto 80px;
    }

    .section-badge {
      display: inline-block;
      padding: 8px 20px;
      background: var(--accent-50);
      color: var(--accent-700);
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

    .steps-container {
      display: flex;
      justify-content: space-between;
      position: relative;
      margin-bottom: 80px;
    }

    /* Animated line */
    .steps-line {
      position: absolute;
      top: 40px;
      left: 15%;
      right: 15%;
      height: 3px;
      background: var(--neutral-200);
      z-index: 0;
      border-radius: 3px;
      overflow: hidden;
    }

    .steps-line-fill {
      height: 100%;
      background: linear-gradient(90deg, var(--primary-500) 0%, var(--accent-500) 100%);
      border-radius: 3px;
      transition: width 0.8s cubic-bezier(0.16, 1, 0.3, 1);
      box-shadow: 0 0 10px rgba(79, 70, 229, 0.4);
    }

    .step {
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      position: relative;
      z-index: 1;
    }

    .step-number {
      width: 80px;
      height: 80px;
      background: var(--neutral-200);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 30px;
      box-shadow: var(--shadow-md);
      position: relative;
      transition: all 0.6s cubic-bezier(0.16, 1, 0.3, 1);
    }

    .step-number.active {
      background: var(--gradient-primary);
      box-shadow: 0 10px 40px rgba(79, 70, 229, 0.3);
    }

    .step-pulse {
      position: absolute;
      inset: -6px;
      border-radius: 50%;
      background: white;
      z-index: -1;
      box-shadow: var(--shadow-lg);
      transition: all 0.4s ease;
    }

    .step-number.active .step-pulse {
      animation: step-pulse-anim 2s ease-in-out infinite;
    }

    @keyframes step-pulse-anim {
      0%, 100% { transform: scale(1); box-shadow: var(--shadow-lg); }
      50% { transform: scale(1.08); box-shadow: 0 0 30px rgba(79, 70, 229, 0.2); }
    }

    .step-number span {
      font-family: var(--font-display);
      font-size: 1.75rem;
      font-weight: 800;
      color: var(--neutral-500);
      transition: color 0.4s ease;
    }

    .step-number.active span {
      color: white;
    }

    .step-content {
      max-width: 280px;
    }

    .step-icon {
      font-size: 2.5rem;
      margin-bottom: 16px;
      transition: transform 0.3s ease;
    }

    .step:hover .step-icon {
      transform: scale(1.15) rotate(-5deg);
    }

    .step-content h3 {
      font-size: 1.25rem;
      margin-bottom: 12px;
      color: var(--neutral-800);
    }

    .step-content p {
      font-size: 0.95rem;
      color: var(--neutral-500);
      line-height: 1.6;
    }

    /* Security Banner */
    .security-banner {
      display: flex;
      align-items: center;
      gap: 40px;
      padding: 40px 50px;
      background: linear-gradient(135deg, var(--neutral-900) 0%, var(--neutral-800) 50%, var(--neutral-900) 100%);
      background-size: 200% 200%;
      animation: gradient-flow 8s ease infinite;
      border-radius: var(--radius-2xl);
      color: white;
      position: relative;
      overflow: hidden;
    }

    .security-banner::before {
      content: '';
      position: absolute;
      inset: 0;
      background: radial-gradient(circle at 20% 50%, rgba(51, 195, 240, 0.1), transparent 50%),
                  radial-gradient(circle at 80% 50%, rgba(79, 70, 229, 0.1), transparent 50%);
      pointer-events: none;
    }

    .security-icon {
      flex-shrink: 0;
      width: 80px;
      height: 80px;
      background: linear-gradient(135deg, rgba(51, 195, 240, 0.2) 0%, rgba(14, 165, 233, 0.2) 100%);
      border-radius: var(--radius-xl);
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--accent-400);
      transition: transform 0.3s ease;
    }

    .security-banner:hover .security-icon {
      transform: rotate(-10deg) scale(1.05);
    }

    .security-content {
      flex: 1;
    }

    .security-content h4 {
      font-size: 1.25rem;
      color: white;
      margin-bottom: 8px;
    }

    .security-content p {
      color: rgba(255, 255, 255, 0.7);
      font-size: 0.95rem;
      line-height: 1.6;
    }

    .security-badges {
      display: flex;
      gap: 16px;
    }

    .badge-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
      padding: 16px 24px;
      background: rgba(255, 255, 255, 0.05);
      border-radius: var(--radius-lg);
      border: 1px solid rgba(255, 255, 255, 0.1);
      font-size: 0.85rem;
      font-weight: 600;
      transition: all 0.3s ease;
    }

    .badge-item:hover {
      background: rgba(255, 255, 255, 0.1);
      transform: translateY(-3px);
      border-color: rgba(255, 255, 255, 0.2);
    }

    .badge-item span:first-child {
      font-size: 1.25rem;
    }

    @media (max-width: 1024px) {
      .security-banner {
        flex-wrap: wrap;
        gap: 24px;
        padding: 30px;
      }

      .security-icon {
        width: 60px;
        height: 60px;
      }

      .security-badges {
        width: 100%;
        justify-content: center;
      }
    }

    @media (max-width: 768px) {
      .steps-container {
        flex-direction: column;
        gap: 40px;
      }

      .steps-line {
        display: none;
      }

      .step {
        flex-direction: row;
        text-align: left;
        gap: 24px;
      }

      .step-number {
        margin-bottom: 0;
        width: 60px;
        height: 60px;
        flex-shrink: 0;
      }

      .step-number span {
        font-size: 1.25rem;
      }

      .step-icon {
        font-size: 2rem;
        margin-bottom: 8px;
      }

      .security-banner {
        flex-direction: column;
        text-align: center;
      }

      .security-badges {
        flex-wrap: wrap;
      }
    }

    /* Dark Mode */
    :host-context(html.dark) .how-it-works { background: transparent; }
    :host-context(html.dark) .section-header h2 { color: #f1f5f9; }
    :host-context(html.dark) .section-header p { color: #94a3b8; }
    :host-context(html.dark) .section-badge { background: rgba(51, 195, 240, 0.15); }
    :host-context(html.dark) .step-number { background: #334155; }
    :host-context(html.dark) .step-pulse { background: #1e293b; }
    :host-context(html.dark) .step-number span { color: #94a3b8; }
    :host-context(html.dark) .step-content h3 { color: #f1f5f9; }
    :host-context(html.dark) .step-content p { color: #94a3b8; }
    :host-context(html.dark) .steps-line { background: #334155; }
  `]
})
export class HowItWorksComponent implements AfterViewInit, OnDestroy {
  steps = [
    {
      icon: '📱',
      title: 'Descarga la App',
      description: 'Instala HerpesDetect desde App Store o Google Play. El registro es rápido y totalmente anónimo.'
    },
    {
      icon: '📸',
      title: 'Realiza el Análisis',
      description: 'Toma una foto siguiendo nuestras guías. Nuestra IA procesará la imagen de forma segura y confidencial.'
    },
    {
      icon: '✨',
      title: 'Obtén Resultados',
      description: 'Recibe un informe detallado con recomendaciones personalizadas y opciones de seguimiento profesional.'
    }
  ];

  securityBadges = [
    { icon: '🔐', label: 'AES-256', delay: 100 },
    { icon: '✓', label: 'HIPAA', delay: 200 },
    { icon: '✓', label: 'GDPR', delay: 300 }
  ];

  lineProgress = 0;
  activeStep = -1;
  private isBrowser: boolean;
  private scrollHandler: (() => void) | null = null;

  constructor(@Inject(PLATFORM_ID) platformId: Object, public i18n: I18nService) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  ngAfterViewInit() {
    if (!this.isBrowser) return;

    this.scrollHandler = () => {
      const section = document.querySelector('.steps-container') as HTMLElement;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const sectionCenter = rect.top + rect.height / 2;

      if (rect.top < windowHeight * 0.9) {
        // Calculate progress based on how far the top has moved up the screen (0 to 1)
        // Starts when top is at 80% viewport height, reaches 100% when top is at 20% viewport height
        const start = windowHeight * 0.8;
        const end = windowHeight * 0.2;
        const progress = Math.min(1, Math.max(0, (start - rect.top) / (start - end)));

        this.lineProgress = progress * 100;

        if (progress > 0.05) this.activeStep = 0;
        if (progress > 0.35) this.activeStep = 1;
        if (progress > 0.65) this.activeStep = 2;
      }
    };

    window.addEventListener('scroll', this.scrollHandler, { passive: true });
    this.scrollHandler();
  }

  ngOnDestroy() {
    if (this.scrollHandler) {
      window.removeEventListener('scroll', this.scrollHandler);
    }
  }
}
