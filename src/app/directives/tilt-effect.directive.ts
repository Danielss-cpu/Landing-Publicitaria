import { Directive, ElementRef, Input, OnInit, OnDestroy, NgZone, Renderer2, PLATFORM_ID, Inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Directive({
    selector: '[appTiltEffect]',
    standalone: true
})
export class TiltEffectDirective implements OnInit, OnDestroy {
    @Input() tiltMaxAngle: number = 15;
    @Input() tiltScale: number = 1.02;
    @Input() tiltGlare: boolean = true;

    private isBrowser: boolean;
    private glareEl: HTMLElement | null = null;
    private enterHandler: (() => void) | null = null;
    private moveHandler: ((e: MouseEvent) => void) | null = null;
    private leaveHandler: (() => void) | null = null;

    constructor(
        private el: ElementRef,
        private renderer: Renderer2,
        private ngZone: NgZone,
        @Inject(PLATFORM_ID) platformId: Object
    ) {
        this.isBrowser = isPlatformBrowser(platformId);
    }

    ngOnInit() {
        if (!this.isBrowser) return;

        const element = this.el.nativeElement;
        element.style.transformStyle = 'preserve-3d';
        element.style.transition = 'transform 0.15s ease-out';

        if (this.tiltGlare) {
            this.glareEl = this.renderer.createElement('div');
            this.renderer.setStyle(this.glareEl, 'position', 'absolute');
            this.renderer.setStyle(this.glareEl, 'inset', '0');
            this.renderer.setStyle(this.glareEl, 'borderRadius', 'inherit');
            this.renderer.setStyle(this.glareEl, 'pointerEvents', 'none');
            this.renderer.setStyle(this.glareEl, 'opacity', '0');
            this.renderer.setStyle(this.glareEl, 'transition', 'opacity 0.3s ease');
            this.renderer.setStyle(this.glareEl, 'zIndex', '10');
            this.renderer.setStyle(this.glareEl, 'overflow', 'hidden');
            if (element.style.position !== 'absolute' && element.style.position !== 'fixed') {
                element.style.position = 'relative';
            }
            this.renderer.appendChild(element, this.glareEl);
        }

        this.ngZone.runOutsideAngular(() => {
            this.enterHandler = () => {
                element.style.transition = 'transform 0.15s ease-out';
                if (this.glareEl) this.glareEl.style.opacity = '1';
            };

            this.moveHandler = (e: MouseEvent) => {
                const rect = element.getBoundingClientRect();
                const centerX = rect.left + rect.width / 2;
                const centerY = rect.top + rect.height / 2;
                const percentX = (e.clientX - centerX) / (rect.width / 2);
                const percentY = (e.clientY - centerY) / (rect.height / 2);

                const rotateX = -percentY * this.tiltMaxAngle;
                const rotateY = percentX * this.tiltMaxAngle;

                element.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(${this.tiltScale}, ${this.tiltScale}, ${this.tiltScale})`;

                if (this.glareEl) {
                    const angle = Math.atan2(percentY, percentX) * (180 / Math.PI) + 90;
                    this.glareEl.style.background = `linear-gradient(${angle}deg, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0) 60%)`;
                }
            };

            this.leaveHandler = () => {
                element.style.transition = 'transform 0.5s cubic-bezier(0.23, 1, 0.32, 1)';
                element.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
                if (this.glareEl) this.glareEl.style.opacity = '0';
            };

            element.addEventListener('mouseenter', this.enterHandler);
            element.addEventListener('mousemove', this.moveHandler);
            element.addEventListener('mouseleave', this.leaveHandler);
        });
    }

    ngOnDestroy() {
        const element = this.el.nativeElement;
        if (this.enterHandler) element.removeEventListener('mouseenter', this.enterHandler);
        if (this.moveHandler) element.removeEventListener('mousemove', this.moveHandler);
        if (this.leaveHandler) element.removeEventListener('mouseleave', this.leaveHandler);
        if (this.glareEl && this.glareEl.parentNode) {
            this.glareEl.parentNode.removeChild(this.glareEl);
        }
    }
}
