import { Component, HostListener, PLATFORM_ID, Inject } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { DarkmodeToggleComponent } from '../darkmode-toggle/darkmode-toggle.component';
import { I18nService } from '../../services/i18n.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, DarkmodeToggleComponent],
  template: `
    <nav class="navbar" [class.scrolled]="isScrolled">
      <div class="container navbar-content">
        <a href="#" class="logo">
          <div class="logo-icon">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
              <defs>
                <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#0ea5e9"/>
                  <stop offset="100%" stop-color="#38bdf8"/>
                </linearGradient>
              </defs>
              <circle cx="16" cy="16" r="14" fill="url(#logoGradient)"/>
              <path d="M11 16C11 13.2386 13.2386 11 16 11C18.7614 11 21 13.2386 21 16C21 18.7614 18.7614 21 16 21" stroke="white" stroke-width="2" stroke-linecap="round"/>
              <circle cx="16" cy="16" r="3" fill="white"/>
            </svg>
          </div>
          <span class="logo-text">HerpesDetect</span>
        </a>

        <ul class="nav-links" [class.active]="menuOpen">
          <li *ngFor="let link of navLinks">
            <a [href]="link.href" (click)="smoothScroll($event, link.href)"
               [class.active-link]="activeSection === link.section">
              {{ link.label }}
            </a>
          </li>
        </ul>

        <div class="nav-actions">
          <button class="lang-toggle" (click)="toggleLang()" [attr.title]="i18n.lang === 'es' ? 'Switch to English' : 'Cambiar a Español'">
            {{ i18n.lang === 'es' ? 'EN' : 'ES' }}
          </button>
          <app-darkmode-toggle></app-darkmode-toggle>
          <a href="#pricing" class="btn btn-primary nav-cta-btn" (click)="smoothScroll($event, '#pricing')">{{ i18n.lang === 'es' ? 'Comenzar Gratis' : 'Start Free' }}</a>
        </div>

        <button class="menu-toggle" (click)="toggleMenu()" [class.active]="menuOpen">
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
      
      <!-- Scroll Progress Bar -->
      <div class="scroll-progress-container">
        <div class="scroll-progress-bar" [style.width.%]="scrollProgress">
          <div class="scroll-progress-icon">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="11" cy="11" r="8"/>
              <line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
          </div>
        </div>
      </div>
    </nav>
  `,
  styles: [`
    .navbar {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      z-index: 1000;
      padding: 20px 0;
      top: 40px;
      transition: all 0.4s cubic-bezier(0.23, 1, 0.32, 1);
    }

    .navbar.scrolled {
      background: rgba(255, 255, 255, 0.92);
      backdrop-filter: blur(24px) saturate(180%);
      -webkit-backdrop-filter: blur(24px) saturate(180%);
      box-shadow: 0 1px 3px rgba(0,0,0,0.05), 0 8px 32px rgba(0,0,0,0.05);
      padding: 12px 0;
    }

    .navbar-content {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .logo {
      display: flex;
      align-items: center;
      gap: 12px;
      transition: transform 0.3s ease;
    }

    .logo:hover {
      transform: scale(1.03);
    }

    .logo-icon {
      display: flex;
      align-items: center;
      justify-content: center;
      transition: transform 0.3s ease;
    }

    .logo:hover .logo-icon {
      transform: rotate(-10deg);
    }

    .logo-text {
      font-family: var(--font-display);
      font-size: 1.5rem;
      font-weight: 700;
      background: var(--gradient-primary);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .nav-links {
      display: flex;
      align-items: center;
      gap: 40px;
    }

    .nav-links a {
      font-weight: 500;
      color: var(--neutral-700);
      position: relative;
      padding: 8px 0;
      transition: color 0.3s ease;
    }

    .nav-links a::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      width: 0;
      height: 2px;
      background: var(--gradient-primary);
      transition: width 0.4s cubic-bezier(0.23, 1, 0.32, 1);
      border-radius: 1px;
    }

    .nav-links a:hover,
    .nav-links a.active-link {
      color: var(--primary-600);
    }

    .nav-links a:hover::after,
    .nav-links a.active-link::after {
      width: 100%;
    }

    .nav-actions {
      display: flex;
      align-items: center;
      gap: 16px;
    }

    .lang-toggle {
      padding: 6px 12px;
      background: var(--neutral-100);
      border: 1px solid var(--neutral-200);
      border-radius: var(--radius-full);
      font-size: 0.75rem;
      font-weight: 700;
      color: var(--neutral-600);
      cursor: pointer;
      transition: all 0.3s ease;
      letter-spacing: 0.5px;
    }

    .lang-toggle:hover {
      background: rgba(51, 195, 240, 0.1);
      border-color: rgba(51, 195, 240, 0.3);
      color: #33C3F0;
    }

    .nav-cta-btn {
      padding: 12px 24px;
      font-size: 0.9rem;
      transition: all 0.3s cubic-bezier(0.23, 1, 0.32, 1);
    }

    .nav-cta-btn:hover {
      transform: translateY(-2px) scale(1.02);
    }

    .menu-toggle {
      display: none;
      flex-direction: column;
      gap: 6px;
      padding: 8px;
      cursor: pointer;
      z-index: 1001;
    }

    .menu-toggle span {
      display: block;
      width: 24px;
      height: 2px;
      background: var(--neutral-700);
      transition: all 0.4s cubic-bezier(0.23, 1, 0.32, 1);
      transform-origin: center;
    }

    .menu-toggle.active span:nth-child(1) {
      transform: translateY(8px) rotate(45deg);
    }

    .menu-toggle.active span:nth-child(2) {
      opacity: 0;
      transform: scaleX(0);
    }

    .menu-toggle.active span:nth-child(3) {
      transform: translateY(-8px) rotate(-45deg);
    }

    @media (max-width: 1024px) {
      .nav-links {
        gap: 24px;
      }
    }

    @media (max-width: 768px) {
      .menu-toggle {
        display: flex;
      }

      .nav-links {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(255, 255, 255, 0.98);
        backdrop-filter: blur(20px);
        flex-direction: column;
        justify-content: center;
        gap: 32px;
        opacity: 0;
        visibility: hidden;
        transition: all 0.4s cubic-bezier(0.23, 1, 0.32, 1);
      }

      .nav-links.active {
        opacity: 1;
        visibility: visible;
      }

      .nav-links a {
        font-size: 1.5rem;
      }

      .nav-actions {
        display: none;
      }
    }

    /* Dark Mode */
    :host-context(html.dark) .navbar { background: rgba(15, 23, 42, 0.85); }
    :host-context(html.dark) .navbar.scrolled { background: rgba(15, 23, 42, 0.95); box-shadow: 0 1px 3px rgba(0,0,0,0.4); }
    :host-context(html.dark) .nav-links a { color: #cbd5e1; }
    :host-context(html.dark) .nav-links a:hover { color: #38bdf8; }
    :host-context(html.dark) .nav-links a.active { color: #33C3F0; }
    :host-context(html.dark) .logo-text { color: #f1f5f9; }
    :host-context(html.dark) .menu-toggle .bar { background: #f1f5f9; }
    :host-context(html.dark) .lang-toggle { background: #334155; border-color: #475569; color: #cbd5e1; }
    :host-context(html.dark) .lang-toggle:hover { background: rgba(51, 195, 240, 0.15); border-color: rgba(51, 195, 240, 0.3); color: #38bdf8; }
    
    .scroll-progress-container {
      position: absolute;
      bottom: 0;
      left: 0;
      width: 100%;
      height: 3px;
      background: rgba(0,0,0,0.05);
      z-index: 1002;
      overflow: visible;
    }

    .scroll-progress-bar {
      height: 100%;
      background: linear-gradient(90deg, #0369a1, #0ea5e9, #7dd3fc, #ffffff, #7dd3fc, #38bdf8, #0284c7, #0369a1);
      background-size: 300% 100%;
      animation: progress-shimmer 10s linear infinite;
      width: 0%;
      transition: width 0.15s cubic-bezier(0.4, 0, 0.2, 1);
      box-shadow: 0 0 12px rgba(14, 165, 233, 0.6), 0 0 4px rgba(56, 189, 248, 0.4);
      position: relative;
      overflow: visible;
    }

    .scroll-progress-bar::after {
      content: '';
      position: absolute;
      top: 0;
      right: 0;
      width: 80px;
      height: 100%;
      background: linear-gradient(90deg, transparent, rgba(255,255,255,0.6), transparent);
      animation: shimmer-sweep 2s ease-in-out infinite;
    }

    @keyframes progress-shimmer {
      0% { background-position: 200% 0; }
      100% { background-position: -200% 0; }
    }

    @keyframes shimmer-sweep {
      0% { transform: translateX(-100%); opacity: 0; }
      50% { opacity: 1; }
      100% { transform: translateX(100%); opacity: 0; }
    }

    @keyframes icon-pulse {
      0%, 100% { box-shadow: 0 2px 8px rgba(14, 165, 233, 0.6), 0 0 0 0 rgba(56, 189, 248, 0.4); }
      50% { box-shadow: 0 2px 12px rgba(14, 165, 233, 0.9), 0 0 0 6px rgba(56, 189, 248, 0); }
    }

    .scroll-progress-icon {
      position: absolute;
      right: -12px;
      top: 50%;
      transform: translateY(-50%);
      width: 24px;
      height: 24px;
      border-radius: 50%;
      background: linear-gradient(135deg, #0369a1, #38bdf8);
      display: flex;
      align-items: center;
      justify-content: center;
      animation: icon-pulse 2s ease-in-out infinite;
      transition: transform 0.2s ease;
      z-index: 1;
    }

    .scroll-progress-icon:hover {
      transform: translateY(-50%) scale(1.3);
    }

    @media (max-width: 768px) {
      :host-context(html.dark) .nav-links { background: rgba(15, 23, 42, 0.98); }
    }
  `]
})
export class NavbarComponent {
  isScrolled = false;
  menuOpen = false;
  activeSection = '';
  scrollProgress = 0;
  private isBrowser: boolean;

