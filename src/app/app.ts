import { Component, HostListener, PLATFORM_ID, Inject } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { LoadingScreenComponent } from './components/loading-screen/loading-screen.component';
import { PromoBannerComponent } from './components/promo-banner/promo-banner.component';
import { CookieNoticeComponent } from './components/cookie-notice/cookie-notice.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { HeroComponent } from './components/hero/hero.component';
import { FeaturesComponent } from './components/features/features.component';
import { ComparisonComponent } from './components/comparison/comparison.component';
import { HowItWorksComponent } from './components/how-it-works/how-it-works.component';
import { EndorsementsComponent } from './components/endorsements/endorsements.component';
import { InteractiveDemoComponent } from './components/interactive-demo/interactive-demo.component';
import { PricingComponent } from './components/pricing/pricing.component';
import { TestimonialsComponent } from './components/testimonials/testimonials.component';
import { FaqComponent } from './components/faq/faq.component';
import { CtaComponent } from './components/cta/cta.component';
import { FooterComponent } from './components/footer/footer.component';
import { ChatWidgetComponent } from './components/chat-widget/chat-widget.component';
import { StarsBackgroundComponent } from './components/stars-background/stars-background.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    LoadingScreenComponent,
    PromoBannerComponent,
    CookieNoticeComponent,
    NavbarComponent,
    HeroComponent,
    FeaturesComponent,
    ComparisonComponent,
    HowItWorksComponent,
    EndorsementsComponent,
    InteractiveDemoComponent,
    PricingComponent,
    TestimonialsComponent,
    FaqComponent,
    CtaComponent,
    FooterComponent,
    ChatWidgetComponent,
    StarsBackgroundComponent
  ],
  template: `
    <!-- Stars Background (Dark Mode Only) -->
    <app-stars-background></app-stars-background>

    <!-- Loading Screen -->
    <app-loading-screen *ngIf="isLoading" (loadingComplete)="onLoadingDone()"></app-loading-screen>

    <!-- Promo Banner -->
    <app-promo-banner></app-promo-banner>

    <!-- Scroll Progress Bar -->
    <div class="scroll-progress" [style.width.%]="scrollProgress"></div>

    <app-navbar></app-navbar>
    <main>
      <app-hero></app-hero>
      <app-features></app-features>
      <app-comparison></app-comparison>
      <app-how-it-works></app-how-it-works>
      <app-endorsements></app-endorsements>
      <app-interactive-demo></app-interactive-demo>
      <app-pricing></app-pricing>
      <app-testimonials></app-testimonials>
      <app-faq></app-faq>
      <app-cta></app-cta>
    </main>
    <app-footer></app-footer>

    <!-- Cookie Notice -->
    <app-cookie-notice></app-cookie-notice>

    <!-- Chat Widget -->
    <app-chat-widget></app-chat-widget>
  `,
  styles: [`
    :host {
      display: block;
    }

    main {
      overflow-x: hidden;
    }
  `]
})
export class App {
  title = 'HerpesDetect';
  scrollProgress = 0;
  isLoading = true;
  private isBrowser: boolean;

  constructor(@Inject(PLATFORM_ID) platformId: Object) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  onLoadingDone() {
    this.isLoading = false;
  }

  @HostListener('window:scroll')
  onScroll() {
    if (!this.isBrowser) return;
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    this.scrollProgress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  }
}
