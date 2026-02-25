import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScrollRevealDirective } from '../../directives/scroll-reveal.directive';
import { I18nService } from '../../services/i18n.service';
import { ChatService } from '../../services/chat.service';

@Component({
  selector: 'app-faq',
  standalone: true,
  imports: [CommonModule, ScrollRevealDirective],
  template: `
    <section class="faq section" id="faq">
      <div class="container">
        <div class="section-header" appScrollReveal revealDirection="blur">
          <span class="section-badge">{{ i18n.t('faq.badge') }}</span>
          <h2>{{ i18n.t('faq.title') }} <span class="text-gradient">{{ i18n.t('faq.titleHighlight') }}</span></h2>
          <p>{{ i18n.t('faq.subtitle') }}</p>
        </div>

        <div class="faq-list">
          <div class="faq-item" *ngFor="let faq of i18n.ta('faq.items'); let i = index"
               [class.active]="activeIndex === i"
               appScrollReveal [revealDelay]="i * 80" revealDirection="blur">
            <div class="faq-question" (click)="toggle(i)">
              <div class="q-icon">
                <span>{{ activeIndex === i ? '−' : '+' }}</span>
              </div>
              <h4>{{ faq.question }}</h4>
              <div class="faq-chevron" [class.rotated]="activeIndex === i">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M6 9l6 6 6-6"/>
                </svg>
              </div>
            </div>
            <div class="faq-answer" [class.open]="activeIndex === i">
              <div class="answer-inner">
                <p>{{ faq.answer }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- CTA -->
        <div class="faq-cta" appScrollReveal revealDirection="scale">
          <div class="cta-inner">
            <h3>{{ i18n.t('faq.ctaTitle') }}</h3>
            <p>{{ i18n.t('faq.ctaSubtitle') }}</p>
            <a (click)="openChat($event)" class="btn btn-primary btn-lg btn-ripple" style="cursor:pointer">{{ i18n.t('faq.ctaBtn') }}</a>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .faq {
      background: white;
    }

    .section-header {
      text-align: center;
      max-width: 700px;
      margin: 0 auto 50px;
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

    .faq-list {
      max-width: 800px;
      margin: 0 auto 60px;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .faq-item {
      background: var(--neutral-50);
      border-radius: var(--radius-xl);
      border: 2px solid transparent;
      overflow: hidden;
      transition: all 0.4s cubic-bezier(0.23, 1, 0.32, 1);
    }

    .faq-item:hover {
      background: white;
      box-shadow: var(--shadow-md);
    }

    .faq-item.active {
      background: white;
      border-color: var(--primary-100);
      box-shadow: var(--shadow-lg), 0 0 0 4px rgba(79, 70, 229, 0.05);
    }

    .faq-question {
      display: flex;
      align-items: center;
      gap: 16px;
      padding: 24px;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .q-icon {
      width: 36px;
      height: 36px;
      background: var(--neutral-200);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.25rem;
      font-weight: 700;
      color: var(--neutral-500);
      flex-shrink: 0;
      transition: all 0.4s cubic-bezier(0.23, 1, 0.32, 1);
    }

    .faq-item.active .q-icon {
      background: var(--gradient-primary);
      color: white;
      transform: rotate(90deg);
    }

    .faq-question h4 {
      flex: 1;
      font-size: 1.05rem;
      color: var(--neutral-800);
      font-weight: 600;
      transition: color 0.3s ease;
    }

    .faq-item.active .faq-question h4 {
      color: var(--primary-700);
    }

    .faq-chevron {
      transition: transform 0.4s cubic-bezier(0.23, 1, 0.32, 1);
      color: var(--neutral-400);
    }

    .faq-chevron.rotated {
      transform: rotate(180deg);
      color: var(--primary-500);
    }

    .faq-answer {
      display: grid;
      grid-template-rows: 0fr;
      transition: grid-template-rows 0.5s cubic-bezier(0.23, 1, 0.32, 1);
    }

    .faq-answer.open {
      grid-template-rows: 1fr;
    }

    .answer-inner {
      overflow: hidden;
    }

    .answer-inner p {
      padding: 0 24px 24px 76px;
      color: var(--neutral-600);
      line-height: 1.8;
      font-size: 0.95rem;
    }

    /* FAQ CTA */
    .faq-cta {
      text-align: center;
    }

    .cta-inner {
      padding: 50px;
      background: linear-gradient(135deg, var(--primary-50) 0%, rgba(168, 85, 247, 0.05) 100%);
      border-radius: var(--radius-2xl);
      border: 1px dashed var(--primary-200);
    }

    .cta-inner h3 {
      font-size: 1.5rem;
      color: var(--neutral-800);
      margin-bottom: 10px;
    }

    .cta-inner p {
      color: var(--neutral-500);
      margin-bottom: 24px;
    }

    @media (max-width: 768px) {
      .faq-question {
        padding: 20px;
      }

      .answer-inner p {
        padding: 0 20px 20px 20px;
      }

      .cta-inner {
        padding: 30px;
      }
    }

    /* Dark Mode */
    :host-context(html.dark) .faq { background: transparent; }
    :host-context(html.dark) .section-header h2 { color: #f1f5f9; }
    :host-context(html.dark) .section-header p { color: #94a3b8; }
    :host-context(html.dark) .section-badge { background: rgba(51, 195, 240, 0.15); }
    :host-context(html.dark) .faq-item { background: #1e293b; }
    :host-context(html.dark) .faq-item:hover { background: #1e293b; box-shadow: 0 4px 12px rgba(0,0,0,0.3); }
    :host-context(html.dark) .faq-item.active { background: #1e293b; border-color: #33C3F0; box-shadow: 0 0 0 4px rgba(51, 195, 240, 0.1); }
    :host-context(html.dark) .faq-question h4 { color: #f1f5f9; }
    :host-context(html.dark) .faq-chevron { color: #94a3b8; }
    :host-context(html.dark) .q-icon { background: #334155; color: #94a3b8; }
    :host-context(html.dark) .answer-inner p { color: #94a3b8; }
    :host-context(html.dark) .cta-inner { background: rgba(51, 195, 240, 0.08); border-color: #334155; }
    :host-context(html.dark) .cta-inner h3 { color: #f1f5f9; }
    :host-context(html.dark) .cta-inner p { color: #94a3b8; }
  `]
})
export class FaqComponent {
  activeIndex: number | null = null;

