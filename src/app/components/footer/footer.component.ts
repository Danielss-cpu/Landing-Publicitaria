import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { I18nService } from '../../services/i18n.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  template: `
    <footer class="footer">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <a href="#" class="footer-logo">
              <div class="logo-icon">
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                  <defs>
                    <linearGradient id="footerLogoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stop-color="#0ea5e9"/>
                      <stop offset="100%" stop-color="#38bdf8"/>
                    </linearGradient>
                  </defs>
                  <circle cx="16" cy="16" r="14" fill="url(#footerLogoGrad)"/>
                  <path d="M11 16C11 13.2386 13.2386 11 16 11C18.7614 11 21 13.2386 21 16C21 18.7614 18.7614 21 16 21" stroke="white" stroke-width="2" stroke-linecap="round"/>
                  <circle cx="16" cy="16" r="3" fill="white"/>
                </svg>
              </div>
              <span>HerpesDetect</span>
            </a>
            <p class="footer-description">
              {{ i18n.t('footer.description') }}
            </p>
            <div class="social-links">
              <a href="#" *ngFor="let social of socials" [attr.aria-label]="social.name" class="social-link">
                <span [innerHTML]="social.icon"></span>
              </a>
            </div>
          </div>

          <div class="footer-links" *ngFor="let col of i18n.ta('footer.columns')">
            <h4>{{ col.title }}</h4>
            <ul>
              <li *ngFor="let link of col.links">
                <a [href]="link.href">{{ link.label }}</a>
              </li>
            </ul>
          </div>
        </div>

        <div class="footer-bottom">
          <p>{{ i18n.t('footer.copyright') }}</p>
          <div class="footer-badges">
            <span class="privacy-badge">{{ i18n.t('footer.privacyBadge1') }}</span>
            <span class="privacy-badge">{{ i18n.t('footer.privacyBadge2') }}</span>
          </div>
        </div>
      </div>
    </footer>
  `,
  styles: [`
    .footer {
      background: var(--neutral-900);
      color: white;
      padding: 80px 0 0;
    }

    .footer-grid {
      display: grid;
      grid-template-columns: 2fr 1fr 1fr 1fr 1fr;
      gap: 50px;
      padding-bottom: 60px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    }

    .footer-logo {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 20px;
      transition: transform 0.3s ease;
    }

    .footer-logo:hover {
      transform: scale(1.03);
    }

    .footer-logo span {
      font-family: var(--font-display);
      font-size: 1.5rem;
      font-weight: 700;
      color: white;
    }

    .footer-description {
      color: rgba(255, 255, 255, 0.5);
      line-height: 1.7;
      margin-bottom: 24px;
      font-size: 0.95rem;
    }

    .social-links {
      display: flex;
      gap: 12px;
    }

    .social-link {
      width: 40px;
      height: 40px;
      background: rgba(255, 255, 255, 0.07);
      border-radius: var(--radius-lg);
      display: flex;
      align-items: center;
      justify-content: center;
      color: rgba(255, 255, 255, 0.6);
      font-size: 1.1rem;
      transition: all 0.3s cubic-bezier(0.23, 1, 0.32, 1);
    }

    .social-link:hover {
      background: var(--primary-600);
      color: white;
      transform: translateY(-3px);
      box-shadow: 0 8px 20px rgba(51, 195, 240, 0.4);
    }

    .footer-links h4 {
      font-size: 0.9rem;
      font-weight: 700;
      color: white;
      margin-bottom: 20px;
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }

    .footer-links ul {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .footer-links a {
      color: rgba(255, 255, 255, 0.5);
      font-size: 0.9rem;
      transition: all 0.3s ease;
      position: relative;
    }

    .footer-links a:hover {
      color: white;
      transform: translateX(4px);
    }

    .footer-bottom {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 30px 0;
    }

    .footer-bottom p {
      color: rgba(255, 255, 255, 0.4);
      font-size: 0.85rem;
    }

    .footer-badges {
      display: flex;
      gap: 16px;
    }

    .privacy-badge {
      padding: 6px 14px;
      background: rgba(255, 255, 255, 0.05);
      border-radius: var(--radius-md);
      font-size: 0.8rem;
      color: rgba(255, 255, 255, 0.5);
      border: 1px solid rgba(255, 255, 255, 0.08);
    }

    @media (max-width: 1024px) {
      .footer-grid {
        grid-template-columns: repeat(2, 1fr);
      }

      .footer-brand {
        grid-column: span 2;
      }
    }

    @media (max-width: 768px) {
      .footer-grid {
        grid-template-columns: 1fr;
        gap: 30px;
      }

      .footer-brand {
        grid-column: span 1;
      }

      .footer-bottom {
        flex-direction: column;
        gap: 16px;
        text-align: center;
      }

      .footer-badges {
        flex-wrap: wrap;
        justify-content: center;
      }
    }
  `]
})
export class FooterComponent {
  constructor(public i18n: I18nService) { }
  socials = [
    { name: 'Twitter', icon: '𝕏' },
    { name: 'Instagram', icon: '📷' },
    { name: 'LinkedIn', icon: '💼' },
    { name: 'YouTube', icon: '▶️' }
  ];

  linkColumns = [
    {
      title: 'Producto',
      links: [
        { label: 'Características', href: '#features' },
        { label: 'Precios', href: '#pricing' },
        { label: 'Testimonios', href: '#testimonials' },
        { label: 'FAQ', href: '#faq' }
      ]
    },
    {
      title: 'Empresa',
      links: [
        { label: 'Sobre nosotros', href: '#' },
        { label: 'Blog', href: '#' },
        { label: 'Prensa', href: '#' },
        { label: 'Empleos', href: '#' }
      ]
    },
    {
      title: 'Soporte',
      links: [
        { label: 'Centro de ayuda', href: '#' },
        { label: 'Contacto', href: '#' },
        { label: 'Estado del servicio', href: '#' },
        { label: 'Documentación', href: '#' }
      ]
    },
    {
      title: 'Legal',
      links: [
        { label: 'Privacidad', href: '#' },
        { label: 'Términos', href: '#' },
        { label: 'Cookies', href: '#' },
        { label: 'Licencias', href: '#' }
      ]
    }
  ];
}
