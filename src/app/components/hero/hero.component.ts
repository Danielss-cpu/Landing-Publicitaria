import { Component, OnInit, ElementRef, ViewChildren, QueryList, AfterViewInit, PLATFORM_ID, Inject, NgZone, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { MouseParallaxDirective } from '../../directives/mouse-parallax.directive';
import { TiltEffectDirective } from '../../directives/tilt-effect.directive';
import { I18nService } from '../../services/i18n.service';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule, MouseParallaxDirective, TiltEffectDirective],
  template: `
    <section class="hero" id="hero">
      <!-- Animated Particles Background -->
      <div class="hero-bg">
        <div class="gradient-orb orb-1" appMouseParallax [parallaxIntensity]="25"></div>
        <div class="gradient-orb orb-2" appMouseParallax [parallaxIntensity]="-20"></div>
        <div class="gradient-orb orb-3" appMouseParallax [parallaxIntensity]="15"></div>
        <div class="grid-pattern"></div>
        <div class="particles">
          <div class="particle" *ngFor="let p of particles"
               [style.left.%]="p.x"
               [style.top.%]="p.y"
               [style.width.px]="p.size"
               [style.height.px]="p.size"
               [style.animationDelay]="p.delay + 's'"
               [style.animationDuration]="p.duration + 's'">
          </div>
        </div>
      </div>

      <div class="container hero-content">
        <div class="hero-text">
          <div class="badge animate-blur-in">
            <span class="badge-dot"></span>
            <span class="badge-typing">
              <span *ngFor="let char of i18n.t('hero.badgeText').split(''); let i = index"
                    class="typing-char"
                    [style.animationDelay]="(i * 0.04) + 's'">{{ char }}</span>
            </span>
          </div>

          <h1>
            <span class="text-reveal-line animate-fade-in-up" style="animation-delay: 0.2s">
              {{ i18n.t('hero.titleLine1') }}
            </span>
            <span class="text-reveal-line animate-fade-in-up" style="animation-delay: 0.4s">
              <span class="text-gradient text-gradient-animated">{{ i18n.t('hero.titleHighlight') }}</span>
            </span>
          </h1>

          <p class="hero-description animate-fade-in-up" style="animation-delay: 0.5s">
            {{ i18n.t('hero.description') }}
          </p>

          <div class="hero-actions animate-fade-in-up" style="animation-delay: 0.6s">
            <a href="#pricing" class="btn btn-primary btn-lg btn-ripple hero-btn" (click)="createRipple($event)">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
              {{ i18n.t('hero.btnPrimary') }}
            </a>
            <a href="#how-it-works" class="btn btn-secondary btn-lg hero-btn">
              {{ i18n.t('hero.btnSecondary') }}
            </a>
          </div>

          <div class="hero-stats animate-fade-in-up" style="animation-delay: 0.7s">
            <div class="stat" *ngFor="let stat of i18n.ta('hero.stats'); let i = index">
              <span class="stat-number" #statNumber [attr.data-target]="stat.value" [attr.data-suffix]="stat.suffix">
                0{{ stat.suffix }}
              </span>
              <span class="stat-label">{{ stat.label }}</span>
            </div>
          </div>
        </div>

        <div class="hero-visual animate-scale-in" style="animation-delay: 0.4s">
          <div class="phone-mockup" appTiltEffect [tiltMaxAngle]="12" [tiltScale]="1.03">
            <div class="phone-frame">
              <div class="phone-screen">
                <div class="app-header">
                  <div class="app-logo-small"></div>
                  <span>HerpesDetect</span>
                </div>
                <div class="app-content">
                  <div class="scan-area">
                    <div class="scan-ring"></div>
                    <div class="scan-ring ring-2"></div>
                    <div class="scan-ring ring-3"></div>
                    <div class="scan-icon">
                      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                        <circle cx="12" cy="12" r="10"/>
                        <path d="M12 6v6l4 2"/>
                      </svg>
                    </div>
                  </div>
                  <div class="result-card">
                    <div class="result-header">
                      <span class="result-badge success">{{ i18n.t('hero.resultBadge') }}</span>
                    </div>
                    <div class="result-progress">
                      <div class="progress-bar">
                        <div class="progress-fill"></div>
                      </div>
                      <span>{{ i18n.t('hero.resultLabel') }}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div class="floating-card card-1 animate-float">
              <div class="floating-icon">🔒</div>
              <span>{{ i18n.t('hero.floatingCard1') }}</span>
            </div>
            <div class="floating-card card-2 animate-float" style="animation-delay: -2s">
              <div class="floating-icon">⚡</div>
              <span>{{ i18n.t('hero.floatingCard2') }}</span>
            </div>
            <div class="floating-card card-3 animate-float" style="animation-delay: -4s">
              <div class="floating-icon">🎯</div>
              <span>{{ i18n.t('hero.floatingCard3') }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Scroll Indicator -->
      <div class="scroll-indicator">
        <div class="scroll-mouse">
          <div class="scroll-wheel"></div>
        </div>
        <span>{{ i18n.t('hero.scrollText') }}</span>
      </div>

      <!-- Wave Divider -->
      <div class="wave-divider">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <path d="M0 120L60 105C120 90 240 60 360 52.5C480 45 600 60 720 67.5C840 75 960 75 1080 67.5C1200 60 1320 45 1380 37.5L1440 30V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
                fill="white"/>
        </svg>
      </div>
    </section>
  `,
  styles: [`
    .hero {
      min-height: 100vh;
      display: flex;
      align-items: center;
      position: relative;
      padding: 120px 0 80px;
      overflow: hidden;
      background: linear-gradient(180deg, #f8fafc 0%, #f1f5f9 100%);
    }

    .hero-bg {
      position: absolute;
      inset: 0;
      overflow: hidden;
      pointer-events: none;
    }

    .gradient-orb {
      position: absolute;
      border-radius: 50%;
      filter: blur(80px);
      opacity: 0.5;
      will-change: transform;
    }

    .orb-1 {
      width: 600px;
      height: 600px;
      background: linear-gradient(135deg, #0ea5e9 0%, #33C3F0 100%);
      top: -200px;
      right: -100px;
      opacity: 0.3;
    }

    .orb-2 {
      width: 400px;
      height: 400px;
      background: linear-gradient(135deg, #33C3F0 0%, #38bdf8 100%);
      bottom: -100px;
      left: -100px;
      opacity: 0.25;
    }

    .orb-3 {
      width: 300px;
      height: 300px;
      background: linear-gradient(135deg, #38bdf8 0%, #7dd3fc 100%);
      top: 50%;
      left: 30%;
      opacity: 0.2;
    }

    .grid-pattern {
      position: absolute;
      inset: 0;
      background-image:
        linear-gradient(rgba(79, 70, 229, 0.03) 1px, transparent 1px),
        linear-gradient(90deg, rgba(79, 70, 229, 0.03) 1px, transparent 1px);
      background-size: 60px 60px;
    }

    /* Floating Particles */
    .particles {
      position: absolute;
      inset: 0;
    }

    .particle {
      position: absolute;
      background: radial-gradient(circle, rgba(79, 70, 229, 0.3), transparent);
      border-radius: 50%;
      animation: particle-float 8s ease-in-out infinite;
    }

    @keyframes particle-float {
      0%, 100% {
        transform: translateY(0) scale(1);
        opacity: 0.4;
      }
      50% {
        transform: translateY(-30px) scale(1.2);
        opacity: 0.8;
      }
    }

    .hero-content {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 60px;
      align-items: center;
      position: relative;
      z-index: 1;
    }

    .hero-text {
      max-width: 600px;
    }

    /* Badge with typing effect */
    .badge {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 8px 16px;
      background: white;
      border-radius: var(--radius-full);
      box-shadow: var(--shadow-md);
      font-size: 0.875rem;
      font-weight: 500;
      color: var(--primary-700);
      margin-bottom: 24px;
    }

    .badge-dot {
      width: 8px;
      height: 8px;
      background: var(--success);
      border-radius: 50%;
      animation: pulse-glow 2s ease-in-out infinite;
    }

    .badge-typing {
      display: inline-flex;
    }

    .typing-char {
      display: inline-block;
      opacity: 0;
      animation: text-reveal-char 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    }

    /* Text Reveal Animation */
    .text-reveal-line {
      display: block;
    }

    .hero h1 {
      margin-bottom: 24px;
      line-height: 1.1;
      perspective: 500px;
    }

    .text-gradient-animated {
      background: linear-gradient(135deg, #0ea5e9 0%, #33C3F0 25%, #38bdf8 50%, #33C3F0 75%, #0ea5e9 100%);
      background-size: 200% auto;
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      animation: gradient-shift 4s ease infinite;
    }

    .hero-description {
      font-size: 1.125rem;
      color: var(--neutral-600);
      margin-bottom: 32px;
      line-height: 1.8;
    }

    .hero-actions {
      display: flex;
      gap: 16px;
      margin-bottom: 48px;
    }

    .hero-btn {
      position: relative;
      overflow: hidden;
    }

    .hero-stats {
      display: flex;
      align-items: center;
      gap: 32px;
      padding: 24px 32px;
      background: white;
      border-radius: var(--radius-xl);
      box-shadow: var(--shadow-lg);
      backdrop-filter: blur(10px);
      border: 1px solid rgba(79, 70, 229, 0.08);
    }

    .stat {
      display: flex;
      flex-direction: column;
      gap: 4px;
      position: relative;
    }

    .stat:not(:last-child)::after {
      content: '';
      position: absolute;
      right: -16px;
      top: 50%;
      transform: translateY(-50%);
      width: 1px;
      height: 40px;
      background: var(--neutral-200);
    }

    .stat-number {
      font-family: var(--font-display);
      font-size: 1.75rem;
      font-weight: 800;
      background: var(--gradient-primary);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .stat-label {
      font-size: 0.875rem;
      color: var(--neutral-500);
      font-weight: 500;
    }

    /* Phone Mockup */
    .hero-visual {
      position: relative;
      display: flex;
      justify-content: center;
    }

    .phone-mockup {
      position: relative;
    }

    .phone-frame {
      width: 280px;
      height: 570px;
      background: linear-gradient(145deg, #0c4a6e 0%, #0369a1 100%);
      border-radius: 40px;
      padding: 12px;
      box-shadow:
        0 50px 100px -20px rgba(79, 70, 229, 0.3),
        0 30px 60px -30px rgba(0, 0, 0, 0.3),
        inset 0 1px 0 rgba(255, 255, 255, 0.1);
    }

    .phone-screen {
      width: 100%;
      height: 100%;
      background: linear-gradient(180deg, #0c4a6e 0%, #0369a1 100%);
      border-radius: 32px;
      overflow: hidden;
      padding: 20px;
      display: flex;
      flex-direction: column;
    }

    .app-header {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-bottom: 30px;
      color: white;
      font-weight: 600;
      font-size: 0.9rem;
    }

    .app-logo-small {
      width: 28px;
      height: 28px;
      background: var(--gradient-accent);
      border-radius: 8px;
    }

    .app-content {
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 30px;
    }

    .scan-area {
      position: relative;
      width: 150px;
      height: 150px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .scan-ring {
      position: absolute;
      inset: 0;
      border: 2px solid rgba(51, 195, 240, 0.3);
      border-radius: 50%;
      animation: pulse-ring 2s ease-out infinite;
    }

    .scan-ring.ring-2 {
      animation-delay: 0.7s;
    }

    .scan-ring.ring-3 {
      animation-delay: 1.4s;
      border-color: rgba(79, 70, 229, 0.2);
    }

    @keyframes pulse-ring {
      0% {
        transform: scale(0.8);
        opacity: 1;
      }
      100% {
        transform: scale(1.4);
        opacity: 0;
      }
    }

    .scan-icon {
      width: 80px;
      height: 80px;
      background: linear-gradient(135deg, rgba(51, 195, 240, 0.2) 0%, rgba(14, 165, 233, 0.2) 100%);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--accent-400);
    }

    .result-card {
      width: 100%;
      background: rgba(255, 255, 255, 0.1);
      backdrop-filter: blur(10px);
      border-radius: 16px;
      padding: 16px;
      border: 1px solid rgba(255, 255, 255, 0.1);
    }

    .result-header {
      margin-bottom: 12px;
    }

    .result-badge {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 6px 12px;
      border-radius: 20px;
      font-size: 0.75rem;
      font-weight: 600;
    }

    .result-badge.success {
      background: rgba(16, 185, 129, 0.2);
      color: #34d399;
    }

    .result-progress {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .progress-bar {
      height: 6px;
      background: rgba(255, 255, 255, 0.1);
      border-radius: 3px;
      overflow: hidden;
    }

    .progress-fill {
      height: 100%;
      width: 92%;
      background: var(--gradient-accent);
      border-radius: 3px;
      animation: progress-animate 2s ease-out 1s both;
    }

    @keyframes progress-animate {
      from { width: 0%; }
      to { width: 92%; }
    }

    .result-progress span {
      font-size: 0.75rem;
      color: rgba(255, 255, 255, 0.7);
    }

    /* Floating Cards */
    .floating-card {
      position: absolute;
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 12px 18px;
      background: white;
      border-radius: var(--radius-lg);
      box-shadow: var(--shadow-xl);
      font-size: 0.85rem;
      font-weight: 600;
      color: var(--neutral-700);
      transition: transform 0.3s ease;
    }

    .floating-card:hover {
      transform: translateY(-5px) scale(1.05) !important;
    }

    .floating-icon {
      font-size: 1.25rem;
    }

    .card-1 {
      top: 80px;
      left: -60px;
    }

    .card-2 {
      top: 50%;
      right: -80px;
    }

    .card-3 {
      bottom: 80px;
      left: -40px;
    }

    /* Scroll Indicator */
    .scroll-indicator {
      position: absolute;
      bottom: 80px;
      left: 50%;
      transform: translateX(-50%);
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 12px;
      color: var(--neutral-400);
      font-size: 0.75rem;
      animation: fade-in-up 1s ease-out 1.5s both;
    }

    .scroll-mouse {
      width: 24px;
      height: 38px;
      border: 2px solid var(--neutral-300);
      border-radius: 12px;
      display: flex;
      justify-content: center;
      padding-top: 8px;
    }

    .scroll-wheel {
      width: 4px;
      height: 8px;
      background: var(--primary-500);
      border-radius: 2px;
      animation: scroll-wheel 2s ease-in-out infinite;
    }

    @keyframes scroll-wheel {
      0%, 100% { transform: translateY(0); opacity: 1; }
      50% { transform: translateY(8px); opacity: 0.3; }
    }

    /* Wave Divider */
    .wave-divider {
      position: absolute;
      bottom: -2px;
      left: 0;
      right: 0;
      z-index: 2;
      line-height: 0;
    }

    .wave-divider svg {
      width: 100%;
      height: 80px;
    }

    /* Responsive */
    @media (max-width: 1024px) {
      .hero-content {
        grid-template-columns: 1fr;
        text-align: center;
      }

      .hero-text {
        max-width: 100%;
      }

      .hero-actions {
        justify-content: center;
      }

      .hero-stats {
        justify-content: center;
      }

      .hero-visual {
        order: -1;
      }

      .phone-frame {
        width: 240px;
        height: 490px;
      }

      .floating-card {
        display: none;
      }
    }

    @media (max-width: 768px) {
      .hero {
        padding: 100px 0 60px;
      }

      .hero-actions {
        flex-direction: column;
        width: 100%;
      }

      .hero-actions .btn {
        width: 100%;
      }

      .hero-stats {
        flex-wrap: wrap;
        gap: 24px;
        padding: 20px;
      }

      .stat::after {
        display: none;
      }

      .scroll-indicator {
        display: none;
      }

      .wave-divider svg {
        height: 40px;
      }
    }

    /* Dark Mode */
    :host-context(html.dark) .hero { background: transparent; }
    :host-context(html.dark) .hero h1 { color: #f1f5f9; }
    :host-context(html.dark) .hero-description { color: #94a3b8; }
    :host-context(html.dark) .stat-label { color: #94a3b8; }
    :host-context(html.dark) .badge { background: rgba(51, 195, 240, 0.1); color: #38bdf8; border: 1px solid rgba(51, 195, 240, 0.2); }
    :host-context(html.dark) .trust-bar { background: rgba(15, 23, 42, 0.9); border-color: #334155; }
    :host-context(html.dark) .trust-item span:last-child { color: #cbd5e1; }
  `]
})
export class HeroComponent implements AfterViewInit, OnDestroy {
  @ViewChildren('statNumber') statNumbers!: QueryList<ElementRef>;

