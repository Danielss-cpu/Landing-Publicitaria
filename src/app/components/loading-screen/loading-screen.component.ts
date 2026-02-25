import { Component, OnInit, OnDestroy, PLATFORM_ID, Inject, Output, EventEmitter, NgZone, ChangeDetectorRef } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-loading-screen',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="loading-screen" [class.fade-out]="fadeOut">
      <!-- Dark tech background -->
      <div class="bg-grid"></div>

      <!-- CRT scan lines overlay -->
      <div class="scan-lines"></div>

      <!-- Moving horizontal scanner beam -->
      <div class="scanner-beam" [style.top.%]="scanPosition"></div>

      <!-- Floating data nodes -->
      <div class="data-node" *ngFor="let node of dataNodes"
           [style.left.%]="node.x" [style.top.%]="node.y"
           [style.animationDelay]="node.delay + 's'"
           [class.revealed]="node.y <= scanPosition">
        <span class="node-dot"></span>
        <span class="node-label">{{ node.label }}</span>
      </div>

      <!-- Connection lines between nodes -->
      <svg class="connections-svg" viewBox="0 0 100 100" preserveAspectRatio="none">
        <line *ngFor="let line of connectionLines"
              [attr.x1]="line.x1 + '%'" [attr.y1]="line.y1 + '%'"
              [attr.x2]="line.x2 + '%'" [attr.y2]="line.y2 + '%'"
              stroke="rgba(56, 189, 248, 0.12)" stroke-width="0.2"
              [class.revealed]="line.y2 <= scanPosition"/>
      </svg>

      <!-- Floating particles -->
      <div class="particle" *ngFor="let p of particles"
           [style.left.%]="p.x" [style.top.%]="p.y"
           [style.animationDelay]="p.delay + 's'"
           [style.animationDuration]="p.duration + 's'">
      </div>

      <!-- Corner decorations -->
      <div class="corner top-left">
        <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
          <path d="M2 20 L2 2 L20 2" stroke="rgba(14, 165, 233, 0.4)" stroke-width="1.5" stroke-linecap="round"/>
        </svg>
      </div>
      <div class="corner top-right">
        <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
          <path d="M40 2 L58 2 L58 20" stroke="rgba(14, 165, 233, 0.4)" stroke-width="1.5" stroke-linecap="round"/>
        </svg>
      </div>
      <div class="corner bottom-left">
        <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
          <path d="M2 40 L2 58 L20 58" stroke="rgba(14, 165, 233, 0.4)" stroke-width="1.5" stroke-linecap="round"/>
        </svg>
      </div>
      <div class="corner bottom-right">
        <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
          <path d="M40 58 L58 58 L58 40" stroke="rgba(14, 165, 233, 0.4)" stroke-width="1.5" stroke-linecap="round"/>
        </svg>
      </div>

      <!-- Center content -->
      <div class="center-content">
        <!-- Hexagonal scanner icon -->
        <div class="hex-scanner">
          <svg viewBox="0 0 120 120" fill="none" class="hex-svg">
            <!-- Outer rotating ring -->
            <circle cx="60" cy="60" r="52" stroke="rgba(56, 189, 248, 0.15)" stroke-width="1" fill="none"/>
            <circle cx="60" cy="60" r="52" stroke="url(#loaderGrad)" stroke-width="2.5" fill="none"
                    class="outer-ring" stroke-dasharray="327" stroke-dashoffset="327" stroke-linecap="round"/>

            <!-- Middle ring -->
            <circle cx="60" cy="60" r="44" stroke="rgba(14, 165, 233, 0.08)" stroke-width="0.5" fill="none"/>

            <!-- Inner pulsing ring -->
            <circle cx="60" cy="60" r="36" stroke="rgba(14, 165, 233, 0.12)" stroke-width="1" fill="none"/>
            <circle cx="60" cy="60" r="36" stroke="url(#loaderGrad2)" stroke-width="1.5" fill="none"
                    class="inner-ring" stroke-dasharray="226" stroke-dashoffset="226" stroke-linecap="round"/>

            <!-- Crosshair lines -->
            <line x1="42" y1="60" x2="52" y2="60" stroke="#38bdf8" stroke-width="1.5" opacity="0.7"/>
            <line x1="68" y1="60" x2="78" y2="60" stroke="#38bdf8" stroke-width="1.5" opacity="0.7"/>
            <line x1="60" y1="42" x2="60" y2="52" stroke="#38bdf8" stroke-width="1.5" opacity="0.7"/>
            <line x1="60" y1="68" x2="60" y2="78" stroke="#38bdf8" stroke-width="1.5" opacity="0.7"/>

            <!-- Center glow -->
            <circle cx="60" cy="60" r="6" fill="rgba(56, 189, 248, 0.15)"/>
            <circle cx="60" cy="60" r="3" fill="#38bdf8" class="center-dot"/>

            <!-- Corner brackets -->
            <path d="M26 40 L26 26 L40 26" stroke="#0ea5e9" stroke-width="1.5" fill="none" stroke-linecap="round"/>
            <path d="M80 26 L94 26 L94 40" stroke="#0ea5e9" stroke-width="1.5" fill="none" stroke-linecap="round"/>
            <path d="M94 80 L94 94 L80 94" stroke="#0ea5e9" stroke-width="1.5" fill="none" stroke-linecap="round"/>
            <path d="M40 94 L26 94 L26 80" stroke="#0ea5e9" stroke-width="1.5" fill="none" stroke-linecap="round"/>

            <!-- Scanning sweep bar -->
            <rect x="28" y="58" width="64" height="4" fill="url(#scanBeam)" class="sweep-line" rx="2"/>

            <!-- Small orbiting dots -->
            <circle cx="60" cy="8" r="2" fill="#38bdf8" class="orbit-dot"/>
            <circle cx="112" cy="60" r="2" fill="#0ea5e9" class="orbit-dot d2"/>

            <defs>
              <linearGradient id="loaderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#0ea5e9"/>
                <stop offset="100%" stop-color="#38bdf8"/>
              </linearGradient>
              <linearGradient id="loaderGrad2" x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="#7dd3fc"/>
                <stop offset="100%" stop-color="#0ea5e9"/>
              </linearGradient>
              <linearGradient id="scanBeam" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="transparent"/>
                <stop offset="30%" stop-color="rgba(56, 189, 248, 0.5)"/>
                <stop offset="50%" stop-color="rgba(56, 189, 248, 0.7)"/>
                <stop offset="70%" stop-color="rgba(56, 189, 248, 0.5)"/>
                <stop offset="100%" stop-color="transparent"/>
              </linearGradient>
            </defs>
          </svg>

          <!-- Pulse rings behind icon -->
          <div class="pulse-ring r1"></div>
          <div class="pulse-ring r2"></div>
          <div class="pulse-ring r3"></div>
        </div>

        <!-- Brand name -->
        <h1 class="brand-name">
          <span class="brand-herpes" [class.glitch]="glitchActive">Herpes</span><span class="brand-detect">Detect</span>
        </h1>

        <!-- Subtitle -->
        <p class="brand-sub">AI-Powered Detection System</p>

        <!-- Big percentage number -->
        <div class="big-percent">
          <span class="percent-number">{{ progress | number:'1.0-0' }}</span>
          <span class="percent-sign">%</span>
        </div>

        <!-- Progress bar -->
        <div class="progress-container">
          <div class="progress-track">
            <div class="progress-fill" [style.width.%]="progress">
              <div class="progress-shimmer"></div>
            </div>
            <div class="progress-glow" [style.left.%]="progress"></div>
          </div>
        </div>

        <!-- Status text with typing effect -->
        <div class="status-row">
          <span class="status-bracket">[</span>
          <span class="status-icon">▸</span>
          <span class="status-text">{{ statusText }}</span>
          <span class="cursor-blink">_</span>
          <span class="status-bracket">]</span>
        </div>

        <!-- Mini log lines -->
        <div class="log-lines">
          <div class="log-line" *ngFor="let log of visibleLogs; let i = index"
               [style.opacity]="1 - (i * 0.25)">
            <span class="log-time">{{ log.time }}</span>
            <span class="log-ok" *ngIf="log.ok">✓</span>
            <span class="log-msg">{{ log.msg }}</span>
          </div>
        </div>
      </div>

      <!-- Bottom decorative bar -->
      <div class="bottom-bar">
        <div class="bar-segment" *ngFor="let s of segments"
             [style.animationDelay]="s * 0.15 + 's'"></div>
      </div>

      <!-- Top info bar -->
      <div class="top-bar">
        <span class="top-info">SYS v3.2.1</span>
        <span class="top-info blink-slow">● SCANNING</span>
        <span class="top-info">ENC: AES-256</span>
      </div>
    </div>
  `,
  styles: [`
    .loading-screen {
      position: fixed;
      inset: 0;
      z-index: 99999;
      background: #030712;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      transition: opacity 0.8s ease, visibility 0.8s ease;
    }

    .loading-screen.fade-out {
      opacity: 0;
      visibility: hidden;
      pointer-events: none;
    }

    /* Tech grid background */
    .bg-grid {
      position: absolute;
      inset: 0;
      background-image:
        linear-gradient(rgba(14, 165, 233, 0.04) 1px, transparent 1px),
        linear-gradient(90deg, rgba(14, 165, 233, 0.04) 1px, transparent 1px);
      background-size: 40px 40px;
      animation: grid-move 25s linear infinite;
    }

    @keyframes grid-move {
      to { background-position: 40px 40px; }
    }

    /* CRT scan lines */
    .scan-lines {
      position: absolute;
      inset: 0;
      background: repeating-linear-gradient(
        0deg,
        transparent,
        transparent 2px,
        rgba(14, 165, 233, 0.012) 2px,
        rgba(14, 165, 233, 0.012) 4px
      );
      pointer-events: none;
    }

    /* Scanner beam */
    .scanner-beam {
      position: absolute;
      left: 0;
      right: 0;
      height: 2px;
      background: linear-gradient(90deg,
        transparent 0%,
        rgba(56, 189, 248, 0.08) 10%,
        rgba(56, 189, 248, 0.5) 50%,
        rgba(56, 189, 248, 0.08) 90%,
        transparent 100%
      );
      box-shadow: 0 0 40px 15px rgba(56, 189, 248, 0.06),
                  0 0 6px 2px rgba(56, 189, 248, 0.3);
      transition: top 0.12s linear;
      z-index: 2;
    }

    /* Floating particles */
    .particle {
      position: absolute;
      width: 2px;
      height: 2px;
      background: #38bdf8;
      border-radius: 50%;
      opacity: 0;
      animation: float-up 5s ease-in-out infinite;
    }

    @keyframes float-up {
      0%, 100% { opacity: 0; transform: translateY(0) scale(0); }
      20% { opacity: 0.5; transform: translateY(-20px) scale(1); }
      80% { opacity: 0.3; transform: translateY(-60px) scale(0.6); }
    }

    /* Data nodes */
    .data-node {
      position: absolute;
      display: flex;
      align-items: center;
      gap: 6px;
      opacity: 0;
      transform: scale(0.5);
      transition: opacity 0.6s ease, transform 0.6s ease;
      z-index: 1;
    }

    .data-node.revealed {
      opacity: 1;
      transform: scale(1);
    }

    .node-dot {
      width: 5px;
      height: 5px;
      background: #0ea5e9;
      border-radius: 50%;
      box-shadow: 0 0 10px rgba(14, 165, 233, 0.7);
      animation: dot-pulse 2s ease-in-out infinite;
    }

    .node-label {
      font-family: 'Courier New', monospace;
      font-size: 0.55rem;
      color: rgba(56, 189, 248, 0.35);
      letter-spacing: 1.5px;
      text-transform: uppercase;
    }

    @keyframes dot-pulse {
      0%, 100% { box-shadow: 0 0 6px rgba(14, 165, 233, 0.5); }
      50% { box-shadow: 0 0 14px rgba(14, 165, 233, 1); }
    }

    /* Connection lines */
    .connections-svg {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      z-index: 0;
    }

    .connections-svg line {
      opacity: 0;
      transition: opacity 1s ease;
    }

    .connections-svg line.revealed {
      opacity: 1;
    }

    /* Corners */
    .corner {
      position: absolute;
      z-index: 5;
    }
    .top-left { top: 20px; left: 20px; }
    .top-right { top: 20px; right: 20px; }
    .bottom-left { bottom: 20px; left: 20px; }
    .bottom-right { bottom: 20px; right: 20px; }

    /* Center content */
    .center-content {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 16px;
      z-index: 10;
    }

    /* Hex scanner */
    .hex-scanner {
      position: relative;
      width: 150px;
      height: 150px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .hex-svg {
      width: 100%;
      height: 100%;
    }

    .outer-ring {
      animation: ring-spin 4s linear infinite, ring-draw 3s ease-in-out infinite;
      transform-origin: 60px 60px;
    }

    .inner-ring {
      animation: ring-spin-reverse 5s linear infinite, ring-draw-inner 3.5s ease-in-out infinite;
      transform-origin: 60px 60px;
    }

    .orbit-dot {
      animation: orbit 4s linear infinite;
      transform-origin: 60px 60px;
    }

    .orbit-dot.d2 {
      animation: orbit 5s linear infinite reverse;
      transform-origin: 60px 60px;
    }

    @keyframes orbit { to { transform: rotate(360deg); } }
    @keyframes ring-spin { to { transform: rotate(360deg); } }
    @keyframes ring-spin-reverse { to { transform: rotate(-360deg); } }

    @keyframes ring-draw {
      0% { stroke-dashoffset: 327; }
      50% { stroke-dashoffset: 80; }
      100% { stroke-dashoffset: 327; }
    }

    @keyframes ring-draw-inner {
      0% { stroke-dashoffset: 226; }
      50% { stroke-dashoffset: 50; }
      100% { stroke-dashoffset: 226; }
    }

    .center-dot {
      animation: center-pulse 1.5s ease-in-out infinite;
    }

    @keyframes center-pulse {
      0%, 100% { r: 3; opacity: 0.7; }
      50% { r: 5; opacity: 1; }
    }

    .sweep-line {
      animation: sweep 2.2s ease-in-out infinite;
      transform-origin: 60px 60px;
    }

    @keyframes sweep {
      0% { transform: translateY(-28px); opacity: 0; }
      25% { opacity: 0.8; }
      75% { opacity: 0.8; }
      100% { transform: translateY(28px); opacity: 0; }
    }

    /* Pulse rings */
    .pulse-ring {
      position: absolute;
      width: 80px;
      height: 80px;
      border: 1px solid rgba(14, 165, 233, 0.25);
      border-radius: 50%;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%) scale(0.8);
      animation: pulse-out 3.5s ease-out infinite;
    }

    .r2 { animation-delay: 1.2s; }
    .r3 { animation-delay: 2.4s; }

    @keyframes pulse-out {
      0% { transform: translate(-50%, -50%) scale(0.8); opacity: 0.5; }
      100% { transform: translate(-50%, -50%) scale(3); opacity: 0; }
    }

    /* Brand */
    .brand-name {
      font-family: var(--font-display, 'Inter', sans-serif);
      font-size: 2.2rem;
      font-weight: 800;
      letter-spacing: -1px;
      margin-top: 8px;
    }

    .brand-herpes {
      color: #ffffff;
      display: inline-block;
    }

    .brand-herpes.glitch {
      animation: glitch-text 0.12s ease;
    }

    @keyframes glitch-text {
      0% { transform: translate(0); }
      20% { transform: translate(-3px, 1px); color: #38bdf8; }
      40% { transform: translate(2px, -1px); color: #fff; }
      60% { transform: translate(-1px, 2px); color: #7dd3fc; }
      80% { transform: translate(1px, -1px); color: #fff; }
      100% { transform: translate(0); color: #fff; }
    }

    .brand-detect {
      background: linear-gradient(135deg, #0ea5e9, #38bdf8, #7dd3fc);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .brand-sub {
      font-family: 'Courier New', monospace;
      font-size: 0.7rem;
      color: rgba(56, 189, 248, 0.35);
      letter-spacing: 3px;
      text-transform: uppercase;
      margin-top: -8px;
    }

    /* Big percentage */
    .big-percent {
      display: flex;
      align-items: baseline;
      gap: 2px;
      margin: 8px 0;
    }

    .percent-number {
      font-family: var(--font-display, 'Inter', sans-serif);
      font-size: 4rem;
      font-weight: 900;
      color: transparent;
      background: linear-gradient(180deg, rgba(255,255,255,0.9) 0%, rgba(56, 189, 248, 0.6) 100%);
      -webkit-background-clip: text;
      background-clip: text;
      line-height: 1;
      letter-spacing: -3px;
    }

    .percent-sign {
      font-family: var(--font-display, 'Inter', sans-serif);
      font-size: 1.5rem;
      font-weight: 700;
      color: rgba(56, 189, 248, 0.5);
    }

    /* Progress */
    .progress-container {
      width: 260px;
    }

    .progress-track {
      width: 100%;
      height: 4px;
      background: rgba(14, 165, 233, 0.1);
      border-radius: 4px;
      overflow: visible;
      position: relative;
    }

    .progress-fill {
      height: 100%;
      background: linear-gradient(90deg, #0369a1, #0ea5e9, #38bdf8);
      border-radius: 4px;
      transition: width 0.15s ease;
      position: relative;
      overflow: hidden;
    }

    .progress-shimmer {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
      animation: shimmer 1.5s ease-in-out infinite;
    }

    @keyframes shimmer {
      0% { transform: translateX(-100%); }
      100% { transform: translateX(100%); }
    }

    .progress-glow {
      position: absolute;
      top: -6px;
      width: 14px;
      height: 14px;
      background: radial-gradient(circle, rgba(56, 189, 248, 0.8) 0%, transparent 70%);
      border-radius: 50%;
      transform: translateX(-50%);
      transition: left 0.15s ease;
      pointer-events: none;
    }

    /* Status */
    .status-row {
      display: flex;
      align-items: center;
      gap: 4px;
      font-family: 'Courier New', monospace;
      font-size: 0.75rem;
      margin-top: 4px;
    }

    .status-bracket { color: rgba(14, 165, 233, 0.3); }
    .status-icon { color: #0ea5e9; font-size: 0.65rem; }

    .status-text {
      color: rgba(56, 189, 248, 0.6);
      letter-spacing: 0.5px;
      min-width: 200px;
      text-align: center;
    }

    .cursor-blink {
      color: #38bdf8;
      animation: blink 0.6s step-end infinite;
    }

    @keyframes blink {
      0%, 100% { opacity: 1; }
      50% { opacity: 0; }
    }

    /* Log lines */
    .log-lines {
      display: flex;
      flex-direction: column;
      gap: 3px;
      margin-top: 8px;
      min-height: 60px;
    }

    .log-line {
      display: flex;
      align-items: center;
      gap: 6px;
      font-family: 'Courier New', monospace;
      font-size: 0.6rem;
      transition: opacity 0.3s ease;
    }

    .log-time {
      color: rgba(14, 165, 233, 0.25);
    }

    .log-ok {
      color: #22c55e;
      font-size: 0.55rem;
    }

    .log-msg {
      color: rgba(148, 163, 184, 0.4);
    }

    /* Bottom bar */
    .bottom-bar {
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      height: 2px;
      display: flex;
      gap: 2px;
    }

    .bar-segment {
      flex: 1;
      background: rgba(14, 165, 233, 0.1);
      animation: segment-light 2.5s ease-in-out infinite;
    }

    @keyframes segment-light {
      0%, 100% { background: rgba(14, 165, 233, 0.08); }
      50% { background: rgba(14, 165, 233, 0.4); }
    }

    /* Top bar */
    .top-bar {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 32px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 24px;
      background: rgba(14, 165, 233, 0.03);
      border-bottom: 1px solid rgba(14, 165, 233, 0.06);
    }

    .top-info {
      font-family: 'Courier New', monospace;
      font-size: 0.6rem;
      color: rgba(56, 189, 248, 0.3);
      letter-spacing: 1px;
    }

    .blink-slow {
      animation: blink-slow 2s ease-in-out infinite;
      color: rgba(34, 197, 94, 0.5);
    }

    @keyframes blink-slow {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.3; }
    }

    @media (max-width: 480px) {
      .brand-name { font-size: 1.6rem; }
      .hex-scanner { width: 110px; height: 110px; }
      .progress-container { width: 200px; }
      .data-node { display: none; }
      .corner { display: none; }
      .big-percent .percent-number { font-size: 3rem; }
      .brand-sub { font-size: 0.6rem; letter-spacing: 2px; }
    }
  `]
})
export class LoadingScreenComponent implements OnInit {
  @Output() loadingComplete = new EventEmitter<void>();

  private isBrowser: boolean;
  fadeOut = false;
  progress = 0;
  scanPosition = 0;
  statusText = 'Inicializando...';
  glitchActive = false;
  segments = Array.from({ length: 40 }, (_, i) => i);
  visibleLogs: { time: string; ok: boolean; msg: string }[] = [];

  particles = Array.from({ length: 20 }, () => ({
    x: Math.random() * 100,
    y: 20 + Math.random() * 60,
    delay: Math.random() * 5,
    duration: 4 + Math.random() * 3,
  }));

  dataNodes = [
    { x: 6, y: 12, delay: 0, label: 'SYS.INIT' },
    { x: 85, y: 10, delay: 0.3, label: 'AI.CORE' },
    { x: 4, y: 35, delay: 0.5, label: 'ENC.256' },
    { x: 90, y: 32, delay: 0.7, label: 'NET.OK' },
    { x: 7, y: 55, delay: 1, label: 'DB.SYNC' },
    { x: 87, y: 55, delay: 1.2, label: 'API.RDY' },
    { x: 5, y: 78, delay: 1.5, label: 'ML.LOAD' },
    { x: 88, y: 80, delay: 1.7, label: 'SCAN.ON' },
    { x: 10, y: 92, delay: 2, label: 'IMG.PROC' },
    { x: 82, y: 93, delay: 2.2, label: 'DIAG.OK' },
  ];

  connectionLines = [
    { x1: 6, y1: 12, x2: 85, y2: 10 },
    { x1: 4, y1: 35, x2: 90, y2: 32 },
    { x1: 7, y1: 55, x2: 87, y2: 55 },
    { x1: 5, y1: 78, x2: 88, y2: 80 },
    { x1: 6, y1: 12, x2: 4, y2: 35 },
    { x1: 85, y1: 10, x2: 90, y2: 32 },
    { x1: 4, y1: 35, x2: 7, y2: 55 },
    { x1: 90, y1: 32, x2: 87, y2: 55 },
    { x1: 7, y1: 55, x2: 5, y2: 78 },
    { x1: 87, y1: 55, x2: 88, y2: 80 },
    { x1: 5, y1: 78, x2: 10, y2: 92 },
    { x1: 88, y1: 80, x2: 82, y2: 93 },
  ];

  private statusMessages = [
    'Inicializando sistema...',
    'Cargando módulos de IA...',
    'Verificando seguridad AES-256...',
    'Conectando red neuronal...',
    'Sincronizando base de datos...',
    'Cargando modelo de detección...',
    'Calibrando algoritmos...',
    'Procesando imágenes de referencia...',
    'Optimizando rendimiento...',
    'Preparando interfaz...',
    'Verificación completa',
    '✓ Sistema listo'
  ];

  private logMessages = [
    { msg: 'core.module loaded', time: '00:01' },
    { msg: 'ai.engine v3.2 initialized', time: '00:02' },
    { msg: 'encryption handshake OK', time: '00:03' },
    { msg: 'neural.net connected [5M params]', time: '00:04' },
    { msg: 'database sync complete', time: '00:05' },
    { msg: 'detection model loaded', time: '00:06' },
    { msg: 'algorithm calibration OK', time: '00:07' },
    { msg: 'image processor ready', time: '00:08' },
    { msg: 'performance optimized', time: '00:09' },
    { msg: 'ui.render complete', time: '00:10' },
    { msg: 'all systems operational ✓', time: '00:11' },
  ];

  private intervalId: any;

  constructor(
    @Inject(PLATFORM_ID) platformId: Object,
    private ngZone: NgZone,
    private cdr: ChangeDetectorRef
  ) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  ngOnInit() {
    if (!this.isBrowser) return;

    // Block scrolling while loading
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    let step = 0;
    const totalSteps = 30;

    // Run interval inside Angular zone to guarantee change detection
    this.intervalId = setInterval(() => {
      step++;
      this.progress = Math.min(Math.round((step / totalSteps) * 100), 100);
      this.scanPosition = Math.min((step / totalSteps) * 98, 98);

      // Status text
      const msgIndex = Math.min(
        Math.floor((step / totalSteps) * this.statusMessages.length),
        this.statusMessages.length - 1
      );
      this.statusText = this.statusMessages[msgIndex];

      // Add log lines
      const logIndex = Math.floor((step / totalSteps) * this.logMessages.length);
      if (logIndex < this.logMessages.length && this.visibleLogs.length < logIndex + 1) {
        this.visibleLogs.unshift({
          time: this.logMessages[logIndex].time,
          ok: true,
          msg: this.logMessages[logIndex].msg
        });
        if (this.visibleLogs.length > 4) this.visibleLogs.pop();
      }

      // Random glitch
      if (Math.random() < 0.1) {
        this.glitchActive = true;
        setTimeout(() => {
          this.glitchActive = false;
          this.cdr.detectChanges();
        }, 120);
      }

      // Force Angular to update the view
      this.cdr.detectChanges();

      if (step >= totalSteps) {
        clearInterval(this.intervalId);
        this.statusText = '✓ Sistema operativo';
        this.cdr.detectChanges();
        setTimeout(() => {
          this.fadeOut = true;
          document.body.style.overflow = '';
          document.documentElement.style.overflow = '';
          this.cdr.detectChanges();
          setTimeout(() => this.loadingComplete.emit(), 800);
        }, 600);
      }
    }, 100);
  }

  ngOnDestroy() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
    if (this.isBrowser) {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    }
  }
}
