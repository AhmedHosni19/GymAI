import { Component, OnInit, ViewChild, ElementRef, AfterViewChecked, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { ChatMessage } from '../../models/models';

@Component({
  selector: 'app-ai-chat',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="chat-container">
      <!-- Header -->
      <div class="chat-header">
        <div class="header-content">
          <div class="header-avatar">
            <span class="avatar-icon">🤖</span>
          </div>
          <div class="header-info">
            <h1>AI Fitness Coach</h1>
            <span class="status">
              <span class="status-dot"></span>
              Online
            </span>
          </div>
          <button class="clear-btn" (click)="clearChat()" title="Clear chat">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/>
            </svg>
          </button>
        </div>
      </div>

      <!-- Messages -->
      <div class="messages-container" #scrollContainer>
        <!-- Welcome Message -->
        <div class="welcome-section" *ngIf="!messages.length && !loading">
          <div class="welcome-card">
            <div class="welcome-icon">💪</div>
            <h2>Welcome to AI Coach!</h2>
            <p>Your personal fitness assistant. Ask me anything!</p>
            <div class="suggestion-chips">
              <button class="chip" (click)="setPrompt('Create a workout plan for beginners')">
                🏋️ Workout plan
              </button>
              <button class="chip" (click)="setPrompt('What should I eat before a workout?')">
                🥗 Pre-workout meal
              </button>
              <button class="chip" (click)="setPrompt('How many calories should I eat daily?')">
                📊 Calorie guide
              </button>
              <button class="chip" (click)="setPrompt('Best exercises for chest?')">
                💪 Chest exercises
              </button>
            </div>
          </div>
        </div>

        <!-- Chat Messages -->
        <div class="message-group" *ngFor="let msg of messages; let i = index">
          <!-- User Message -->
          <div class="message user-message">
            <div class="message-content">
              <p>{{ msg.prompt }}</p>
            </div>
            <div class="message-time" *ngIf="msg.createdAt">{{ msg.createdAt | date:'h:mm a' }}</div>
          </div>

          <!-- AI Response -->
          <div class="message ai-message" *ngIf="msg.response">
            <div class="message-avatar">🤖</div>
            <div class="message-body">
              <div class="message-content" [innerHTML]="formatResponse(msg.response)"></div>
              <div class="message-time" *ngIf="msg.createdAt">{{ msg.createdAt | date:'h:mm a' }}</div>
            </div>
          </div>
        </div>

        <!-- Typing Indicator -->
        <div class="message ai-message typing-indicator" *ngIf="loading">
          <div class="message-avatar">🤖</div>
          <div class="message-body">
            <div class="typing-dots">
              <span class="dot"></span>
              <span class="dot"></span>
              <span class="dot"></span>
            </div>
          </div>
        </div>
      </div>

      <!-- Input Area -->
      <div class="input-container">
        <div class="input-wrapper">
          <input
            type="text"
            [(ngModel)]="prompt"
            (keyup.enter)="sendMessage()"
            placeholder="Ask your AI coach anything..."
            [disabled]="loading"
            class="message-input"
            #messageInput>
          <button
            class="send-btn"
            (click)="sendMessage()"
            [disabled]="!prompt.trim() || loading">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    :host {
      display: block;
      height: calc(100vh - 64px);
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    }

    .chat-container {
      display: flex;
      flex-direction: column;
      height: 100%;
      max-width: 900px;
      margin: 0 auto;
      background: #f0f2f5;
      box-shadow: 0 0 40px rgba(0,0,0,0.1);
    }

    /* Header */
    .chat-header {
      background: white;
      border-bottom: 1px solid #e8e8e8;
      padding: 0 1.5rem;
      flex-shrink: 0;
    }

    .header-content {
      display: flex;
      align-items: center;
      gap: 1rem;
      height: 70px;
    }

    .header-avatar {
      width: 45px;
      height: 45px;
      background: linear-gradient(135deg, #667eea, #764ba2);
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .avatar-icon {
      font-size: 1.5rem;
    }

    .header-info {
      flex: 1;
    }

    .header-info h1 {
      margin: 0;
      font-size: 1.1rem;
      font-weight: 600;
      color: #1a1a2e;
    }

    .status {
      display: flex;
      align-items: center;
      gap: 0.4rem;
      font-size: 0.8rem;
      color: #52c41a;
    }

    .status-dot {
      width: 8px;
      height: 8px;
      background: #52c41a;
      border-radius: 50%;
      animation: pulse 2s infinite;
    }

    @keyframes pulse {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.5; }
    }

    .clear-btn {
      background: none;
      border: none;
      color: #999;
      cursor: pointer;
      padding: 8px;
      border-radius: 8px;
      transition: all 0.2s;
    }

    .clear-btn:hover {
      background: #f5f5f5;
      color: #e94560;
    }

    /* Messages Container */
    .messages-container {
      flex: 1;
      overflow-y: auto;
      padding: 1.5rem;
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
      scroll-behavior: smooth;
    }

    .messages-container::-webkit-scrollbar {
      width: 6px;
    }

    .messages-container::-webkit-scrollbar-track {
      background: transparent;
    }

    .messages-container::-webkit-scrollbar-thumb {
      background: #d0d0d0;
      border-radius: 3px;
    }

    /* Welcome Section */
    .welcome-section {
      display: flex;
      justify-content: center;
      padding: 2rem 0;
    }

    .welcome-card {
      text-align: center;
      max-width: 500px;
    }

    .welcome-icon {
      font-size: 4rem;
      margin-bottom: 1rem;
      animation: bounce 2s infinite;
    }

    @keyframes bounce {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-10px); }
    }

    .welcome-card h2 {
      color: #1a1a2e;
      margin: 0 0 0.5rem;
      font-size: 1.5rem;
    }

    .welcome-card p {
      color: #666;
      margin: 0 0 1.5rem;
    }

    .suggestion-chips {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      justify-content: center;
    }

    .chip {
      background: white;
      border: 1px solid #e0e0e0;
      padding: 0.6rem 1rem;
      border-radius: 20px;
      cursor: pointer;
      font-size: 0.85rem;
      color: #333;
      transition: all 0.2s;
      box-shadow: 0 1px 3px rgba(0,0,0,0.05);
    }

    .chip:hover {
      border-color: #667eea;
      color: #667eea;
      box-shadow: 0 2px 8px rgba(102,126,234,0.2);
      transform: translateY(-1px);
    }

    /* Messages */
    .message-group {
      display: flex;
      flex-direction: column;
      gap: 0.3rem;
    }

    .message {
      display: flex;
      gap: 0.8rem;
      max-width: 85%;
      animation: fadeIn 0.3s ease;
    }

    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(10px); }
      to { opacity: 1; transform: translateY(0); }
    }

    .user-message {
      align-self: flex-end;
      flex-direction: row-reverse;
    }

    .ai-message {
      align-self: flex-start;
    }

    .message-avatar {
      width: 35px;
      height: 35px;
      background: linear-gradient(135deg, #667eea, #764ba2);
      border-radius: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.1rem;
      flex-shrink: 0;
    }

    .message-body {
      display: flex;
      flex-direction: column;
      gap: 0.3rem;
    }

    .message-content {
      padding: 0.8rem 1rem;
      border-radius: 16px;
      line-height: 1.5;
      font-size: 0.95rem;
    }

    .user-message .message-content {
      background: linear-gradient(135deg, #667eea, #764ba2);
      color: white;
      border-bottom-right-radius: 4px;
    }

    .ai-message .message-content {
      background: white;
      color: #333;
      border-bottom-left-radius: 4px;
      box-shadow: 0 1px 3px rgba(0,0,0,0.08);
    }

    .message-content p {
      margin: 0;
    }

    .message-content ul, .message-content ol {
      margin: 0.5rem 0;
      padding-left: 1.5rem;
    }

    .message-content li {
      margin-bottom: 0.3rem;
    }

    .message-content strong {
      font-weight: 600;
    }

    .message-time {
      font-size: 0.7rem;
      color: #999;
      padding: 0 0.5rem;
    }

    .user-message .message-time {
      text-align: right;
    }

    /* Typing Indicator */
    .typing-indicator {
      opacity: 0.8;
    }

    .typing-dots {
      display: flex;
      gap: 4px;
      padding: 0.5rem 0;
    }

    .dot {
      width: 8px;
      height: 8px;
      background: #667eea;
      border-radius: 50%;
      animation: typing 1.4s infinite;
    }

    .dot:nth-child(2) { animation-delay: 0.2s; }
    .dot:nth-child(3) { animation-delay: 0.4s; }

    @keyframes typing {
      0%, 60%, 100% { transform: translateY(0); opacity: 0.4; }
      30% { transform: translateY(-8px); opacity: 1; }
    }

    /* Input Area */
    .input-container {
      background: white;
      border-top: 1px solid #e8e8e8;
      padding: 1rem 1.5rem;
      flex-shrink: 0;
    }

    .input-wrapper {
      display: flex;
      gap: 0.5rem;
      background: #f0f2f5;
      border-radius: 12px;
      padding: 0.3rem;
      border: 2px solid transparent;
      transition: border-color 0.2s;
    }

    .input-wrapper:focus-within {
      border-color: #667eea;
      background: white;
    }

    .message-input {
      flex: 1;
      border: none;
      background: transparent;
      padding: 0.7rem 1rem;
      font-size: 0.95rem;
      outline: none;
      color: #333;
    }

    .message-input::placeholder {
      color: #999;
    }

    .send-btn {
      background: linear-gradient(135deg, #667eea, #764ba2);
      border: none;
      color: white;
      width: 42px;
      height: 42px;
      border-radius: 10px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.2s;
      flex-shrink: 0;
    }

    .send-btn:hover:not(:disabled) {
      transform: scale(1.05);
      box-shadow: 0 4px 12px rgba(102,126,234,0.4);
    }

    .send-btn:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    /* Responsive */
    @media (max-width: 768px) {
      :host {
        height: calc(100vh - 56px);
      }
      
      .chat-container {
        border-radius: 0;
      }
      
      .message {
        max-width: 90%;
      }
    }
  `]
})
export class AiChatComponent implements OnInit, AfterViewChecked {
  @ViewChild('scrollContainer') private scrollContainer!: ElementRef;
  @ViewChild('messageInput') private messageInput!: ElementRef;

  messages: ChatMessage[] = [];
  prompt = '';
  loading = false;
  private shouldScroll = false;

  constructor(private api: ApiService, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.loadHistory();
  }

  ngAfterViewChecked() {
    if (this.shouldScroll) {
      this.scrollToBottom();
      this.shouldScroll = false;
    }
  }

  private loadHistory() {
    this.api.getChatHistory().subscribe({
      next: (h) => {
        this.messages = h;
        this.shouldScroll = true;
        this.cdr.detectChanges();
      },
      error: () => {
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  setPrompt(text: string) {
    this.prompt = text;
    this.messageInput?.nativeElement?.focus();
  }

  sendMessage() {
    if (!this.prompt.trim() || this.loading) return;

    const userPrompt = this.prompt;
    this.prompt = '';
    this.loading = true;
    this.shouldScroll = true;

    // Add user message immediately
    this.messages.push({ prompt: userPrompt, response: '', createdAt: new Date().toISOString() });

    this.api.sendChatMessage(userPrompt).subscribe({
      next: (res) => {
        const lastIndex = this.messages.length - 1;
        this.messages[lastIndex] = { ...this.messages[lastIndex], response: res.response };
        this.loading = false;
        this.shouldScroll = true;
        this.cdr.detectChanges();
      },
      error: (err) => {
        const errorMsg = err.status === 0 
          ? '⚠️ Cannot connect to server. Make sure the backend is running.'
          : err.status === 401
            ? '⚠️ Session expired. Please log in again.'
            : err.status === 500
              ? '⚠️ Server error. The AI service may not be configured correctly.'
              : `⚠️ Error (${err.status}): ${err.statusText || 'Request failed'}`;
        const lastIndex = this.messages.length - 1;
        this.messages[lastIndex] = { ...this.messages[lastIndex], response: errorMsg };
        this.loading = false;
        this.shouldScroll = true;
        this.cdr.detectChanges();
      }
    });
  }

  clearChat() {
    this.messages = [];
    this.shouldScroll = true;
  }

  formatResponse(text: string): string {
    if (!text) return '';
    
    // Convert markdown-style formatting to HTML
    let html = text
      // Bold
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      // Italic
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      // Newlines to <br>
      .replace(/\n/g, '<br>')
      // Bullet points
      .replace(/^[-•]\s/gm, '• ')
      // Numbered lists
      .replace(/^(\d+)\.\s/gm, '<strong>$1.</strong> ');
    
    return html;
  }

  private scrollToBottom(): void {
    try {
      this.scrollContainer.nativeElement.scrollTop = 
        this.scrollContainer.nativeElement.scrollHeight;
    } catch(err) { }
  }
}