import { Component, OnInit, OnDestroy, ViewChild, ElementRef, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';
import { ChatService } from '../../services/chat.service';
import { I18nService } from '../../services/i18n.service';

interface ChatMessage {
  text: string;
  sender: 'user' | 'bot';
  time: string;
}

@Component({
  selector: 'app-chat-widget',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <!-- Floating Chat Button -->
    <button class="chat-fab" (click)="toggleChat()" [class.open]="isOpen" aria-label="Chat">
      <span class="fab-icon" *ngIf="!isOpen">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
          <circle cx="9" cy="10" r="1" fill="white" stroke="none"/>
          <circle cx="12" cy="10" r="1" fill="white" stroke="none"/>
          <circle cx="15" cy="10" r="1" fill="white" stroke="none"/>
        </svg>
      </span>
      <span class="fab-icon close-icon" *ngIf="isOpen">✕</span>
      <span class="fab-pulse" *ngIf="!isOpen && !hasOpened"></span>
    </button>

    <!-- Chat Window -->
    <div class="chat-window" [class.open]="isOpen">
      <!-- Header -->
      <div class="chat-header">
        <div class="chat-header-info">
          <div class="chat-avatar">
            <span>🤖</span>
            <span class="status-dot"></span>
          </div>
          <div>
            <strong>{{ i18n.t('chat.botName') }}</strong>
            <span class="chat-status">{{ i18n.t('chat.status') }}</span>
          </div>
        </div>
        <button class="chat-close" (click)="closeChat()" aria-label="Cerrar chat">✕</button>
      </div>

      <!-- Messages -->
      <div class="chat-messages" #messagesContainer>
        <div *ngFor="let msg of messages"
             class="chat-bubble"
             [class.user]="msg.sender === 'user'"
             [class.bot]="msg.sender === 'bot'">
          <div class="bubble-content">{{ msg.text }}</div>
          <span class="bubble-time">{{ msg.time }}</span>
        </div>

        <!-- Typing Indicator -->
        <div class="chat-bubble bot typing-bubble" *ngIf="isTyping">
          <div class="typing-indicator">
            <span></span><span></span><span></span>
          </div>
        </div>
      </div>

      <!-- Quick Replies -->
      <div class="quick-replies" *ngIf="showQuickReplies && !isTyping">
        <button *ngFor="let chip of i18n.ta('chat.quickReplies')"
                class="quick-chip"
                (click)="sendQuickReply(chip)">
          {{ chip }}
        </button>
      </div>

      <!-- Input -->
      <div class="chat-input-bar">
        <input type="text"
               [(ngModel)]="userInput"
               (keyup.enter)="sendMessage()"
               [placeholder]="i18n.t('chat.placeholder')"
               [disabled]="isTyping"
               #chatInput />
        <button class="send-btn" (click)="sendMessage()" [disabled]="!userInput.trim() || isTyping">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/>
          </svg>
        </button>
      </div>
    </div>
  `,
  styles: [`
    /* ===== Floating Button ===== */
    .chat-fab {
      position: fixed;
      bottom: 28px;
      right: 28px;
      width: 60px;
      height: 60px;
      border-radius: 50%;
      background: linear-gradient(135deg, #0ea5e9, #33C3F0);
      border: none;
      cursor: pointer;
      box-shadow: 0 6px 24px rgba(14, 165, 233, 0.4);
      z-index: 10000;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    }
    .chat-fab:hover {
      transform: scale(1.08);
      box-shadow: 0 8px 30px rgba(14, 165, 233, 0.55);
    }
    .chat-fab.open {
      background: #1e293b;
      box-shadow: 0 4px 16px rgba(0,0,0,0.3);
    }
    .fab-icon {
      font-size: 26px;
      line-height: 1;
      transition: transform 0.3s;
    }
    .close-icon {
      font-size: 22px;
      color: white;
    }
    .fab-pulse {
      position: absolute;
      inset: -4px;
      border-radius: 50%;
      border: 2px solid #0ea5e9;
      animation: fabPulse 2s infinite;
    }
    @keyframes fabPulse {
      0% { transform: scale(1); opacity: 0.7; }
      100% { transform: scale(1.5); opacity: 0; }
    }

    /* ===== Chat Window ===== */
    .chat-window {
      position: fixed;
      bottom: 100px;
      right: 28px;
      width: 380px;
      max-height: 520px;
      background: #ffffff;
      border-radius: 20px;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.18), 0 0 0 1px rgba(0,0,0,0.04);
      z-index: 9999;
      display: flex;
      flex-direction: column;
      overflow: hidden;
      transform: scale(0.5) translateY(40px);
      opacity: 0;
      pointer-events: none;
      transition: all 0.35s cubic-bezier(0.4, 0, 0.2, 1);
      transform-origin: bottom right;
    }
    .chat-window.open {
      transform: scale(1) translateY(0);
      opacity: 1;
      pointer-events: auto;
    }

    /* ===== Header ===== */
    .chat-header {
      background: linear-gradient(135deg, #0c4a6e, #0284c7);
      padding: 16px 18px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      color: white;
    }
    .chat-header-info {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .chat-avatar {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background: rgba(255,255,255,0.15);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 20px;
      position: relative;
    }
    .status-dot {
      position: absolute;
      bottom: 0;
      right: 0;
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: #22c55e;
      border: 2px solid #0284c7;
    }
    .chat-header strong {
      display: block;
      font-size: 14px;
    }
    .chat-status {
      font-size: 12px;
      opacity: 0.8;
    }
    .chat-close {
      background: rgba(255,255,255,0.15);
      border: none;
      color: white;
      width: 32px;
      height: 32px;
      border-radius: 50%;
      cursor: pointer;
      font-size: 16px;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background 0.2s;
    }
    .chat-close:hover {
      background: rgba(255,255,255,0.25);
    }

    /* ===== Messages ===== */
    .chat-messages {
      flex: 1;
      overflow-y: auto;
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 10px;
      max-height: 300px;
      min-height: 200px;
      background: #f8fafc;
    }
    .chat-messages::-webkit-scrollbar { width: 4px; }
    .chat-messages::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 4px; }

    .chat-bubble {
      max-width: 82%;
      animation: bubbleIn 0.3s ease-out;
    }
    .chat-bubble.user {
      align-self: flex-end;
    }
    .chat-bubble.bot {
      align-self: flex-start;
    }
    .bubble-content {
      padding: 10px 14px;
      border-radius: 16px;
      font-size: 13.5px;
      line-height: 1.5;
      word-wrap: break-word;
    }
    .user .bubble-content {
      background: linear-gradient(135deg, #0ea5e9, #0284c7);
      color: white;
      border-bottom-right-radius: 4px;
    }
    .bot .bubble-content {
      background: white;
      color: #1e293b;
      border-bottom-left-radius: 4px;
      box-shadow: 0 1px 3px rgba(0,0,0,0.06);
    }
    .bubble-time {
      font-size: 10px;
      color: #94a3b8;
      margin-top: 4px;
      display: block;
    }
    .user .bubble-time { text-align: right; }
    .bot .bubble-time { text-align: left; }

    @keyframes bubbleIn {
      from { opacity: 0; transform: translateY(10px) scale(0.95); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }

    /* ===== Typing Indicator ===== */
    .typing-bubble .typing-indicator {
      display: flex;
      align-items: center;
      gap: 4px;
      padding: 10px 16px;
      background: white;
      border-radius: 16px;
      border-bottom-left-radius: 4px;
      box-shadow: 0 1px 3px rgba(0,0,0,0.06);
    }
    .typing-indicator span {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: #94a3b8;
      animation: typingDot 1.4s infinite;
    }
    .typing-indicator span:nth-child(2) { animation-delay: 0.2s; }
    .typing-indicator span:nth-child(3) { animation-delay: 0.4s; }
    @keyframes typingDot {
      0%, 60%, 100% { transform: translateY(0); opacity: 0.4; }
      30% { transform: translateY(-6px); opacity: 1; }
    }

    /* ===== Quick Replies ===== */
    .quick-replies {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      padding: 8px 16px 4px;
      background: #f8fafc;
      border-top: 1px solid #f1f5f9;
    }
    .quick-chip {
      padding: 6px 14px;
      border-radius: 20px;
      border: 1px solid #e2e8f0;
      background: white;
      color: #0284c7;
      font-size: 12px;
      cursor: pointer;
      transition: all 0.2s;
      white-space: nowrap;
    }
    .quick-chip:hover {
      background: #0ea5e9;
      color: white;
      border-color: #0ea5e9;
      transform: translateY(-1px);
    }

    /* ===== Input Bar ===== */
    .chat-input-bar {
      display: flex;
      align-items: center;
      padding: 10px 12px;
      gap: 8px;
      border-top: 1px solid #e2e8f0;
      background: white;
    }
    .chat-input-bar input {
      flex: 1;
      border: 1px solid #e2e8f0;
      border-radius: 24px;
      padding: 10px 16px;
      font-size: 13px;
      outline: none;
      transition: border-color 0.2s;
      background: #f8fafc;
    }
    .chat-input-bar input:focus {
      border-color: #0ea5e9;
      background: white;
    }
    .send-btn {
      width: 38px;
      height: 38px;
      border-radius: 50%;
      border: none;
      background: linear-gradient(135deg, #0ea5e9, #0284c7);
      color: white;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.2s;
      flex-shrink: 0;
    }
    .send-btn:hover:not(:disabled) {
      transform: scale(1.08);
      box-shadow: 0 4px 12px rgba(14, 165, 233, 0.4);
    }
    .send-btn:disabled {
      opacity: 0.4;
      cursor: default;
    }

    /* ===== Responsive ===== */
    @media (max-width: 480px) {
      .chat-window {
        right: 0;
        bottom: 0;
        width: 100%;
        max-height: 100vh;
        border-radius: 0;
      }
      .chat-fab {
        bottom: 16px;
        right: 16px;
      }
    }

    /* ===== Dark Mode ===== */
    :host-context(html.dark) .chat-window { background: #1e293b; }
    :host-context(html.dark) .chat-messages { background: #0f172a; }
    :host-context(html.dark) .bot .bubble-content { background: #334155; color: #e2e8f0; }
    :host-context(html.dark) .chat-input-bar { background: #1e293b; border-color: #334155; }
    :host-context(html.dark) .chat-input-bar input { background: #0f172a; border-color: #334155; color: #e2e8f0; }
    :host-context(html.dark) .quick-replies { background: #0f172a; border-color: #334155; }
    :host-context(html.dark) .quick-chip { background: #334155; color: #38bdf8; border-color: #475569; }
    :host-context(html.dark) .quick-chip:hover { background: #0ea5e9; color: white; }
    :host-context(html.dark) .typing-indicator span { background: #64748b; }
    :host-context(html.dark) .typing-bubble .typing-indicator { background: #334155; }
  `]
})
export class ChatWidgetComponent implements OnInit, OnDestroy {
  @ViewChild('messagesContainer') messagesContainer!: ElementRef;

  isOpen = false;
  hasOpened = false;
  isTyping = false;
  showQuickReplies = true;
  userInput = '';
  messages: ChatMessage[] = [];
  private isBrowser: boolean;
  private sub!: Subscription;

  constructor(
    public chatService: ChatService,
    public i18n: I18nService,
    @Inject(PLATFORM_ID) platformId: Object
  ) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  ngOnInit() {
    this.sub = this.chatService.isOpen$.subscribe(open => {
      this.isOpen = open;
      if (open && !this.hasOpened) {
        this.hasOpened = true;
        this.addBotMessage(this.i18n.t('chat.greeting'));
      }
    });
  }

  ngOnDestroy() {
    this.sub?.unsubscribe();
  }

  toggleChat() {
    this.chatService.toggle();
  }

  closeChat() {
    this.chatService.close();
  }

  sendMessage() {
    const text = this.userInput.trim();
    if (!text) return;

    this.addUserMessage(text);
    this.userInput = '';
    this.showQuickReplies = false;
    this.generateBotReply(text);
  }

  sendQuickReply(chip: string) {
    this.addUserMessage(chip);
    this.showQuickReplies = false;
    this.generateBotReply(chip);
  }

  private addUserMessage(text: string) {
    this.messages.push({ text, sender: 'user', time: this.getTime() });
    this.scrollToBottom();
  }

  private addBotMessage(text: string) {
    this.messages.push({ text, sender: 'bot', time: this.getTime() });
    this.scrollToBottom();
  }

  private generateBotReply(userText: string) {
    this.isTyping = true;
    this.scrollToBottom();

    const delay = 1000 + Math.random() * 1000;
    setTimeout(() => {
      this.isTyping = false;
      const response = this.matchResponse(userText);
      this.addBotMessage(response);

      // Show quick replies again after a reply
      setTimeout(() => {
        this.showQuickReplies = true;
        this.scrollToBottom();
      }, 400);
    }, delay);
  }

  private matchResponse(input: string): string {
    const text = input.toLowerCase();
    const responses: any = this.i18n.t('chat.responses');

    // keyword matching
    if (this.hasAny(text, ['precio', 'costo', 'cost', 'price', 'plan', 'pagar', 'pay', 'cuanto', 'cuánto', 'how much'])) {
      return responses.pricing;
    }
    if (this.hasAny(text, ['privac', 'segur', 'datos', 'privacy', 'security', 'data', 'encript', 'encrypt'])) {
      return responses.privacy;
    }
    if (this.hasAny(text, ['cómo funciona', 'como funciona', 'how does it work', 'how it works', 'función', 'funcion'])) {
      return responses.howItWorks;
    }
    if (this.hasAny(text, ['precis', 'exact', 'accura', 'confiab', 'reliable', 'porcentaje', 'percentage'])) {
      return responses.accuracy;
    }
    if (this.hasAny(text, ['descargar', 'download', 'instalar', 'install', 'app store', 'play store', 'disponible'])) {
      return responses.download;
    }
    if (this.hasAny(text, ['agente', 'agent', 'humano', 'human', 'persona', 'person', 'hablar con', 'talk to'])) {
      return responses.agent;
    }
    if (this.hasAny(text, ['hola', 'hello', 'hi', 'hey', 'buenas', 'buenos', 'saludos'])) {
      return responses.greeting;
    }
    if (this.hasAny(text, ['gracias', 'thanks', 'thank', 'genial', 'great', 'perfecto', 'perfect'])) {
      return responses.thanks;
    }
    if (this.hasAny(text, ['cancel', 'reembolso', 'refund', 'devol'])) {
      return responses.cancel;
    }

    return responses.fallback;
  }

  private hasAny(text: string, keywords: string[]): boolean {
    return keywords.some(k => text.includes(k));
  }

  private getTime(): string {
    if (!this.isBrowser) return '';
    const now = new Date();
    return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }

  private scrollToBottom() {
    setTimeout(() => {
      if (this.messagesContainer?.nativeElement) {
        const el = this.messagesContainer.nativeElement;
        el.scrollTop = el.scrollHeight;
      }
    }, 50);
  }
}
