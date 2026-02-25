import { Component, PLATFORM_ID, Inject } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { ScrollRevealDirective } from '../../directives/scroll-reveal.directive';
import { I18nService } from '../../services/i18n.service';

@Component({
  selector: 'app-testimonials',
  standalone: true,
  imports: [CommonModule, ScrollRevealDirective],
  template: `
    <section class="testimonials section" id="testimonials">
      <div class="container">
        <div class="section-header" appScrollReveal revealDirection="blur">
          <span class="section-badge">{{ i18n.t('testimonials.badge') }}</span>
          <h2>{{ i18n.t('testimonials.title') }} <span class="text-gradient">{{ i18n.t('testimonials.titleHighlight') }}</span></h2>
          <p>{{ i18n.t('testimonials.subtitle') }}</p>
        </div>

        <!-- Infinite 3D Carousel with Testimonial Cards -->
        <div class="carousel-wrapper">
          <div class="carousel-track" [style.--time]="'90s'" [style.--total]="packedTestimonials.length">
            <div class="carousel-item"
                 *ngFor="let testimonial of packedTestimonials; let i = index"
                 [style.--i]="i + 1">
              <div class="card-inner">
                <div class="testimonial-header">
                  <div class="avatar" [style.background]="testimonial.avatarBg">
                    {{ testimonial.initials }}
                  </div>
                  <div class="user-info">
                    <strong>{{ testimonial.name }}</strong>
                    <span>{{ testimonial.role }}</span>
                  </div>
                </div>
                <div class="rating">
                  <span *ngFor="let star of [1,2,3,4,5]" class="star"
                        [class.filled]="star <= testimonial.rating">★</span>
                </div>
                <p class="testimonial-text">{{ testimonial.text }}</p>
                <div class="testimonial-footer">
                  <span class="verified">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                      <path d="M20 6L9 17l-5-5"/>
                    </svg>
                    {{ i18n.t('testimonials.verified') }}
                  </span>
                  <span class="date">{{ testimonial.date }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Stats Bar -->
        <div class="stats-bar" appScrollReveal revealDirection="scale">
          <div class="stat-item" *ngFor="let stat of statsData">
            <span class="stat-value">{{ stat.value }}</span>
            <span class="stat-label">{{ stat.label }}</span>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .testimonials {
      background: linear-gradient(180deg, #f8fafc 0%, white 100%);
      overflow: hidden;
    }

    .section-header {
      text-align: center;
      max-width: 700px;
      margin: 0 auto 50px;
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

    /* ===== Infinite 3D Carousel ===== */
    .carousel-wrapper {
      position: relative;
      overflow: hidden;
      margin: 0 -100px 60px;
      padding: 20px 0;
      height: 300px;
    }

    .carousel-track {
      --left: -300rem;
      min-width: calc(6rem * var(--total));
      height: 100%;
      position: relative;
    }

    .carousel-item {
      position: absolute;
      width: 320px;
      height: 260px;
      left: 100%;
      display: flex;
      justify-content: center;
      perspective: 1000px;
      transform-style: preserve-3d;
      animation: scroll-left var(--time) linear infinite;
      animation-delay: calc(var(--time) / var(--total) * (var(--i) - 1) - var(--time));
      will-change: left;
      transition: 0.5s ease-in-out;
      cursor: pointer;
    }

    .carousel-item .card-inner {
      width: 100%;
      height: 100%;
      background: white;
      border-radius: var(--radius-xl);
      padding: 22px;
      border: 1px solid var(--neutral-100);
      transform: rotateY(-25deg);
      transition: 0.5s ease-in-out;
      display: flex;
      flex-direction: column;
      box-shadow: var(--shadow-md);
      mask: linear-gradient(black 80%, transparent 100%);
      -webkit-mask: linear-gradient(black 80%, transparent 100%);
    }

    .carousel-item:hover .card-inner {
      transform: rotateY(0deg) translateY(-8px);
      box-shadow: 0 20px 40px rgba(51, 195, 240, 0.2);
      border-color: #bae6fd;
      mask: none;
      -webkit-mask: none;
    }

    @keyframes scroll-left {
      to {
        left: var(--left);
      }
    }

    /* ===== Card Content ===== */
    .testimonial-header {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 10px;
    }

    .avatar {
      width: 42px;
      height: 42px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 700;
      color: white;
      font-size: 0.85rem;
      flex-shrink: 0;
    }

    .user-info {
      flex: 1;
    }

    .user-info strong {
      display: block;
      font-size: 0.9rem;
      color: var(--neutral-800);
    }

    .user-info span {
      font-size: 0.78rem;
      color: var(--neutral-400);
    }

    .rating {
      display: flex;
      gap: 2px;
      margin-bottom: 10px;
    }

    .star {
      font-size: 0.85rem;
      color: var(--neutral-200);
    }

    .star.filled {
      color: #f59e0b;
    }

    .testimonial-text {
      color: var(--neutral-600);
      line-height: 1.65;
      font-size: 0.85rem;
      flex: 1;
    }

    .testimonial-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-top: 10px;
      border-top: 1px solid var(--neutral-100);
      margin-top: 10px;
    }

    .verified {
      display: flex;
      align-items: center;
      gap: 6px;
      color: #33C3F0;
      font-size: 0.78rem;
      font-weight: 600;
    }

    .date {
      font-size: 0.78rem;
      color: var(--neutral-400);
    }

    /* ===== Stats Bar ===== */
    .stats-bar {
      display: flex;
      justify-content: center;
      gap: 60px;
      padding: 40px 50px;
      background: linear-gradient(135deg, #0c4a6e 0%, #0369a1 50%, #0c4a6e 100%);
      background-size: 200% 200%;
      animation: gradient-flow 8s ease infinite;
      border-radius: var(--radius-2xl);
      color: white;
    }

    .stat-item {
      text-align: center;
      transition: transform 0.3s ease;
    }

    .stat-item:hover {
      transform: scale(1.08);
    }

    .stat-value {
      display: block;
      font-family: var(--font-display);
      font-size: 2.5rem;
      font-weight: 800;
      margin-bottom: 4px;
    }

    .stat-label {
      font-size: 0.9rem;
      opacity: 0.7;
    }

    /* ===== Responsive ===== */
    @media (max-width: 768px) {
      .carousel-wrapper {
        margin: 0 -20px 40px;
        height: 280px;
      }

      .carousel-item {
        width: 280px;
        height: 240px;
      }

      .stats-bar {
        flex-wrap: wrap;
        gap: 30px;
        padding: 30px;
      }

      .stat-value {
        font-size: 2rem;
      }
    }

    /* Dark Mode */
    :host-context(html.dark) .testimonials { background: transparent; }
    :host-context(html.dark) .section-header h2 { color: #f1f5f9; }
    :host-context(html.dark) .section-header p { color: #94a3b8; }
    :host-context(html.dark) .section-badge { background: rgba(51, 195, 240, 0.15); }
    :host-context(html.dark) .card-inner { background: #1e293b; border-color: #334155; }
    :host-context(html.dark) .carousel-item:hover .card-inner { box-shadow: 0 20px 40px rgba(51, 195, 240, 0.15); border-color: #33C3F0; }
    :host-context(html.dark) .testimonial-header .name { color: #f1f5f9; }
    :host-context(html.dark) .testimonial-header .role { color: #94a3b8; }
    :host-context(html.dark) .testimonial-text { color: #cbd5e1; }
    :host-context(html.dark) .testimonial-date { color: #64748b; }
  `]
})
export class TestimonialsComponent {
  constructor(public i18n: I18nService) { }
  testimonials = [
    {
      name: 'María G.',
      role: 'Usuario Premium',
      initials: 'MG',
      avatarBg: 'linear-gradient(135deg, #33C3F0, #38bdf8)',
      rating: 5,
      text: 'Increíble herramienta. Me dio tranquilidad en minutos. La privacidad y la precisión son excepcionales. Recomiendo 100%.',
      date: 'Hace 2 días',
    },
    {
      name: 'Carlos R.',
      role: 'Usuario Básico',
      initials: 'CR',
      avatarBg: 'linear-gradient(135deg, #0ea5e9, #33C3F0)',
      rating: 5,
      text: 'Rápido y confiable. Los resultados fueron claros y las recomendaciones muy útiles. La mejor app de salud que he usado.',
      date: 'Hace 1 semana',
    },
    {
      name: 'Ana L.',
      role: 'Profesional Médica',
      initials: 'AL',
      avatarBg: 'linear-gradient(135deg, #38bdf8, #7dd3fc)',
      rating: 5,
      text: 'Como médica, estoy impresionada con la precisión del análisis. Recomiendo esta app a mis pacientes por su fiabilidad.',
      date: 'Hace 2 semanas',
    },
    {
      name: 'Roberto M.',
      role: 'Usuario Premium',
      initials: 'RM',
      avatarBg: 'linear-gradient(135deg, #0284c7, #33C3F0)',
      rating: 4,
      text: 'La consulta médica integrada es fantástica. Pude hablar con un especialista en minutos desde mi casa.',
      date: 'Hace 3 semanas',
    },
    {
      name: 'Laura P.',
      role: 'Usuario Premium',
      initials: 'LP',
      avatarBg: 'linear-gradient(135deg, #33C3F0, #bae6fd)',
      rating: 5,
      text: 'Me encanta el seguimiento a largo plazo. Los gráficos son claros y me ayudan a entender mi progreso de salud.',
      date: 'Hace 1 mes',
    }
  ];

  get packedTestimonials() {
    return [...this.testimonials, ...this.testimonials, ...this.testimonials, ...this.testimonials];
  }

  statsData = [
    { value: '50,000+', label: 'Usuarios activos' },
    { value: '98%', label: 'Precisión' },
    { value: '4.9★', label: 'Calificación' },
    { value: '24/7', label: 'Soporte' }
  ];
}
