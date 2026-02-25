import { Directive, ElementRef, Input, OnInit, OnDestroy, NgZone, PLATFORM_ID, Inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Directive({
    selector: '[appMouseParallax]',
    standalone: true
})
export class MouseParallaxDirective implements OnInit, OnDestroy {
    @Input() parallaxIntensity: number = 30;
    @Input() parallaxSmoothing: number = 0.08;

    private currentX = 0;
    private currentY = 0;
    private targetX = 0;
    private targetY = 0;
    private animationId: number | null = null;
    private isBrowser: boolean;
    private mouseMoveHandler: ((e: MouseEvent) => void) | null = null;

    constructor(
        private el: ElementRef,
        private ngZone: NgZone,
        @Inject(PLATFORM_ID) platformId: Object
    ) {
        this.isBrowser = isPlatformBrowser(platformId);
    }

    ngOnInit() {
        if (!this.isBrowser) return;

        this.ngZone.runOutsideAngular(() => {
            this.mouseMoveHandler = (e: MouseEvent) => {
                const centerX = window.innerWidth / 2;
                const centerY = window.innerHeight / 2;
                this.targetX = (e.clientX - centerX) / centerX;
                this.targetY = (e.clientY - centerY) / centerY;
            };

            window.addEventListener('mousemove', this.mouseMoveHandler, { passive: true });
            this.animate();
        });
    }

    private animate() {
        this.currentX += (this.targetX - this.currentX) * this.parallaxSmoothing;
        this.currentY += (this.targetY - this.currentY) * this.parallaxSmoothing;

        const moveX = this.currentX * this.parallaxIntensity;
        const moveY = this.currentY * this.parallaxIntensity;

        this.el.nativeElement.style.transform = `translate3d(${moveX}px, ${moveY}px, 0)`;

        this.animationId = requestAnimationFrame(() => this.animate());
    }

    ngOnDestroy() {
        if (this.mouseMoveHandler) {
            window.removeEventListener('mousemove', this.mouseMoveHandler);
        }
        if (this.animationId !== null) {
            cancelAnimationFrame(this.animationId);
        }
    }
}