  constructor(public i18n: I18nService, private chatService: ChatService) { }

  faqs = [
    {
      question: '¿Qué tan preciso es el análisis de HerpesDetect?',
      answer: 'HerpesDetect utiliza algoritmos de inteligencia artificial entrenados con más de 5 millones de casos clínicos, logrando una precisión del 98% en la detección. Sin embargo, siempre recomendamos consultar con un profesional médico para un diagnóstico definitivo.'
    },
    {
      question: '¿Cómo protegen mi privacidad?',
      answer: 'Utilizamos encriptación AES-256 de grado militar para todos los datos. Las imágenes se procesan localmente en tu dispositivo cuando es posible, y cualquier dato transmitido está protegido con TLS 1.3. Nunca vendemos ni compartimos tu información con terceros. Cumplimos con HIPAA y GDPR.'
    },
    {
      question: '¿Pueden ver mis fotos o resultados?',
      answer: 'No. Tu privacidad es absoluta. Las imágenes y resultados están encriptados y solo tú tienes acceso. Nuestro equipo no puede ver ni acceder a tus datos personales o médicos bajo ninguna circunstancia.'
    },
    {
      question: '¿Puedo usar la app sin conexión a internet?',
      answer: 'Sí, la funcionalidad de análisis básica está disponible offline. Los resultados se sincronizan automáticamente cuando vuelvas a tener conexión. El historial completo está siempre disponible en tu dispositivo.'
    },
    {
      question: '¿Qué incluye la consulta médica del plan Premium?',
      answer: 'El plan Premium incluye consultas ilimitadas con dermatólogos y especialistas certificados a través de videollamada o chat en tiempo real. Los especialistas pueden revisar tus resultados y proporcionarte orientación personalizada.'
    },
    {
      question: '¿Puedo cancelar mi suscripción en cualquier momento?',
      answer: 'Sí, puedes cancelar tu suscripción en cualquier momento sin penalizaciones. Si cancelas, mantendrás acceso a las funciones premium hasta el final de tu período de facturación actual.'
    }
  ];

  toggle(index: number) {
    this.activeIndex = this.activeIndex === index ? null : index;
  }

  openChat(event: Event) {
    event.preventDefault();
    this.chatService.open();
  }
}
