import { Directive, ElementRef, Input, OnInit, OnDestroy, PLATFORM_ID, Inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Directive({
    selector: '[appScrollReveal]',
    standalone: true
})
export class ScrollRevealDirective implements OnInit, OnDestroy {
    @Input() revealDelay: number = 0;
    @Input() revealDirection: 'up' | 'down' | 'left' | 'right' | 'scale' | 'blur' | 'rotate' | 'flip' = 'up';
    @Input() revealDistance: string = '40px';
    @Input() revealDuration: number = 900;
    @Input() revealEasing: string = 'cubic-bezier(0.16, 1, 0.3, 1)';

    private observer: IntersectionObserver | null = null;
    private isBrowser: boolean;

    constructor(
        private el: ElementRef,
        @Inject(PLATFORM_ID) platformId: Object
    ) {
        this.isBrowser = isPlatformBrowser(platformId);
    }

    ngOnInit() {
        if (!this.isBrowser) return;

        const element = this.el.nativeElement;

        // Set initial styles
        element.style.opacity = '0';
        element.style.willChange = 'opacity, transform, filter';
        element.style.transition = `opacity ${this.revealDuration}ms ${this.revealEasing}, transform ${this.revealDuration}ms ${this.revealEasing}, filter ${this.revealDuration}ms ${this.revealEasing}`;
        element.style.transitionDelay = `${this.revealDelay}ms`;

        // Set initial transform based on direction
        switch (this.revealDirection) {
            case 'up':
                element.style.transform = `translateY(${this.revealDistance})`;
                break;
            case 'down':
                element.style.transform = `translateY(-${this.revealDistance})`;
                break;
            case 'left':
                element.style.transform = `translateX(${this.revealDistance})`;
                break;
            case 'right':
                element.style.transform = `translateX(-${this.revealDistance})`;
                break;
            case 'scale':
                element.style.transform = 'scale(0.85)';
                break;
            case 'blur':
                element.style.transform = 'translateY(20px)';
                element.style.filter = 'blur(10px)';
                break;
            case 'rotate':
                element.style.transform = 'translateY(30px) rotate(-3deg)';
                break;
            case 'flip':
                element.style.transform = 'perspective(800px) rotateX(20deg)';
                element.style.transformOrigin = 'bottom center';
                break;
        }

        // Create intersection observer
        this.observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        element.style.opacity = '1';
                        element.style.transform = 'translateY(0) translateX(0) scale(1) rotate(0deg) rotateX(0deg)';
                        element.style.filter = 'blur(0)';

                        // Clean up will-change after animation
                        setTimeout(() => {
                            element.style.willChange = 'auto';
                        }, this.revealDuration + this.revealDelay + 100);

                        this.observer?.unobserve(element);
                    }
                });
            },
            {
                threshold: 0.1,
                rootMargin: '0px 0px -60px 0px'
            }
        );

        this.observer.observe(element);
    }

    ngOnDestroy() {
        this.observer?.disconnect();
    }
}
