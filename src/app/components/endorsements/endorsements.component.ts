import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScrollRevealDirective } from '../../directives/scroll-reveal.directive';
import { I18nService } from '../../services/i18n.service';

@Component({
  selector: 'app-endorsements',
  standalone: true,
  imports: [CommonModule, ScrollRevealDirective],
  template: `
    <section class="endorsements section" id="endorsements">
      <div class="container">
        <div class="section-header" appScrollReveal>
          <span class="section-badge">{{ i18n.t('endorsements.badge') }}</span>
          <h2>{{ i18n.t('endorsements.title') }} <span class="text-gradient">{{ i18n.t('endorsements.titleHighlight') }}</span></h2>
          <p>{{ i18n.t('endorsements.subtitle') }}</p>
        </div>

        <!-- Institution Logos -->
        <div class="logos-section" appScrollReveal revealDirection="up">
          <p class="logos-label">{{ i18n.t('endorsements.logosLabel') }}</p>
          <div class="logos-grid">
            <div class="logo-item" *ngFor="let logo of i18n.ta('endorsements.institutions')">
              <div class="logo-icon">{{ logo.icon }}</div>
              <span class="logo-name">{{ logo.name }}</span>
            </div>
          </div>
        </div>

        <!-- Expert Cards -->
        <div class="experts-grid">
          <div class="expert-card" *ngFor="let expert of i18n.ta('endorsements.experts'); let i = index"
               appScrollReveal revealDirection="up" [style.transition-delay]="(i * 0.1) + 's'">
            <div class="expert-header">
              <div class="expert-avatar" [style.background]="expert.avatarBg">
                {{ expert.initials }}
              </div>
              <div class="expert-info">
                <h4>{{ expert.name }}</h4>
                <span class="expert-title">{{ expert.title }}</span>
                <span class="expert-org">{{ expert.org }}</span>
              </div>
            </div>
            <blockquote class="expert-quote">
              "{{ expert.quote }}"
            </blockquote>
            <div class="expert-credentials">
              <span class="credential" *ngFor="let cred of expert.credentials">{{ cred }}</span>
            </div>
          </div>
        </div>

        <!-- Certifications -->
        <div class="certifications" appScrollReveal revealDirection="up">
          <div class="cert-item" *ngFor="let cert of i18n.ta('endorsements.certifications')">
            <div class="cert-icon">{{ cert.icon }}</div>
            <div class="cert-info">
              <strong>{{ cert.title }}</strong>
              <span>{{ cert.desc }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .endorsements {
      padding: var(--section-padding);
      background: linear-gradient(180deg, white 0%, var(--neutral-50) 100%);
    }

    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: var(--container-padding);
    }

    .section-header {
      text-align: center;
      margin-bottom: 60px;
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
      font-family: var(--font-display);
      font-size: 2.5rem;
      font-weight: 800;
      color: var(--neutral-900);
      margin-bottom: 16px;
    }

    .section-header p {
      font-size: 1.125rem;
      color: var(--neutral-500);
      max-width: 600px;
      margin: 0 auto;
    }

    .text-gradient {
      background: linear-gradient(135deg, #0ea5e9, #33C3F0, #38bdf8);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    /* Logos Section */
    .logos-section {
      text-align: center;
      margin-bottom: 60px;
    }

    .logos-label {
      font-size: 0.85rem;
      color: var(--neutral-400);
      text-transform: uppercase;
      letter-spacing: 2px;
      font-weight: 600;
      margin-bottom: 30px;
    }

    .logos-grid {
      display: flex;
      justify-content: center;
      gap: 40px;
      flex-wrap: wrap;
    }

    .logo-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 10px;
      padding: 20px 30px;
      background: white;
      border-radius: var(--radius-lg);
      border: 1px solid var(--neutral-200);
      transition: all 0.3s ease;
      min-width: 140px;
    }

    .logo-item:hover {
      transform: translateY(-4px);
      box-shadow: var(--shadow-lg);
      border-color: rgba(51, 195, 240, 0.3);
    }

    .logo-icon {
      font-size: 2rem;
    }

    .logo-name {
      font-size: 0.8rem;
      font-weight: 600;
      color: var(--neutral-600);
      text-align: center;
    }

    /* Expert Cards */
    .experts-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 24px;
      margin-bottom: 60px;
    }

    .expert-card {
      background: white;
      border-radius: var(--radius-xl);
      padding: 30px;
      border: 1px solid var(--neutral-200);
      transition: all 0.3s ease;
    }

    .expert-card:hover {
      transform: translateY(-6px);
      box-shadow: var(--shadow-xl);
      border-color: rgba(51, 195, 240, 0.3);
    }

    .expert-header {
      display: flex;
      gap: 16px;
      margin-bottom: 20px;
      align-items: center;
    }

    .expert-avatar {
      width: 52px;
      height: 52px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-weight: 700;
      font-size: 1.1rem;
      flex-shrink: 0;
    }

    .expert-info {
      display: flex;
      flex-direction: column;
    }

    .expert-info h4 {
      font-size: 1rem;
      font-weight: 700;
      color: var(--neutral-800);
      margin-bottom: 2px;
    }

    .expert-title {
      font-size: 0.8rem;
      color: var(--primary-600);
      font-weight: 600;
    }

    .expert-org {
      font-size: 0.75rem;
      color: var(--neutral-400);
    }

    .expert-quote {
      font-size: 0.92rem;
      color: var(--neutral-600);
      line-height: 1.7;
      font-style: italic;
      border-left: 3px solid #33C3F0;
      padding-left: 16px;
      margin-bottom: 20px;
    }

    .expert-credentials {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
    }

    .credential {
      display: inline-block;
      padding: 4px 12px;
      background: var(--neutral-100);
      color: var(--neutral-600);
      border-radius: var(--radius-full);
      font-size: 0.72rem;
      font-weight: 600;
    }

    /* Certifications */
    .certifications {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 20px;
    }

    .cert-item {
      display: flex;
      align-items: center;
      gap: 14px;
      padding: 20px;
      background: white;
      border-radius: var(--radius-lg);
      border: 1px solid var(--neutral-200);
      transition: all 0.3s ease;
    }

    .cert-item:hover {
      transform: translateY(-3px);
      box-shadow: var(--shadow-md);
    }

    .cert-icon {
      font-size: 1.8rem;
      flex-shrink: 0;
    }

    .cert-info {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .cert-info strong {
      font-size: 0.85rem;
      color: var(--neutral-800);
    }

    .cert-info span {
      font-size: 0.75rem;
      color: var(--neutral-500);
    }

    @media (max-width: 1024px) {
      .experts-grid { grid-template-columns: repeat(2, 1fr); }
      .certifications { grid-template-columns: repeat(2, 1fr); }
    }

    @media (max-width: 768px) {
      .section-header h2 { font-size: 1.8rem; }
      .experts-grid { grid-template-columns: 1fr; }
      .certifications { grid-template-columns: 1fr; }
      .logos-grid { gap: 16px; }
      .logo-item { min-width: 110px; padding: 14px 18px; }
    }

    /* Dark Mode */
    :host-context(html.dark) .endorsements { background: transparent; }
    :host-context(html.dark) .section-header h2 { color: #f1f5f9; }
    :host-context(html.dark) .section-header p { color: #94a3b8; }
    :host-context(html.dark) .section-badge { background: rgba(51, 195, 240, 0.15); }
    :host-context(html.dark) .logos-label { color: #64748b; }
    :host-context(html.dark) .logo-item { background: #1e293b; border-color: #334155; }
    :host-context(html.dark) .logo-item:hover { border-color: #33C3F0; }
    :host-context(html.dark) .logo-name { color: #cbd5e1; }
    :host-context(html.dark) .expert-card { background: #1e293b; border-color: #334155; }
    :host-context(html.dark) .expert-card:hover { border-color: rgba(51, 195, 240, 0.3); }
    :host-context(html.dark) .expert-info h4 { color: #f1f5f9; }
    :host-context(html.dark) .expert-quote { color: #94a3b8; }
    :host-context(html.dark) .credential { background: #334155; color: #94a3b8; }
    :host-context(html.dark) .cert-item { background: #1e293b; border-color: #334155; }
    :host-context(html.dark) .cert-info strong { color: #f1f5f9; }
    :host-context(html.dark) .cert-info span { color: #94a3b8; }
  `]
})
export class EndorsementsComponent {
  constructor(public i18n: I18nService) { }
  institutions = [
    { icon: '🏥', name: 'Instituto Nacional de Dermatología' },
    { icon: '🔬', name: 'Centro de Investigación Biomédica' },
    { icon: '🎓', name: 'Universidad Autónoma de Medicina' },
    { icon: '🏛️', name: 'Sociedad de Infectología' },
    { icon: '🧪', name: 'Laboratorio de IA Médica' }
  ];

