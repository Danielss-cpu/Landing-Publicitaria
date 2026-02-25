import { Directive, ElementRef, Input, OnInit, OnDestroy, NgZone, PLATFORM_ID, Inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Directive({
    selector: '[appMagneticHover]',
    standalone: true
})
export class MagneticHoverDirective implements OnInit, OnDestroy {
    @Input() magneticStrength: number = 0.3;
    @Input() magneticRadius: number = 100;

    private isBrowser: boolean;
    private moveHandler: ((e: MouseEvent) => void) | null = null;
    private leaveHandler: (() => void) | null = null;

    constructor(
        private el: ElementRef,
        private ngZone: NgZone,
        @Inject(PLATFORM_ID) platformId: Object
    ) {
        this.isBrowser = isPlatformBrowser(platformId);
    }

    ngOnInit() {
        if (!this.isBrowser) return;

        const element = this.el.nativeElement;
        element.style.transition = 'transform 0.3s cubic-bezier(0.23, 1, 0.32, 1)';

        this.ngZone.runOutsideAngular(() => {
            this.moveHandler = (e: MouseEvent) => {
                const rect = element.getBoundingClientRect();
                const centerX = rect.left + rect.width / 2;
                const centerY = rect.top + rect.height / 2;
                const distX = e.clientX - centerX;
                const distY = e.clientY - centerY;
                const distance = Math.sqrt(distX * distX + distY * distY);

                if (distance < this.magneticRadius) {
                    const moveX = distX * this.magneticStrength;
                    const moveY = distY * this.magneticStrength;
                    element.style.transform = `translate3d(${moveX}px, ${moveY}px, 0)`;
                } else {
                    element.style.transform = 'translate3d(0, 0, 0)';
                }
            };

            this.leaveHandler = () => {
                element.style.transform = 'translate3d(0, 0, 0)';
            };

            window.addEventListener('mousemove', this.moveHandler, { passive: true });
            element.addEventListener('mouseleave', this.leaveHandler);
        });
    }

    ngOnDestroy() {
        if (this.moveHandler) window.removeEventListener('mousemove', this.moveHandler);
        if (this.leaveHandler) this.el.nativeElement.removeEventListener('mouseleave', this.leaveHandler);
    }
}