  stats = [
    { value: 98, suffix: '%', label: 'Precisión' },
    { value: 50, suffix: 'K+', label: 'Usuarios' },
    { value: 100, suffix: '%', label: 'Confidencial' }
  ];

  badgeChars: string[] = 'Tecnología de IA Avanzada'.split('');

  particles = Array.from({ length: 20 }, () => ({
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 4 + 2,
    delay: Math.random() * 5,
    duration: Math.random() * 4 + 6
  }));

  private isBrowser: boolean;
  private hasAnimated = false;
  private langSub?: Subscription;

  constructor(@Inject(PLATFORM_ID) platformId: Object, public i18n: I18nService) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  ngAfterViewInit() {
    if (!this.isBrowser) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting && !this.hasAnimated) {
            this.hasAnimated = true;
            this.animateCounters();
            observer.disconnect();
          }
        });
      },
      { threshold: 0.5 }
    );

    setTimeout(() => {
      const statsContainer = document.querySelector('.hero-stats');
      if (statsContainer) {
        observer.observe(statsContainer);
      }
    }, 100);

    // Re-trigger animation on language change
    this.langSub = this.i18n.lang$.subscribe(() => {
      if (this.hasAnimated) { // Only if already on screen/animated once
        setTimeout(() => {
          this.animateCounters();
        }, 100); // Wait for DOM update
      }
    });
  }

  animateCounters() {
    this.statNumbers.forEach(el => {
      const element = el.nativeElement;
      const target = parseInt(element.getAttribute('data-target'), 10);
      const suffix = element.getAttribute('data-suffix') || '';
      const duration = 2000;
      const startTime = performance.now();

      const animate = (currentTime: number) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
        const current = Math.floor(easeOutQuart * target);

        element.textContent = current + suffix;

        if (progress < 1) {
          requestAnimationFrame(animate);
        } else {
          element.textContent = target + suffix;
        }
      };

      requestAnimationFrame(animate);
    });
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

    const existingRipple = button.querySelector('.ripple');
    if (existingRipple) existingRipple.remove();

    button.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  }

  ngOnDestroy() {
    if (this.langSub) {
      this.langSub.unsubscribe();
    }
  }
}
