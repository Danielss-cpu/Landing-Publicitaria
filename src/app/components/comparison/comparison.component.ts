import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScrollRevealDirective } from '../../directives/scroll-reveal.directive';
import { I18nService } from '../../services/i18n.service';

@Component({
  selector: 'app-comparison',
  standalone: true,
  imports: [CommonModule, ScrollRevealDirective],
  template: `
    <section class="comparison section" id="comparison">
      <div class="container">
        <div class="section-header" appScrollReveal>
          <span class="section-badge">{{ i18n.t('comparison.badge') }}</span>
          <h2>{{ i18n.t('comparison.title') }} <span class="text-gradient">{{ i18n.t('comparison.titleHighlight') }}</span></h2>
          <p>{{ i18n.t('comparison.subtitle') }}</p>
        </div>

        <div class="comparison-table-wrapper" appScrollReveal revealDirection="up">
          <div class="comparison-table">
            <!-- Header Row -->
            <div class="table-header">
              <div class="feature-col">Característica</div>
              <div class="method-col highlight-col">
                <div class="method-badge">⭐ Recomendado</div>
                <div class="method-icon">📱</div>
                <span>HerpesDetect</span>
              </div>
              <div class="method-col">
                <div class="method-icon">🏥</div>
                <span>Visita Médica</span>
              </div>
              <div class="method-col">
                <div class="method-icon">💊</div>
                <span>Test Farmacia</span>
              </div>
            </div>

            <!-- Data Rows -->
            <div class="table-row" *ngFor="let row of i18n.ta('comparison.comparisonData'); let i = index"
                 [style.animationDelay]="(i * 0.08) + 's'">
              <div class="feature-col">
                <span class="feature-icon">{{ row.icon }}</span>
                {{ row.feature }}
              </div>
              <div class="method-col highlight-col">
                <span class="value-badge" [class]="row.herpesDetect.type">
                  <span *ngIf="row.herpesDetect.type === 'check'" class="check-icon">✓</span>
                  <span *ngIf="row.herpesDetect.type === 'cross'" class="cross-icon">✗</span>
                  {{ row.herpesDetect.value }}
                </span>
              </div>
              <div class="method-col">
                <span class="value-badge" [class]="row.visitaMedica.type">
                  <span *ngIf="row.visitaMedica.type === 'check'" class="check-icon">✓</span>
                  <span *ngIf="row.visitaMedica.type === 'cross'" class="cross-icon">✗</span>
                  {{ row.visitaMedica.value }}
                </span>
              </div>
              <div class="method-col">
                <span class="value-badge" [class]="row.testFarmacia.type">
                  <span *ngIf="row.testFarmacia.type === 'check'" class="check-icon">✓</span>
                  <span *ngIf="row.testFarmacia.type === 'cross'" class="cross-icon">✗</span>
                  {{ row.testFarmacia.value }}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div class="comparison-cta" appScrollReveal revealDirection="up">
          <p>Únete a miles de usuarios que ya confían en HerpesDetect</p>
          <a href="#download" class="cta-btn">Descargar Gratis →</a>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .comparison {
      padding: var(--section-padding);
      background: linear-gradient(180deg, var(--neutral-50) 0%, white 50%, var(--neutral-50) 100%);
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

    /* Table */
    .comparison-table-wrapper {
      overflow-x: auto;
      -webkit-overflow-scrolling: touch;
      margin-bottom: 40px;
    }

    .comparison-table {
      min-width: 700px;
      border-radius: var(--radius-xl);
      overflow: hidden;
      border: 1px solid var(--neutral-200);
      background: white;
      box-shadow: var(--shadow-lg);
    }

    .table-header {
      display: grid;
      grid-template-columns: 1.5fr 1fr 1fr 1fr;
      background: linear-gradient(135deg, var(--neutral-900) 0%, var(--neutral-800) 100%);
      color: white;
      font-weight: 700;
      font-size: 0.95rem;
    }

    .table-header .feature-col {
      padding: 24px 28px;
      display: flex;
      align-items: center;
      font-family: var(--font-display);
      font-size: 1rem;
    }

    .table-header .method-col {
      padding: 20px 16px;
      text-align: center;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
      position: relative;
    }

    .table-header .highlight-col {
      background: rgba(51, 195, 240, 0.15);
      border-left: 2px solid rgba(51, 195, 240, 0.3);
      border-right: 2px solid rgba(51, 195, 240, 0.3);
    }

    .method-badge {
      position: absolute;
      top: -1px;
      left: 50%;
      transform: translateX(-50%);
      background: linear-gradient(135deg, #0ea5e9, #33C3F0);
      color: white;
      padding: 4px 14px;
      border-radius: 0 0 var(--radius-md) var(--radius-md);
      font-size: 0.7rem;
      font-weight: 700;
      white-space: nowrap;
      letter-spacing: 0.5px;
      text-transform: uppercase;
    }

    .method-icon {
      font-size: 1.8rem;
      margin-top: 8px;
    }

    .table-row {
      display: grid;
      grid-template-columns: 1.5fr 1fr 1fr 1fr;
      border-bottom: 1px solid var(--neutral-100);
      transition: background 0.2s ease;
      animation: row-appear 0.5s ease both;
    }

    .table-row:last-child {
      border-bottom: none;
    }

    .table-row:hover {
      background: var(--neutral-50);
    }

    .table-row .feature-col {
      padding: 18px 28px;
      font-weight: 600;
      color: var(--neutral-700);
      display: flex;
      align-items: center;
      gap: 10px;
      font-size: 0.9rem;
    }

    .feature-icon {
      font-size: 1.1rem;
    }

    .table-row .method-col {
      padding: 18px 16px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .table-row .highlight-col {
      background: rgba(51, 195, 240, 0.04);
      border-left: 2px solid rgba(51, 195, 240, 0.1);
      border-right: 2px solid rgba(51, 195, 240, 0.1);
    }

    .value-badge {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 6px 14px;
      border-radius: var(--radius-full);
      font-size: 0.82rem;
      font-weight: 600;
      white-space: nowrap;
    }

    .value-badge.check {
      background: rgba(16, 185, 129, 0.1);
      color: #059669;
    }

    .value-badge.neutral {
      background: var(--neutral-100);
      color: var(--neutral-600);
    }

    .value-badge.warning {
      background: rgba(245, 158, 11, 0.1);
      color: #d97706;
    }

    .value-badge.cross {
      background: rgba(239, 68, 68, 0.1);
      color: #dc2626;
    }

    .check-icon {
      font-weight: 800;
    }

    .cross-icon {
      font-weight: 800;
    }

    @keyframes row-appear {
      from { opacity: 0; transform: translateY(10px); }
      to { opacity: 1; transform: translateY(0); }
    }

    /* CTA */
    .comparison-cta {
      text-align: center;
    }

    .comparison-cta p {
      color: var(--neutral-500);
      margin-bottom: 20px;
      font-size: 1rem;
    }

    .cta-btn {
      display: inline-block;
      padding: 14px 36px;
      background: linear-gradient(135deg, #0ea5e9, #33C3F0);
      color: white;
      border-radius: var(--radius-full);
      text-decoration: none;
      font-weight: 700;
      font-size: 1rem;
      transition: all 0.3s ease;
      box-shadow: 0 4px 15px rgba(51, 195, 240, 0.3);
    }

    .cta-btn:hover {
      transform: translateY(-3px);
      box-shadow: 0 8px 25px rgba(51, 195, 240, 0.4);
    }

    @media (max-width: 768px) {
      .section-header h2 { font-size: 1.8rem; }
      .table-header .method-col span { font-size: 0.8rem; }
      .table-row .feature-col { font-size: 0.82rem; padding: 14px 16px; }
      .value-badge { font-size: 0.75rem; padding: 4px 10px; }
    }

    /* Dark Mode */
    :host-context(html.dark) .comparison { background: transparent; }
    :host-context(html.dark) .section-header h2 { color: #f1f5f9; }
    :host-context(html.dark) .section-header p { color: #94a3b8; }
    :host-context(html.dark) .section-badge { background: rgba(51, 195, 240, 0.15); }
    :host-context(html.dark) .comparison-table { background: #1e293b; border-color: #334155; }
    :host-context(html.dark) .table-row { border-bottom-color: #334155; }
    :host-context(html.dark) .table-row:hover { background: rgba(51, 195, 240, 0.05); }
    :host-context(html.dark) .table-row .feature-col { color: #e2e8f0; }
    :host-context(html.dark) .table-row .highlight-col { background: rgba(51, 195, 240, 0.06); }
    :host-context(html.dark) .value-badge.neutral { background: #334155; color: #94a3b8; }
    :host-context(html.dark) .comparison-cta p { color: #94a3b8; }
  `]
})
export class ComparisonComponent {
  constructor(public i18n: I18nService) { }
  comparisonData = [
    {
      icon: '⚡', feature: 'Velocidad de resultado',
      herpesDetect: { value: '< 2 minutos', type: 'check' },
      visitaMedica: { value: '3-7 días', type: 'warning' },
      testFarmacia: { value: '30-60 min', type: 'neutral' }
    },
    {
      icon: '💰', feature: 'Costo',
      herpesDetect: { value: 'Gratis', type: 'check' },
      visitaMedica: { value: '$500-2000+', type: 'cross' },
      testFarmacia: { value: '$300-800', type: 'warning' }
    },
    {
      icon: '🎯', feature: 'Precisión del análisis',
      herpesDetect: { value: '98.5%', type: 'check' },
      visitaMedica: { value: '95%+', type: 'check' },
      testFarmacia: { value: '70-85%', type: 'warning' }
    },
    {
      icon: '🔒', feature: 'Privacidad total',
      herpesDetect: { value: 'Anónimo', type: 'check' },
      visitaMedica: { value: 'Expediente', type: 'warning' },
      testFarmacia: { value: 'Parcial', type: 'neutral' }
    },
    {
      icon: '🏠', feature: 'Desde casa',
      herpesDetect: { value: 'Sí', type: 'check' },
      visitaMedica: { value: 'No', type: 'cross' },
      testFarmacia: { value: 'Sí', type: 'check' }
    },
    {
      icon: '🤖', feature: 'Análisis por IA',
      herpesDetect: { value: 'Avanzada', type: 'check' },
      visitaMedica: { value: 'No', type: 'cross' },
      testFarmacia: { value: 'No', type: 'cross' }
    },
    {
      icon: '📊', feature: 'Seguimiento continuo',
      herpesDetect: { value: 'Incluido', type: 'check' },
      visitaMedica: { value: 'Extra', type: 'warning' },
      testFarmacia: { value: 'No', type: 'cross' }
    },
    {
      icon: '👨‍⚕️', feature: 'Consulta médica',
      herpesDetect: { value: 'Integrada', type: 'check' },
      visitaMedica: { value: 'Presencial', type: 'neutral' },
      testFarmacia: { value: 'No', type: 'cross' }
    }
  ];
}
