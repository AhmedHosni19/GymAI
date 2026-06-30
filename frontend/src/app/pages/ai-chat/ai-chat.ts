import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { ChatMessage } from '../../models/models';

@Component({
  selector: 'app-ai-chat',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="chat-page">
      <div class="chat-header">
        <h1>AI Coach</h1>
        <p>Ask me anything about workouts, nutrition, or fitness goals!</p>
      </div>

      <div class="chat-messages" #chatContainer>
        <div class="welcome" *ngIf="!messages.length">
          <div class="ai-message">
            <strong>🤖 AI Coach:</strong>
            <p>Hi! I'm your AI fitness coach. I can help you with:</p>
            <ul>
              <li>🏋️ Personalized workout plans</li>
              <li>🥗 Meal planning & nutrition advice</li>
              <li>💪 Exercise form & technique tips</li>
              <li>📊 Progress tracking advice</li>
            </ul>
            <p>What would you like help with today?</p>
          </div>
        </div>

        <div *ngFor="let msg of messages">
          <div class="user-message">
            <strong>You:</strong>
            <p>{{ msg.prompt }}</p>
          </div>
          <div class="ai-message">
            <strong>🤖 AI Coach:</strong>
            <p>{{ msg.response }}</p>
            <span class="time" *ngIf="msg.createdAt">{{ msg.createdAt | date:'short' }}</span>
          </div>
        </div>

        <div class="loading" *ngIf="loading">
          <div class="ai-message">
            <strong>🤖 AI Coach:</strong>
            <p>Thinking...</p>
          </div>
        </div>
      </div>

      <div class="chat-input">
        <input 
          type="text" 
          [(ngModel)]="prompt" 
          (keyup.enter)="sendMessage()" 
          placeholder="Ask your AI coach..."
          [disabled]="loading">
        <button (click)="sendMessage()" [disabled]="!prompt.trim() || loading">
          Send
        </button>
      </div>
    </div>
  `,
  styles: [`
    .chat-page { max-width: 800px; margin: 0 auto; padding: 2rem; display: flex; flex-direction: column; height: calc(100vh - 80px); }
    .chat-header { text-align: center; margin-bottom: 1rem; }
    .chat-header h1 { color: #1a1a2e; margin: 0; }
    .chat-header p { color: #666; }
    .chat-messages { flex: 1; overflow-y: auto; padding: 1rem; background: #f8f9fa; border-radius: 12px; margin-bottom: 1rem; }
    .welcome { margin-bottom: 1rem; }
    .user-message { background: #e94560; color: white; padding: 0.8rem 1rem; border-radius: 12px 12px 4px 12px; margin-bottom: 1rem; max-width: 80%; margin-left: auto; }
    .user-message strong { display: block; margin-bottom: 0.3rem; font-size: 0.85rem; opacity: 0.9; }
    .user-message p { margin: 0; }
    .ai-message { background: white; padding: 0.8rem 1rem; border-radius: 12px 12px 12px 4px; margin-bottom: 1rem; max-width: 80%; box-shadow: 0 1px 3px rgba(0,0,0,0.08); }
    .ai-message strong { display: block; margin-bottom: 0.3rem; color: #1a1a2e; }
    .ai-message p { margin: 0; color: #333; line-height: 1.5; white-space: pre-wrap; }
    .ai-message ul { margin: 0.5rem 0; padding-left: 1.5rem; }
    .ai-message ul li { margin-bottom: 0.3rem; }
    .time { font-size: 0.75rem; color: #999; display: block; margin-top: 0.5rem; }
    .loading { opacity: 0.7; }
    .chat-input { display: flex; gap: 0.5rem; }
    .chat-input input { flex: 1; padding: 0.8rem; border: 2px solid #e0e0e0; border-radius: 8px; font-size: 1rem; }
    .chat-input input:focus { outline: none; border-color: #e94560; }
    .chat-input button { background: #e94560; color: white; border: none; padding: 0.8rem 1.5rem; border-radius: 8px; cursor: pointer; font-weight: 600; }
    .chat-input button:disabled { opacity: 0.5; cursor: not-allowed; }
  `]
})
export class AiChatComponent implements OnInit {
  messages: ChatMessage[] = [];
  prompt = '';
  loading = false;
  historyLoaded = false;

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.api.getChatHistory().subscribe({
      next: (h) => {
        this.messages = h;
        this.historyLoaded = true;
      },
      error: () => {
        this.historyLoaded = true;
      }
    });
  }

  sendMessage() {
    if (!this.prompt.trim() || this.loading) return;

    const userPrompt = this.prompt;
    this.prompt = '';
    this.loading = true;

    // Add user message immediately
    this.messages.push({ prompt: userPrompt, response: '', createdAt: new Date().toISOString() });

    this.api.sendChatMessage(userPrompt).subscribe({
      next: (res) => {
        // Update the last message (user's message) with AI response
        this.messages[this.messages.length - 1].response = res.response;
        this.loading = false;
      },
      error: () => {
        // Update with error message
        this.messages[this.messages.length - 1].response = 'Sorry, I encountered an error. Please try again.';
        this.loading = false;
      }
    });
  }
}