  get navLinks() {
    return [
      { href: '#features', label: this.i18n.t('nav.features'), section: 'features' },
      { href: '#how-it-works', label: this.i18n.t('nav.howItWorks'), section: 'how-it-works' },
      { href: '#pricing', label: this.i18n.t('nav.pricing'), section: 'pricing' },
      { href: '#testimonials', label: this.i18n.t('nav.testimonials'), section: 'testimonials' }
    ];
  }

  constructor(@Inject(PLATFORM_ID) platformId: Object, public i18n: I18nService) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  @HostListener('window:scroll')
  onScroll() {
    if (!this.isBrowser) return;
    this.isScrolled = window.scrollY > 50;

    // Calculate scroll progress
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    this.scrollProgress = (winScroll / height) * 100;


    // Active section detection
    const sections = this.navLinks.map(l => l.section);
    for (let i = sections.length - 1; i >= 0; i--) {
      const el = document.getElementById(sections[i]);
      if (el) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= 200) {
          this.activeSection = sections[i];
          return;
        }
      }
    }
    this.activeSection = '';
  }

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
    document.body.style.overflow = this.menuOpen ? 'hidden' : '';
  }

  closeMenu() {
    this.menuOpen = false;
    document.body.style.overflow = '';
  }

  smoothScroll(event: Event, href: string) {
    event.preventDefault();
    this.closeMenu();
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  toggleLang() {
    this.i18n.toggle();
  }
}