  experts = [
    {
      name: 'Dra. Elena Morales',
      initials: 'EM',
      avatarBg: 'linear-gradient(135deg, #0ea5e9, #33C3F0)',
      title: 'Dermatóloga Especialista',
      org: 'Hospital Central de México',
      quote: 'La precisión del algoritmo de HerpesDetect supera muchas herramientas de diagnóstico iniciales. Es un complemento valioso para la atención médica.',
      credentials: ['MD, PhD', 'Dermatología', '15+ años exp.']
    },
    {
      name: 'Dr. Miguel Herrera',
      initials: 'MH',
      avatarBg: 'linear-gradient(135deg, #0284c7, #0ea5e9)',
      title: 'Investigador en IA Médica',
      org: 'Centro de Investigación Biomédica',
      quote: 'El modelo de machine learning utilizado demuestra una capacidad de detección comparable a la de especialistas con años de experiencia.',
      credentials: ['PhD en IA', 'Machine Learning', '50+ papers']
    },
    {
      name: 'Dra. Sofía Ramírez',
      initials: 'SR',
      avatarBg: 'linear-gradient(135deg, #33C3F0, #38bdf8)',
      title: 'Infectóloga Clínica',
      org: 'Instituto de Salud Pública',
      quote: 'Herramientas como HerpesDetect ayudan a reducir el estigma y facilitán el acceso rápido a información de salud de calidad.',
      credentials: ['Infectología', 'Salud Pública', '12+ años exp.']
    }
  ];

  certifications = [
    { icon: '🔐', title: 'HIPAA Compliant', desc: 'Cumplimiento total de privacidad' },
    { icon: '✅', title: 'CE Marking', desc: 'Certificación europea' },
    { icon: '🛡️', title: 'ISO 27001', desc: 'Seguridad de la información' },
    { icon: '📋', title: 'FDA Registered', desc: 'Registro regulatorio' }
  ];
}
