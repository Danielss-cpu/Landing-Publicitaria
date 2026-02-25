import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScrollRevealDirective } from '../../directives/scroll-reveal.directive';
import { I18nService } from '../../services/i18n.service';

@Component({
  selector: 'app-interactive-demo',
  standalone: true,
  imports: [CommonModule, ScrollRevealDirective],
  template: `
    <section class="demo section" id="demo">
      <div class="container">
        <div class="section-header" appScrollReveal>
          <span class="section-badge">{{ i18n.t('demo.badge') }}</span>
          <h2>{{ i18n.t('demo.title') }} <span class="text-gradient">{{ i18n.t('demo.titleHighlight') }}</span> {{ i18n.t('demo.titleEnd') }}</h2>
          <p>{{ i18n.t('demo.subtitle') }}</p>
        </div>

        <div class="demo-layout" appScrollReveal revealDirection="up">
          <!-- Screen Selector -->
          <div class="screen-nav">
            <button *ngFor="let screen of i18n.ta('demo.screens'); let i = index"
                    class="nav-item"
                    [class.active]="activeScreen === i"
                    (click)="setScreen(i)">
              <span class="nav-icon">{{ screen.icon }}</span>
              <span class="nav-label">{{ screen.label }}</span>
            </button>
          </div>

          <!-- Phone Frame -->
          <div class="phone-container">
            <div class="phone-frame">
              <div class="phone-notch"></div>
              <div class="phone-screen">
                <!-- Screen 1: Home -->
                <div class="app-screen" *ngIf="activeScreen === 0">
                  <div class="app-header-bar">
                    <span class="app-greeting">Hola, Usuario 👋</span>
                    <span class="app-status online">● En línea</span>
                  </div>
                  <div class="app-card main-card">
                    <div class="card-icon-big">🔬</div>
                    <h4>Nuevo Análisis</h4>
                    <p>Toma una foto para analizar</p>
                    <button class="app-btn-primary" (click)="setScreen(1)">Iniciar →</button>
                  </div>
                  <div class="app-stats-row">
                    <div class="mini-stat">
                      <span class="stat-num">3</span>
                      <span class="stat-lbl">Análisis</span>
                    </div>
                    <div class="mini-stat">
                      <span class="stat-num">98%</span>
                      <span class="stat-lbl">Precisión</span>
                    </div>
                    <div class="mini-stat">
                      <span class="stat-num">A+</span>
                      <span class="stat-lbl">Salud</span>
                    </div>
                  </div>
                  <div class="app-quick-actions">
                    <div class="quick-action">📊 Historial</div>
                    <div class="quick-action">👨‍⚕️ Consulta</div>
                    <div class="quick-action">📖 Guías</div>
                  </div>
                </div>

                <!-- Screen 2: Scanning -->
                <div class="app-screen" *ngIf="activeScreen === 1">
                  <div class="app-header-bar">
                    <span class="app-back" (click)="setScreen(0)">← Atrás</span>
                    <span class="app-title">Análisis</span>
                  </div>
                  <div class="scan-area">
                    <div class="scan-frame">
                      <div class="scan-corner tl"></div>
                      <div class="scan-corner tr"></div>
                      <div class="scan-corner bl"></div>
                      <div class="scan-corner br"></div>
                      <div class="scan-line-anim"></div>
                      <div class="scan-center-icon">📸</div>
                    </div>
                    <p class="scan-instruction">Coloca la zona a analizar dentro del marco</p>
                  </div>
                  <button class="app-btn-primary capture-btn" (click)="setScreen(2)">Capturar Imagen</button>
                  <div class="scan-tips">
                    <span>💡 Usa buena iluminación</span>
                    <span>📏 Mantén 15cm de distancia</span>
                  </div>
                </div>

                <!-- Screen 3: Results -->
                <div class="app-screen" *ngIf="activeScreen === 2">
                  <div class="app-header-bar">
                    <span class="app-back" (click)="setScreen(1)">← Atrás</span>
                    <span class="app-title">Resultados</span>
                  </div>
                  <div class="result-card safe">
                    <div class="result-icon">✅</div>
                    <h4>Sin riesgo detectado</h4>
                    <p>El análisis no detectó indicadores de riesgo.</p>
                    <div class="confidence-bar">
                      <div class="confidence-fill" style="width: 98%"></div>
                    </div>
                    <span class="confidence-label">98.5% de confianza</span>
                  </div>
                  <div class="result-recommendations">
                    <h5>Recomendaciones</h5>
                    <div class="rec-item">✓ Continúa con chequeos periódicos</div>
                    <div class="rec-item">✓ Mantén hábitos saludables</div>
                    <div class="rec-item">✓ Consulta si notas cambios</div>
                  </div>
                  <button class="app-btn-secondary" (click)="setScreen(3)">Ver historial</button>
                </div>

                <!-- Screen 4: Profile -->
                <div class="app-screen" *ngIf="activeScreen === 3">
                  <div class="app-header-bar">
                    <span class="app-back" (click)="setScreen(0)">← Inicio</span>
                    <span class="app-title">Mi Perfil</span>
                  </div>
                  <div class="profile-header">
                    <div class="profile-avatar">👤</div>
                    <h4>Usuario Premium</h4>
                    <span class="profile-plan">Plan Profesional</span>
                  </div>
                  <div class="profile-stats">
                    <div class="p-stat"><strong>12</strong><span>Análisis</span></div>
                    <div class="p-stat"><strong>3</strong><span>Meses</span></div>
                    <div class="p-stat"><strong>100%</strong><span>Salud</span></div>
                  </div>
                  <div class="profile-menu">
                    <div class="menu-item">🔔 Notificaciones</div>
                    <div class="menu-item">🔒 Privacidad</div>
                    <div class="menu-item">⚙️ Configuración</div>
                    <div class="menu-item">❓ Ayuda</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Feature Description -->
          <div class="demo-info">
            <div class="info-card active-info">
              <span class="info-icon">{{ currentScreen.icon }}</span>
              <h3>{{ currentScreen.label }}</h3>
              <p>{{ currentScreen.description }}</p>
              <div class="info-features">
                <div class="info-feature" *ngFor="let feat of currentScreen.features">
                  <span class="feat-check">✓</span> {{ feat }}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .demo {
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

    /* Layout */
    .demo-layout {
      display: grid;
      grid-template-columns: 180px 320px 1fr;
      gap: 40px;
      align-items: center;
      justify-items: center;
    }

    /* Screen Nav */
    .screen-nav {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .nav-item {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 14px 18px;
      background: white;
      border: 2px solid var(--neutral-200);
      border-radius: var(--radius-lg);
      cursor: pointer;
      transition: all 0.3s ease;
      font-size: 0.85rem;
      font-weight: 600;
      color: var(--neutral-600);
      text-align: left;
    }

    .nav-item:hover {
      border-color: rgba(51, 195, 240, 0.3);
      transform: translateX(4px);
    }

    .nav-item.active {
      background: linear-gradient(135deg, #0ea5e9, #33C3F0);
      color: white;
      border-color: transparent;
      box-shadow: 0 4px 15px rgba(51, 195, 240, 0.3);
    }

    .nav-icon {
      font-size: 1.2rem;
    }

    /* Phone Frame */
    .phone-container {
      perspective: 1000px;
    }

    .phone-frame {
      width: 280px;
      height: 560px;
      background: linear-gradient(145deg, #0c4a6e, #0369a1);
      border-radius: 40px;
      padding: 12px;
      box-shadow:
        0 25px 50px rgba(0, 0, 0, 0.25),
        inset 0 0 0 2px rgba(255, 255, 255, 0.1);
      position: relative;
      transition: transform 0.5s ease;
    }

    .phone-frame:hover {
      transform: rotateY(-3deg) rotateX(2deg);
    }

    .phone-notch {
      position: absolute;
      top: 12px;
      left: 50%;
      transform: translateX(-50%);
      width: 120px;
      height: 28px;
      background: #0c4a6e;
      border-radius: 0 0 16px 16px;
      z-index: 10;
    }

    .phone-screen {
      width: 100%;
      height: 100%;
      background: #f8fafc;
      border-radius: 30px;
      overflow: hidden;
      position: relative;
    }

    /* App Screens Common */
    .app-screen {
      position: absolute;
      inset: 0;
      padding: 50px 18px 18px;
      display: flex;
      flex-direction: column;
      gap: 14px;
      animation: screen-enter 0.4s ease;
      overflow-y: auto;
    }

    @keyframes screen-enter {
      from { opacity: 0; transform: translateX(20px); }
      to { opacity: 1; transform: translateX(0); }
    }

    .app-header-bar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 4px;
    }

    .app-greeting {
      font-weight: 700;
      font-size: 0.95rem;
      color: var(--neutral-800);
    }

    .app-status {
      font-size: 0.7rem;
      font-weight: 600;
    }

    .app-status.online {
      color: #10b981;
    }

    .app-back {
      font-size: 0.8rem;
      color: #33C3F0;
      font-weight: 600;
      cursor: pointer;
    }

    .app-title {
      font-weight: 700;
      font-size: 0.9rem;
      color: var(--neutral-800);
    }

    /* Home Screen */
    .app-card {
      background: white;
      border-radius: 16px;
      padding: 20px;
      text-align: center;
      box-shadow: 0 2px 8px rgba(0,0,0,0.06);
    }

    .main-card {
      background: linear-gradient(135deg, #f0f9ff, #e0f2fe);
      border: 1px solid #bae6fd;
    }

    .card-icon-big {
      font-size: 2.5rem;
      margin-bottom: 8px;
    }

    .app-card h4 {
      font-size: 1rem;
      font-weight: 700;
      color: var(--neutral-800);
      margin-bottom: 4px;
    }

    .app-card p {
      font-size: 0.75rem;
      color: var(--neutral-500);
      margin-bottom: 12px;
    }

    .app-btn-primary {
      background: linear-gradient(135deg, #0ea5e9, #33C3F0);
      color: white;
      border: none;
      padding: 10px 24px;
      border-radius: 12px;
      font-weight: 700;
      font-size: 0.82rem;
      cursor: pointer;
      transition: all 0.3s ease;
      width: 100%;
    }

    .app-btn-primary:hover {
      transform: scale(1.02);
      box-shadow: 0 4px 12px rgba(51, 195, 240, 0.3);
    }

    .app-btn-secondary {
      background: white;
      color: #33C3F0;
      border: 2px solid #33C3F0;
      padding: 10px 24px;
      border-radius: 12px;
      font-weight: 700;
      font-size: 0.82rem;
      cursor: pointer;
      width: 100%;
      transition: all 0.3s ease;
    }

    .app-stats-row {
      display: flex;
      gap: 8px;
    }

    .mini-stat {
      flex: 1;
      background: white;
      border-radius: 12px;
      padding: 12px 8px;
      text-align: center;
      box-shadow: 0 1px 4px rgba(0,0,0,0.05);
    }

    .stat-num {
      display: block;
      font-weight: 800;
      font-size: 1.1rem;
      color: #0ea5e9;
    }

    .stat-lbl {
      font-size: 0.65rem;
      color: var(--neutral-400);
      font-weight: 600;
    }

    .app-quick-actions {
      display: flex;
      gap: 8px;
    }

    .quick-action {
      flex: 1;
      background: white;
      border-radius: 10px;
      padding: 10px 6px;
      font-size: 0.68rem;
      font-weight: 600;
      color: var(--neutral-600);
      text-align: center;
      box-shadow: 0 1px 4px rgba(0,0,0,0.05);
      cursor: pointer;
      transition: background 0.2s;
    }

    .quick-action:hover {
      background: #f0f9ff;
    }

    /* Scan Screen */
    .scan-area {
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
    }

    .scan-frame {
      width: 180px;
      height: 180px;
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .scan-corner {
      position: absolute;
      width: 30px;
      height: 30px;
      border-color: #33C3F0;
      border-style: solid;
      border-width: 0;
    }

    .scan-corner.tl { top: 0; left: 0; border-top-width: 3px; border-left-width: 3px; border-radius: 6px 0 0 0; }
    .scan-corner.tr { top: 0; right: 0; border-top-width: 3px; border-right-width: 3px; border-radius: 0 6px 0 0; }
    .scan-corner.bl { bottom: 0; left: 0; border-bottom-width: 3px; border-left-width: 3px; border-radius: 0 0 0 6px; }
    .scan-corner.br { bottom: 0; right: 0; border-bottom-width: 3px; border-right-width: 3px; border-radius: 0 0 6px 0; }

    .scan-line-anim {
      position: absolute;
      top: 0;
      left: 10%;
      right: 10%;
      height: 2px;
      background: linear-gradient(90deg, transparent, #33C3F0, transparent);
      animation: scan-move 2s ease-in-out infinite;
    }

    @keyframes scan-move {
      0%, 100% { top: 10%; }
      50% { top: 85%; }
    }

    .scan-center-icon {
      font-size: 2.5rem;
      opacity: 0.6;
    }

    .scan-instruction {
      font-size: 0.75rem;
      color: var(--neutral-500);
      text-align: center;
      margin-top: 12px;
    }

    .capture-btn {
      flex-shrink: 0;
    }

    .scan-tips {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .scan-tips span {
      font-size: 0.68rem;
      color: var(--neutral-400);
    }

    /* Results Screen */
    .result-card {
      text-align: center;
      padding: 20px;
      border-radius: 16px;
    }

    .result-card.safe {
      background: linear-gradient(135deg, #ecfdf5, #d1fae5);
      border: 1px solid #a7f3d0;
    }

    .result-icon {
      font-size: 2.5rem;
      margin-bottom: 8px;
    }

    .result-card h4 {
      font-size: 1rem;
      font-weight: 700;
      color: #065f46;
      margin-bottom: 4px;
    }

    .result-card p {
      font-size: 0.78rem;
      color: #047857;
      margin-bottom: 12px;
    }

    .confidence-bar {
      width: 100%;
      height: 6px;
      background: rgba(16, 185, 129, 0.2);
      border-radius: 4px;
      overflow: hidden;
      margin-bottom: 6px;
    }

    .confidence-fill {
      height: 100%;
      background: linear-gradient(90deg, #10b981, #34d399);
      border-radius: 4px;
      transition: width 1s ease;
    }

    .confidence-label {
      font-size: 0.72rem;
      font-weight: 700;
      color: #059669;
    }

    .result-recommendations {
      background: white;
      border-radius: 12px;
      padding: 16px;
      box-shadow: 0 1px 4px rgba(0,0,0,0.05);
    }

    .result-recommendations h5 {
      font-size: 0.82rem;
      font-weight: 700;
      color: var(--neutral-700);
      margin-bottom: 10px;
    }

    .rec-item {
      font-size: 0.72rem;
      color: var(--neutral-600);
      padding: 4px 0;
    }

    /* Profile Screen */
    .profile-header {
      text-align: center;
      padding: 16px 0;
    }

    .profile-avatar {
      width: 60px;
      height: 60px;
      background: linear-gradient(135deg, #0ea5e9, #33C3F0);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.8rem;
      margin: 0 auto 10px;
    }

    .profile-header h4 {
      font-weight: 700;
      color: var(--neutral-800);
      font-size: 1rem;
    }

    .profile-plan {
      font-size: 0.72rem;
      color: #33C3F0;
      font-weight: 600;
    }

    .profile-stats {
      display: flex;
      gap: 8px;
    }

    .p-stat {
      flex: 1;
      text-align: center;
      background: white;
      padding: 12px;
      border-radius: 12px;
      box-shadow: 0 1px 4px rgba(0,0,0,0.05);
    }

    .p-stat strong {
      display: block;
      font-size: 1.1rem;
      color: #0ea5e9;
    }

    .p-stat span {
      font-size: 0.65rem;
      color: var(--neutral-400);
    }

    .profile-menu {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .menu-item {
      padding: 12px 16px;
      background: white;
      border-radius: 10px;
      font-size: 0.8rem;
      font-weight: 600;
      color: var(--neutral-700);
      box-shadow: 0 1px 3px rgba(0,0,0,0.04);
      cursor: pointer;
      transition: background 0.2s;
    }

    .menu-item:hover {
      background: #f0f9ff;
    }

    /* Info Panel */
    .demo-info {
      align-self: start;
      padding-top: 20px;
    }

    .info-card {
      background: white;
      border-radius: var(--radius-xl);
      padding: 30px;
      border: 1px solid var(--neutral-200);
      box-shadow: var(--shadow-md);
    }

    .info-icon {
      font-size: 2rem;
      display: block;
      margin-bottom: 12px;
    }

    .info-card h3 {
      font-size: 1.3rem;
      font-weight: 700;
      color: var(--neutral-800);
      margin-bottom: 10px;
    }

    .info-card p {
      font-size: 0.9rem;
      color: var(--neutral-500);
      line-height: 1.6;
      margin-bottom: 20px;
    }

    .info-features {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .info-feature {
      font-size: 0.85rem;
      color: var(--neutral-600);
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .feat-check {
      color: #10b981;
      font-weight: 800;
    }

    @media (max-width: 1024px) {
      .demo-layout {
        grid-template-columns: 1fr;
        gap: 30px;
      }

      .screen-nav {
        flex-direction: row;
        overflow-x: auto;
        -webkit-overflow-scrolling: touch;
      }

      .nav-item {
        white-space: nowrap;
        flex-shrink: 0;
      }

      .phone-container {
        justify-self: center;
      }
    }

    @media (max-width: 768px) {
      .section-header h2 { font-size: 1.8rem; }
    }

    /* Dark Mode */
    :host-context(html.dark) .demo { background: transparent; }
    :host-context(html.dark) .section-header h2 { color: #f1f5f9; }
    :host-context(html.dark) .section-header p { color: #94a3b8; }
    :host-context(html.dark) .section-badge { background: rgba(51, 195, 240, 0.15); }
    :host-context(html.dark) .nav-item { background: #1e293b; border-color: #334155; color: #cbd5e1; }
    :host-context(html.dark) .nav-item:hover { border-color: rgba(51, 195, 240, 0.3); }
    :host-context(html.dark) .phone-screen { background: #1e293b; }
    :host-context(html.dark) .app-greeting,
    :host-context(html.dark) .app-title { color: #f1f5f9; }
    :host-context(html.dark) .app-card { background: #334155; box-shadow: none; }
    :host-context(html.dark) .main-card { background: linear-gradient(135deg, rgba(14,165,233,0.15), rgba(51,195,240,0.1)); border-color: rgba(51,195,240,0.2); }
    :host-context(html.dark) .app-card h4 { color: #f1f5f9; }
    :host-context(html.dark) .app-card p { color: #94a3b8; }
    :host-context(html.dark) .mini-stat { background: #334155; box-shadow: none; }
    :host-context(html.dark) .quick-action { background: #334155; color: #cbd5e1; box-shadow: none; }
    :host-context(html.dark) .quick-action:hover { background: rgba(51,195,240,0.1); }
    :host-context(html.dark) .info-card { background: #1e293b; border-color: #334155; }
    :host-context(html.dark) .info-card h3 { color: #f1f5f9; }
    :host-context(html.dark) .info-card p { color: #94a3b8; }
    :host-context(html.dark) .info-feature { color: #cbd5e1; }
    :host-context(html.dark) .result-recommendations { background: #334155; box-shadow: none; }
    :host-context(html.dark) .result-recommendations h5 { color: #f1f5f9; }
    :host-context(html.dark) .rec-item { color: #cbd5e1; }
    :host-context(html.dark) .menu-item { background: #334155; color: #cbd5e1; box-shadow: none; }
    :host-context(html.dark) .menu-item:hover { background: rgba(51,195,240,0.1); }
    :host-context(html.dark) .p-stat { background: #334155; box-shadow: none; }
    :host-context(html.dark) .profile-header h4 { color: #f1f5f9; }
    :host-context(html.dark) .scan-instruction { color: #94a3b8; }
  `]
})
export class InteractiveDemoComponent implements OnInit {
  constructor(public i18n: I18nService) { }
  activeScreen = 0;

  // Initialize with default or empty
  currentScreen: any = { icon: '', label: '', description: '', features: [] };

  screens: any[] = [];

  ngOnInit() {
    this.updateScreens();
    // Subscribe to language changes to update localized content
    this.i18n.lang$.subscribe(() => {
      this.updateScreens();
      this.currentScreen = this.screens[this.activeScreen];
    });
  }

  updateScreens() {
    this.screens = this.i18n.ta('demo.screens') || [];
    if (this.screens.length > 0 && !this.currentScreen.label) {
      this.currentScreen = this.screens[this.activeScreen];
    }
  }

  setScreen(index: number) {
    this.activeScreen = index;
    if (this.screens[index]) {
      this.currentScreen = this.screens[index];
    }
  }
}
