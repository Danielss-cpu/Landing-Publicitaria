import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { I18nService } from '../../services/i18n.service';

@Component({
  selector: 'app-cookie-notice',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="cookie-toast" *ngIf="visible" [class.show]="animateIn">
      <div class="cookie-icon">🍪</div>
      <div class="cookie-content">
        <p><strong>{{ i18n.t('cookie.title') }}</strong> {{ i18n.t('cookie.text') }} <a href="#">{{ i18n.t('cookie.link') }}</a>.</p>
      </div>
      <div class="cookie-actions">
        <button class="cookie-btn accept" (click)="accept()">{{ i18n.t('cookie.accept') }}</button>
        <button class="cookie-btn settings" (click)="accept()">{{ i18n.t('cookie.settings') }}</button>
      </div>
    </div>
  `,
  styles: [`
    .cookie-toast {
      position: fixed;
      bottom: 24px;
      left: 50%;
      transform: translateX(-50%) translateY(120px);
      max-width: 680px;
      width: calc(100% - 40px);
      background: white;
      border-radius: 16px;
      padding: 20px 24px;
      display: flex;
      align-items: center;
      gap: 16px;
      z-index: 10000;
      box-shadow: 0 10px 40px rgba(0, 0, 0, 0.15);
      border: 1px solid var(--neutral-200);
      opacity: 0;
      transition: all 0.5s cubic-bezier(0.23, 1, 0.32, 1);
    }

    .cookie-toast.show {
      transform: translateX(-50%) translateY(0);
      opacity: 1;
    }

    .cookie-icon {
      font-size: 1.8rem;
      flex-shrink: 0;
    }

    .cookie-content {
      flex: 1;
    }

    .cookie-content p {
      font-size: 0.82rem;
      color: var(--neutral-600);
      line-height: 1.5;
      margin: 0;
    }

    .cookie-content strong {
      color: var(--neutral-800);
    }

    .cookie-content a {
      color: #33C3F0;
      text-decoration: none;
      font-weight: 600;
    }

    .cookie-content a:hover {
      text-decoration: underline;
    }

    .cookie-actions {
      display: flex;
      gap: 8px;
      flex-shrink: 0;
    }

    .cookie-btn {
      padding: 8px 18px;
      border-radius: 10px;
      border: none;
      font-size: 0.8rem;
      font-weight: 700;
      cursor: pointer;
      transition: all 0.3s ease;
      white-space: nowrap;
    }

    .cookie-btn.accept {
      background: linear-gradient(135deg, #0ea5e9, #33C3F0);
      color: white;
    }

    .cookie-btn.accept:hover {
      box-shadow: 0 4px 12px rgba(51, 195, 240, 0.3);
      transform: translateY(-2px);
    }

    .cookie-btn.settings {
      background: var(--neutral-100);
      color: var(--neutral-600);
    }

    .cookie-btn.settings:hover {
      background: var(--neutral-200);
    }

    @media (max-width: 640px) {
      .cookie-toast {
        flex-direction: column;
        text-align: center;
        gap: 12px;
        bottom: 16px;
      }

      .cookie-actions {
        width: 100%;
        justify-content: center;
      }
    }

    /* Dark Mode */
    :host-context(html.dark) .cookie-toast {
      background: #1e293b;
      border-color: #334155;
      box-shadow: 0 10px 40px rgba(0, 0, 0, 0.4);
    }

    :host-context(html.dark) .cookie-content p { color: #94a3b8; }
    :host-context(html.dark) .cookie-content strong { color: #f1f5f9; }
    :host-context(html.dark) .cookie-btn.settings { background: #334155; color: #cbd5e1; }
    :host-context(html.dark) .cookie-btn.settings:hover { background: #475569; }
  `]
})
export class CookieNoticeComponent implements OnInit {
  visible = false;
  animateIn = false;
  private isBrowser: boolean;

  constructor(@Inject(PLATFORM_ID) platformId: Object, public i18n: I18nService) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  ngOnInit() {
    if (!this.isBrowser) return;

    const accepted = localStorage.getItem('cookies_accepted');
    if (!accepted) {
      setTimeout(() => {
        this.visible = true;
        setTimeout(() => this.animateIn = true, 50);
      }, 3000);
    }
  }

  accept() {
    this.animateIn = false;
    if (this.isBrowser) {
      localStorage.setItem('cookies_accepted', 'true');
    }
    setTimeout(() => this.visible = false, 500);
  }
}
