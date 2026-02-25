import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { I18nService } from '../../services/i18n.service';

@Component({
  selector: 'app-promo-banner',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="promo-banner" *ngIf="!dismissed" [@bannerAnim]>
      <div class="promo-content">
        <span class="promo-sparkle">🎉</span>
        <span class="promo-text">
          <strong>{{ i18n.t('promo.text') }}</strong>
          {{ i18n.t('promo.subtext') }}
        </span>
        <a href="#download" class="promo-btn" (click)="scrollToDownload($event)">
          {{ i18n.t('promo.btn') }}
          <span class="btn-arrow">→</span>
        </a>
      </div>
      <button class="promo-close" (click)="dismiss()" aria-label="Cerrar banner">✕</button>
    </div>
  `,
  styles: [`
    .promo-banner {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      z-index: 10001;
      background: linear-gradient(135deg, #0c4a6e 0%, #0ea5e9 50%, #33C3F0 100%);
      background-size: 200% 200%;
      animation: gradient-shift 6s ease infinite;
      padding: 10px 20px;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.15);
    }

    @keyframes gradient-shift {
      0%, 100% { background-position: 0% 50%; }
      50% { background-position: 100% 50%; }
    }

    .promo-content {
      display: flex;
      align-items: center;
      gap: 12px;
      flex-wrap: wrap;
      justify-content: center;
    }

    .promo-sparkle {
      font-size: 1.1rem;
      animation: bounce 2s ease infinite;
    }

    @keyframes bounce {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-3px); }
    }

    .promo-text {
      color: white;
      font-size: 0.85rem;
      line-height: 1.4;
    }

    .promo-text strong {
      font-weight: 700;
      margin-right: 4px;
    }

    .promo-btn {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 6px 18px;
      background: white;
      color: #0ea5e9;
      border-radius: var(--radius-full);
      text-decoration: none;
      font-weight: 700;
      font-size: 0.8rem;
      transition: all 0.3s ease;
      white-space: nowrap;
    }

    .promo-btn:hover {
      transform: scale(1.05);
      box-shadow: 0 4px 15px rgba(255, 255, 255, 0.3);
    }

    .btn-arrow {
      transition: transform 0.3s ease;
    }

    .promo-btn:hover .btn-arrow {
      transform: translateX(3px);
    }

    .promo-close {
      position: absolute;
      right: 16px;
      top: 50%;
      transform: translateY(-50%);
      background: rgba(255, 255, 255, 0.15);
      border: none;
      color: white;
      width: 24px;
      height: 24px;
      border-radius: 50%;
      cursor: pointer;
      font-size: 0.7rem;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.3s ease;
    }

    .promo-close:hover {
      background: rgba(255, 255, 255, 0.3);
      transform: translateY(-50%) rotate(90deg);
    }

    @media (max-width: 768px) {
      .promo-banner {
        padding: 8px 40px 8px 16px;
      }

      .promo-text {
        font-size: 0.78rem;
      }

      .promo-btn {
        font-size: 0.72rem;
        padding: 5px 14px;
      }
    }
  `]
})
export class PromoBannerComponent {
  dismissed = false;

  constructor(public i18n: I18nService) { }

  dismiss() {
    this.dismissed = true;
    document.documentElement.style.setProperty('--promo-height', '0px');
  }

  scrollToDownload(event: Event) {
    event.preventDefault();
    const el = document.getElementById('download');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }
}
