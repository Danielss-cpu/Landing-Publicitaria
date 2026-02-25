import { Component, HostListener, Inject, PLATFORM_ID, OnInit } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';

@Component({
    selector: 'app-custom-cursor',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div class="cursor-dot" *ngIf="isBrowser"
         [style.left.px]="dotX"
         [style.top.px]="dotY"
         [class.clicking]="isClicking"
         [class.hovering]="isHovering"></div>
    <div class="cursor-ring" *ngIf="isBrowser"
         [style.left.px]="ringX"
         [style.top.px]="ringY"
         [class.clicking]="isClicking"
         [class.hovering]="isHovering"></div>
  `,
    styles: [`
    :host {
      pointer-events: none;
      position: fixed;
      z-index: 99999;
      top: 0;
      left: 0;
      mix-blend-mode: difference;
    }

    .cursor-dot {
      position: fixed;
      width: 8px;
      height: 8px;
      background: white;
      border-radius: 50%;
      pointer-events: none;
      transform: translate(-50%, -50%);
      transition: width 0.2s, height 0.2s, background 0.2s;
      z-index: 99999;
    }

    .cursor-dot.hovering {
      width: 12px;
      height: 12px;
      background: #33C3F0;
    }

    .cursor-dot.clicking {
      width: 6px;
      height: 6px;
    }

    .cursor-ring {
      position: fixed;
      width: 36px;
      height: 36px;
      border: 2px solid rgba(255, 255, 255, 0.5);
      border-radius: 50%;
      pointer-events: none;
      transform: translate(-50%, -50%);
      transition: width 0.3s ease, height 0.3s ease, border-color 0.3s ease, opacity 0.3s ease;
      z-index: 99998;
    }

    .cursor-ring.hovering {
      width: 50px;
      height: 50px;
      border-color: rgba(51, 195, 240, 0.6);
    }

    .cursor-ring.clicking {
      width: 28px;
      height: 28px;
      border-color: rgba(51, 195, 240, 0.8);
    }

    @media (max-width: 768px) {
      :host { display: none; }
    }
  `]
})
export class CustomCursorComponent implements OnInit {
    dotX = 0;
    dotY = 0;
    ringX = 0;
    ringY = 0;
    isClicking = false;
    isHovering = false;
    isBrowser: boolean;

    private targetX = 0;
    private targetY = 0;
    private animFrame: number = 0;

    constructor(@Inject(PLATFORM_ID) platformId: Object) {
        this.isBrowser = isPlatformBrowser(platformId);
    }

    ngOnInit() {
        if (this.isBrowser) {
            document.body.style.cursor = 'none';
            this.animate();
            this.setupHoverDetection();
        }
    }

    @HostListener('document:mousemove', ['$event'])
    onMouseMove(e: MouseEvent) {
        this.dotX = e.clientX;
        this.dotY = e.clientY;
        this.targetX = e.clientX;
        this.targetY = e.clientY;
    }

    @HostListener('document:mousedown')
    onMouseDown() { this.isClicking = true; }

    @HostListener('document:mouseup')
    onMouseUp() { this.isClicking = false; }

    private animate() {
        this.ringX += (this.targetX - this.ringX) * 0.15;
        this.ringY += (this.targetY - this.ringY) * 0.15;
        this.animFrame = requestAnimationFrame(() => this.animate());
    }

    private setupHoverDetection() {
        document.addEventListener('mouseover', (e: Event) => {
            const target = e.target as HTMLElement;
            this.isHovering = !!(
                target.closest('a') ||
                target.closest('button') ||
                target.closest('[role="button"]') ||
                target.closest('.nav-item') ||
                target.closest('.pricing-card') ||
                target.closest('.feature-card') ||
                target.closest('.faq-item')
            );
        });
    }
}
