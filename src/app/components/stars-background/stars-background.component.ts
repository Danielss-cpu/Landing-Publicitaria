import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';

interface Star {
    cx: string;
    cy: string;
    r: number;
}

@Component({
    selector: 'app-stars-background',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div class="stars-wrapper">
      <svg *ngFor="let layer of starLayers; let idx = index"
           class="stars"
           [class.layer-2]="idx === 1"
           [class.layer-3]="idx === 2"
           width="100%" height="100%" preserveAspectRatio="none">
        <circle *ngFor="let star of layer"
                class="star"
                [attr.cx]="star.cx"
                [attr.cy]="star.cy"
                [attr.r]="star.r" />
      </svg>

      <svg class="extras" width="100%" height="100%" preserveAspectRatio="none">
        <defs>
          <radialGradient id="comet-gradient" cx="0" cy=".5" r="0.5">
            <stop offset="0%" stop-color="rgba(255,255,255,.8)" />
            <stop offset="100%" stop-color="rgba(255,255,255,0)" />
          </radialGradient>
        </defs>
        <g transform="rotate(-135)">
          <ellipse class="comet comet-a"
                   fill="url(#comet-gradient)"
                   cx="0" cy="0" rx="150" ry="2" />
        </g>
        <g transform="rotate(20)">
          <ellipse class="comet comet-b"
                   fill="url(#comet-gradient)"
                   cx="100%" cy="0" rx="150" ry="2" />
        </g>
        <g transform="rotate(300)">
          <ellipse class="comet comet-c"
                   fill="url(#comet-gradient)"
                   cx="40%" cy="100%" rx="150" ry="2" />
        </g>
      </svg>
    </div>
  `,
    styles: [`
    :host {
      display: none;
    }

    :host-context(html.dark) {
      display: block;
    }

    .stars-wrapper {
      position: fixed;
      top: 0;
      left: 0;
      width: 100vw;
      height: 100vh;
      pointer-events: none;
      z-index: 0;
      overflow: hidden;
    }

    /* ===== Star Layers ===== */
    .stars {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      animation: twinkle 4s ease-in-out infinite;
    }
    .stars.layer-2 {
      animation-delay: -1.32s;
    }
    .stars.layer-3 {
      animation-delay: -2.64s;
    }

    @keyframes twinkle {
      25% { opacity: 0; }
    }

    /* ===== Individual Stars ===== */
    .star {
      fill: white;
    }
    .star:nth-child(3n)  { opacity: 0.8; }
    .star:nth-child(7n)  { opacity: 0.6; }
    .star:nth-child(13n) { opacity: 0.4; }
    .star:nth-child(19n) { opacity: 0.2; }

    /* ===== Comets ===== */
    .extras {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
    }

    .comet {
      transform-origin: center center;
      animation: comet 10s linear infinite;
    }

    @keyframes comet {
      0%, 40% {
        transform: translateX(0);
        opacity: 0;
      }
      50% {
        opacity: 1;
      }
      60%, 100% {
        transform: translateX(-100vmax);
        opacity: 0;
      }
    }

    .comet-b {
      animation-delay: -3.3s;
    }
    .comet-c {
      animation-delay: -5s;
    }
  `]
})
export class StarsBackgroundComponent implements OnInit {
    starLayers: Star[][] = [];
    private isBrowser: boolean;

    constructor(@Inject(PLATFORM_ID) platformId: Object) {
        this.isBrowser = isPlatformBrowser(platformId);
    }

    ngOnInit() {
        this.generateStars();
    }

    private generateStars() {
        for (let s = 0; s < 3; s++) {
            const layer: Star[] = [];
            for (let i = 0; i < 200; i++) {
                layer.push({
                    cx: (Math.round(Math.random() * 10000) / 100) + '%',
                    cy: (Math.round(Math.random() * 10000) / 100) + '%',
                    r: Math.round((Math.random() + 0.5) * 10) / 10
                });
            }
            this.starLayers.push(layer);
        }
    }
}
