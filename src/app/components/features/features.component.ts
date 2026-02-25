import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScrollRevealDirective } from '../../directives/scroll-reveal.directive';
import { TiltEffectDirective } from '../../directives/tilt-effect.directive';
import { I18nService } from '../../services/i18n.service';

@Component({
  selector: 'app-features',
  standalone: true,
  imports: [CommonModule, ScrollRevealDirective, TiltEffectDirective],
  template: `
    <section class="features section" id="features">
      <div class="container">
        <div class="section-header" appScrollReveal revealDirection="blur">
          <span class="section-badge">{{ i18n.t('features.badge') }}</span>
          <h2>{{ i18n.t('features.title') }} <span class="text-gradient">{{ i18n.t('features.titleHighlight') }}</span></h2>
          <p>{{ i18n.t('features.subtitle') }}</p>
        </div>

        <div class="features-grid">
          <div class="feature-card"
               *ngFor="let feature of i18n.ta('features.items'); let i = index"
               [class.flipped]="flippedIndex === i"
               appScrollReveal [revealDelay]="i * 100" revealDirection="blur"
               appTiltEffect [tiltMaxAngle]="8" [tiltScale]="1.01">
            <div class="card-inner">
              <!-- Front of Card -->
              <div class="card-front">
                <div class="feature-icon" [style.background]="feature.gradient">
                  <span [innerHTML]="feature.icon"></span>
                </div>
                <h3>{{ feature.title }}</h3>
                <p>{{ feature.description }}</p>

                <div class="feature-link" (click)="toggleFlip(i); $event.stopPropagation()">
                  <span>{{ i18n.t('features.viewMore') }}</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M6 9l6 6 6-6"/>
                  </svg>
                </div>
                
                <!-- Animated gradient border on hover -->
                <div class="card-gradient-border"></div>
              </div>

              <!-- Back of Card -->
              <div class="card-back">
                <div class="card-back-header">
                  <div class="feature-icon small" [style.background]="feature.gradient">
                    <span [innerHTML]="feature.icon"></span>
                  </div>
                  <h4>{{ feature.title }}</h4>
                </div>
                
                <p class="card-back-details">{{ feature.details }}</p>

                <ul class="benefits-list compact">
                  <li *ngFor="let benefit of feature.benefits">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M20 6L9 17l-5-5"/>
                    </svg>
                    <span>{{ benefit }}</span>
                  </li>
                </ul>

                <button class="flip-back-btn" (click)="toggleFlip(i); $event.stopPropagation()">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M19 12H5M12 19l-7-7 7-7"/>
                  </svg>
                  {{ i18n.lang === 'es' ? 'Volver' : 'Back' }}
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Feature Highlight -->
        <div class="feature-highlight glass-card" appScrollReveal revealDirection="scale" 
             appTiltEffect [tiltMaxAngle]="4" [tiltScale]="1.02">
          <div class="highlight-content" style="transform: translateZ(30px);">
            <span class="highlight-badge">{{ i18n.t('features.highlightBadge') }}</span>
            <h3>{{ i18n.t('features.highlightTitle') }} <span class="text-gradient">{{ i18n.t('features.highlightTitleGradient') }}</span></h3>
            <p>
              {{ i18n.t('features.highlightDesc') }}
            </p>
            <ul class="highlight-list">
              <li *ngFor="let item of i18n.ta('features.highlightList')">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M20 6L9 17l-5-5"/>
                </svg>
                <span>{{ item }}</span>
              </li>
            </ul>
          </div>
          <div class="highlight-visual" style="transform: translateZ(50px);">
            <div class="ai-visualization">
              <div class="ai-core">
                <div class="ai-ring"></div>
                <div class="ai-ring ring-2"></div>
                <div class="ai-ring ring-3"></div>
                <div class="ai-center">AI</div>
              </div>
              <div class="ai-node node-1"></div>
              <div class="ai-node node-2"></div>
              <div class="ai-node node-3"></div>
              <div class="ai-node node-4"></div>
              <!-- Connection lines -->
              <div class="ai-connection conn-1"></div>
              <div class="ai-connection conn-2"></div>
              <div class="ai-connection conn-3"></div>
              <div class="ai-connection conn-4"></div>
            </div>
          </div>
        </div>



      </div>
    </section>
  `,
  styles: [`
    .features {
      background: white;
      position: relative;
    }

    .section-header {
      text-align: center;
      max-width: 700px;
      margin: 0 auto 60px;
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

    .features-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 30px;
      margin-bottom: 80px;
    }

    .feature-card {
      background: transparent;
      padding: 0;
      perspective: 1000px;
      margin-bottom: 20px;
      position: relative;
      min-height: 380px; /* Minimum height for consistency */
      height: auto; /* Allow growth */
    }

    .card-inner {
      position: relative;
      width: 100%;
      height: 100%;
      text-align: left;
      transition: transform 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275);
      transform-style: preserve-3d;
      border-radius: var(--radius-xl);
      box-shadow: var(--shadow-md);
      display: flex; /* Ensure inner takes height of children */
      flex-direction: column;
    }

    .feature-card.flipped .card-inner {
      transform: rotateY(180deg);
    }

    .card-front, .card-back {
      width: 100%;
      -webkit-backface-visibility: hidden;
      backface-visibility: hidden;
      border-radius: var(--radius-xl);
      overflow: hidden;
      padding: 32px;
      display: flex;
      flex-direction: column;
    }

    .card-front {
      background: white;
      z-index: 2;
      transform: rotateY(0deg);
      position: relative; /* Relative creates the height */
      height: 100%; /* Fill min-height if content is short */
      flex: 1;
    }

    .card-back {
      background: linear-gradient(135deg, white 0%, #f8fafc 100%);
      transform: rotateY(180deg);
      z-index: 1;
      border: 1px solid rgba(0,0,0,0.03);
      position: absolute; /* Absolute overlay */
      top: 0;
      left: 0;
      height: 100%; /* Match front height */
      overflow-y: auto; /* Scroll if content exceeds front height */
      /* Custom scrollbar */
      scrollbar-width: thin;
      scrollbar-color: var(--neutral-300) transparent;
    }
      /* Custom scrollbar */
      scrollbar-width: thin;
      scrollbar-color: var(--neutral-300) transparent;
    }
    
    .card-back::-webkit-scrollbar {
      width: 4px;
    }
    
    .card-back::-webkit-scrollbar-track {
      background: transparent;
    }
    
    .card-back::-webkit-scrollbar-thumb {
      background-color: var(--neutral-300);
      border-radius: 4px;
    }

    /* Reuse existing card styles for front */
    .feature-card:hover .card-inner {
      box-shadow: var(--shadow-xl);
      transform: translateY(-5px);
    }
    
    .feature-card.flipped:hover .card-inner {
      transform: rotateY(180deg) translateY(-5px);
    }

    .feature-icon {
      width: 60px;
      height: 60px;
      border-radius: var(--radius-lg);
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 20px;
      font-size: 1.5rem;
      transition: transform 0.3s ease;
      color: white;
      flex-shrink: 0;
    }

    .feature-card:hover .feature-icon {
      transform: scale(1.1) rotate(-5deg);
    }

    .feature-card h3 {
      font-size: 1.25rem;
      margin-bottom: 12px;
      color: var(--neutral-800);
    }

    .feature-card p {
      font-size: 0.95rem;
      color: var(--neutral-500);
      margin-bottom: 20px;
      line-height: 1.6;
    }

    .card-back-header {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 16px;
      flex-shrink: 0;
    }

    .feature-icon.small {
      width: 32px;
      height: 32px;
      font-size: 1rem;
      margin-bottom: 0;
    }
    
    .feature-icon.small svg {
      width: 16px;
      height: 16px;
    }

    .card-back h4 {
      font-size: 1.1rem;
      margin: 0;
      color: var(--neutral-800);
      font-weight: 700;
    }

    .card-back-details {
      font-size: 0.9rem;
      color: var(--neutral-600);
      line-height: 1.5;
      margin-bottom: 16px;
    }

    .benefits-list.compact {
      list-style: none;
      padding: 0;
      margin: 0 0 20px 0;
    }

    .benefits-list.compact li {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 6px 0;
      font-size: 0.85rem;
      color: var(--neutral-700);
    }
    
    .benefits-list.compact li svg {
      color: var(--primary-500);
      flex-shrink: 0;
    }

    .flip-back-btn {
      margin-top: auto; /* Push to bottom */
      align-self: flex-start;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 8px 16px;
      border-radius: var(--radius-full);
      background: var(--neutral-100);
      color: var(--neutral-600);
      font-size: 0.85rem;
      font-weight: 600;
      border: none;
      cursor: pointer;
      transition: all 0.2s ease;
      flex-shrink: 0;
    }

    .flip-back-btn:hover {
      background: var(--neutral-200);
      color: var(--primary-600);
    }

    .feature-link {
      margin-top: auto;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      color: var(--primary-600);
      font-weight: 600;
      font-size: 0.9rem;
      cursor: pointer;
      transition: gap 0.3s ease, color 0.3s ease;
    }

    .feature-link:hover {
      gap: 12px;
      color: var(--primary-700);
    }

    .feature-link svg {
      transition: transform var(--transition-normal);
    }

    /* Remove expansion styles */

    .expanded-details h4,
    .expanded-benefits h4 {
      font-size: 1rem;
      color: var(--neutral-800);
      margin-bottom: 10px;
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .expanded-details h4::before,
    .expanded-benefits h4::before {
      content: '';
      width: 3px;
      height: 16px;
      background: var(--gradient-primary);
      border-radius: 2px;
    }

    .expanded-details > p {
      color: var(--neutral-600);
      line-height: 1.7;
      margin-bottom: 20px;
      font-size: 0.9rem;
    }

    .benefits-list {
      display: grid;
      gap: 8px;
      margin-bottom: 20px;
    }

    .benefits-list li {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 10px 12px;
      background: var(--neutral-50);
      border-radius: var(--radius-md);
      color: var(--neutral-700);
      font-weight: 500;
      font-size: 0.85rem;
      transition: transform 0.2s ease, background 0.2s ease;
    }

    .benefits-list li:hover {
      background: var(--primary-50);
      transform: translateX(4px);
    }

    .benefits-list svg {
      color: var(--success);
      flex-shrink: 0;
    }

    .expanded-stats {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 12px;
      padding: 16px;
      background: linear-gradient(135deg, var(--primary-50) 0%, rgba(168, 85, 247, 0.05) 100%);
      border-radius: var(--radius-lg);
      margin-bottom: 16px;
    }

    .stat-item {
      text-align: center;
    }

    .stat-value {
      display: block;
      font-size: 1.25rem;
      font-weight: 800;
      background: var(--gradient-primary);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .stat-label {
      font-size: 0.7rem;
      color: var(--neutral-500);
      font-weight: 500;
    }

    @media (max-width: 640px) {
      .expanded-stats {
        grid-template-columns: 1fr;
      }
    }

    /* Feature Highlight */
    .feature-highlight {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 60px;
      padding: 60px;
      background: linear-gradient(135deg, #0c4a6e 0%, #0369a1 50%, #0c4a6e 100%);
      background-size: 200% 200%;
      animation: gradient-flow 8s ease infinite;
      transition: box-shadow 0.3s ease;
      transform-style: preserve-3d;
    }

    .feature-highlight:hover {
      box-shadow: 0 20px 40px -5px rgba(12, 74, 110, 0.4);
    }

    .highlight-content {
      color: white;
    }

    .highlight-badge {
      display: inline-block;
      padding: 8px 16px;
      background: rgba(255, 255, 255, 0.1);
      border-radius: var(--radius-full);
      font-size: 0.875rem;
      margin-bottom: 24px;
      backdrop-filter: blur(10px);
    }

    .highlight-content h3 {
      font-size: 2rem;
      color: white;
      margin-bottom: 20px;
      line-height: 1.3;
    }

    .highlight-content p {
      color: rgba(255, 255, 255, 0.7);
      font-size: 1rem;
      line-height: 1.7;
      margin-bottom: 24px;
    }

    .highlight-list {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .highlight-list li {
      display: flex;
      align-items: center;
      gap: 12px;
      color: rgba(255, 255, 255, 0.9);
      font-weight: 500;
      transition: transform 0.3s ease;
    }

    .highlight-list li:hover {
      transform: translateX(6px);
    }

    .highlight-list svg {
      color: var(--accent-400);
      flex-shrink: 0;
    }

    /* AI Visualization */
    .highlight-visual {
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .ai-visualization {
      position: relative;
      width: 280px;
      height: 280px;
      animation: float-visual 6s ease-in-out infinite;
    }

    @keyframes float-visual {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-20px); }
    }

    .ai-core {
      position: absolute;
      inset: 40px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .ai-ring {
      position: absolute;
      inset: 0;
      border: 2px solid rgba(99, 102, 241, 0.3);
      border-radius: 50%;
      animation: rotate 10s linear infinite;
      border-top-color: rgba(99, 102, 241, 0.8);
      box-shadow: 0 0 15px rgba(99, 102, 241, 0.2);
    }

    .ai-ring.ring-2 {
      inset: -20px;
      border-color: rgba(168, 85, 247, 0.2);
      border-right-color: rgba(168, 85, 247, 0.6);
      animation-duration: 15s;
      animation-direction: reverse;
      box-shadow: 0 0 15px rgba(168, 85, 247, 0.2);
    }

    .ai-ring.ring-3 {
      inset: -40px;
      border-color: rgba(51, 195, 240, 0.15);
      border-bottom-color: rgba(51, 195, 240, 0.5);
      animation-duration: 20s;
      box-shadow: 0 0 15px rgba(51, 195, 240, 0.2);
    }

    @keyframes rotate {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }

    .ai-center {
      width: 80px;
      height: 80px;
      background: var(--gradient-primary);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: var(--font-display);
      font-size: 1.5rem;
      font-weight: 800;
      color: white;
      box-shadow: 0 0 40px rgba(79, 70, 229, 0.6), 0 0 80px rgba(79, 70, 229, 0.3);
      animation: pulse-glow 2s ease-in-out infinite;
      z-index: 10;
    }

    @keyframes pulse-glow {
      0%, 100% { transform: scale(1); box-shadow: 0 0 40px rgba(79, 70, 229, 0.6), 0 0 80px rgba(79, 70, 229, 0.3); }
      50% { transform: scale(1.1); box-shadow: 0 0 60px rgba(79, 70, 229, 0.8), 0 0 100px rgba(79, 70, 229, 0.5); }
    }

    .ai-node {
      position: absolute;
      width: 16px;
      height: 16px;
      background: var(--gradient-accent);
      border-radius: 50%;
      box-shadow: 0 0 20px rgba(51, 195, 240, 0.5);
      animation: node-pulse 2s ease-in-out infinite;
    }

    @keyframes node-pulse {
      0%, 100% { transform: translateX(-50%) scale(1); box-shadow: 0 0 20px rgba(51, 195, 240, 0.5); }
      50% { transform: translateX(-50%) scale(1.3); box-shadow: 0 0 30px rgba(51, 195, 240, 0.8); }
    }

    .node-1 { top: 0; left: 50%; transform: translateX(-50%); animation-delay: 0s; }
    .node-2 { bottom: 0; left: 50%; transform: translateX(-50%); animation-delay: 0.5s; }
    .node-3 { left: 0; top: 50%; transform: translateY(-50%); animation-delay: 1s; }
    .node-4 { right: 0; top: 50%; transform: translateY(-50%); animation-delay: 1.5s; }

    /* Connection lines */
    .ai-connection {
      position: absolute;
      background: linear-gradient(90deg, transparent, rgba(51, 195, 240, 0.3), transparent);
      animation: connection-pulse 3s ease-in-out infinite;
    }

    @keyframes connection-pulse {
      0%, 100% { opacity: 0.3; }
      50% { opacity: 0.8; }
    }

    .conn-1 { top: 8px; left: 50%; width: 1px; height: 50%; transform: translateX(-50%); background: linear-gradient(180deg, rgba(51, 195, 240, 0.5), transparent); animation-delay: 0s; }
    .conn-2 { bottom: 8px; left: 50%; width: 1px; height: 50%; transform: translateX(-50%); background: linear-gradient(0deg, rgba(51, 195, 240, 0.5), transparent); animation-delay: 0.5s; }
    .conn-3 { left: 8px; top: 50%; width: 50%; height: 1px; transform: translateY(-50%); background: linear-gradient(90deg, rgba(51, 195, 240, 0.5), transparent); animation-delay: 1s; }
    .conn-4 { right: 8px; top: 50%; width: 50%; height: 1px; transform: translateY(-50%); background: linear-gradient(-90deg, rgba(51, 195, 240, 0.5), transparent); animation-delay: 1.5s; }

    @media (max-width: 1024px) {
      .features-grid {
        grid-template-columns: repeat(2, 1fr);
      }

      .feature-highlight {
        grid-template-columns: 1fr;
        padding: 40px;
      }

      .highlight-visual {
        order: -1;
      }

      .ai-visualization {
        width: 200px;
        height: 200px;
      }
    }

    @media (max-width: 768px) {
      .features-grid {
        grid-template-columns: 1fr;
      }

      .feature-highlight {
        padding: 30px;
      }

      .highlight-content h3 {
        font-size: 1.5rem;
      }
    }

    /* Dark Mode */
    :host-context(html.dark) .features { background: transparent; }
    :host-context(html.dark) .feature-card { background: #1e293b; border: 1px solid #334155; }
    :host-context(html.dark) .feature-card:hover { background: #1e293b; }
    :host-context(html.dark) .feature-card.expanded { background: #1e293b; }
    :host-context(html.dark) .feature-card h3 { color: #f1f5f9; }
    :host-context(html.dark) .feature-card p { color: #94a3b8; }
    :host-context(html.dark) .section-header h2 { color: #f1f5f9; }
    :host-context(html.dark) .section-header p { color: #94a3b8; }
    :host-context(html.dark) .section-badge { background: rgba(51, 195, 240, 0.15); }
    :host-context(html.dark) .card-front, :host-context(html.dark) .card-back { background: #1e293b; border: 1px solid #334155; }
    :host-context(html.dark) .card-back { background: linear-gradient(135deg, #1e293b 0%, #2d3a4b 100%); }
    :host-context(html.dark) .card-back h4 { color: #f1f5f9; }
    :host-context(html.dark) .card-back-details { color: #94a3b8; }
    :host-context(html.dark) .flip-back-btn { background: #334155; color: #94a3b8; }
    :host-context(html.dark) .flip-back-btn:hover { background: #475569; color: var(--primary-400); }
  `]
})
export class FeaturesComponent {
  flippedIndex: number | null = null;

  constructor(public i18n: I18nService) { }

  toggleFlip(index: number) {
    this.flippedIndex = this.flippedIndex === index ? null : index;
  }
}
