import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/services/api.service';

@Component({
  selector: 'app-messaging',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="messaging-page">
      <!-- Page Header -->
      <div class="page-header">
        <div class="header-content">
          <div class="header-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
            </svg>
          </div>
          <div>
            <h1 class="page-title">Mensagens</h1>
            <p class="page-subtitle">Historico de mensagens enviadas via WhatsApp e Email</p>
          </div>
        </div>
      </div>

      <!-- Channel Filter Tabs -->
      <div class="filter-bar">
        <div class="channel-tabs">
          <button
            class="tab-btn"
            [class.active]="channel === 'all'"
            (click)="channel = 'all'">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
            </svg>
            <span>Todos</span>
          </button>
          <button
            class="tab-btn"
            [class.active]="channel === 'whatsapp'"
            (click)="channel = 'whatsapp'">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72"/>
            </svg>
            <span>WhatsApp</span>
          </button>
          <button
            class="tab-btn"
            [class.active]="channel === 'email'"
            (click)="channel = 'email'">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
              <polyline points="22,6 12,13 2,6"/>
            </svg>
            <span>Email</span>
          </button>
        </div>
      </div>

      <!-- Messages Table -->
      <div class="messages-table-card" *ngIf="filteredMessages.length > 0">
        <table class="messages-table">
          <thead>
            <tr>
              <th>Destinatario</th>
              <th>Canal</th>
              <th>Status</th>
              <th>Conteudo</th>
              <th>Data</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let msg of filteredMessages">
              <td class="cell-recipient">{{ msg.recipient }}</td>
              <td>
                <span class="channel-badge" [ngClass]="'channel-' + msg.channel?.toLowerCase()">
                  {{ msg.channel }}
                </span>
              </td>
              <td>
                <span class="status-badge" [ngClass]="'status-' + msg.status?.toLowerCase()">
                  {{ msg.status }}
                </span>
              </td>
              <td class="cell-content">{{ msg.content | slice:0:60 }}{{ msg.content?.length > 60 ? '...' : '' }}</td>
              <td class="cell-date">{{ msg.sentAt || msg.createdAt | date:'dd/MM/yyyy HH:mm' }}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Empty State -->
      <div class="empty-state-card" *ngIf="filteredMessages.length === 0">
        <div class="empty-icon-wrapper">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
            <line x1="9" y1="10" x2="15" y2="10"/>
            <line x1="9" y1="14" x2="13" y2="14"/>
          </svg>
        </div>
        <h3 class="empty-title">Sem mensagens ainda</h3>
        <p class="empty-description">As mensagens enviadas pelas automacoes aparecerao aqui.</p>
      </div>

      <!-- Templates Section -->
      <div class="templates-section">
        <div class="templates-header">
          <h2 class="templates-title">Templates</h2>
          <button class="btn-primary" (click)="showTemplateForm = !showTemplateForm">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <line x1="12" y1="5" x2="12" y2="19"/>
              <line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
            <span>{{ showTemplateForm ? 'Cancelar' : 'Novo Template' }}</span>
          </button>
        </div>

        <!-- Template Form -->
        <div class="template-form-card" *ngIf="showTemplateForm">
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Nome</label>
              <input type="text" class="form-input" placeholder="Nome do template" [(ngModel)]="newTemplate.name" />
            </div>
            <div class="form-group">
              <label class="form-label">Canal</label>
              <select class="form-input" [(ngModel)]="newTemplate.channel">
                <option value="WHATSAPP">WhatsApp</option>
                <option value="EMAIL">Email</option>
              </select>
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">Conteudo</label>
            <textarea class="form-input form-textarea" placeholder="Conteudo do template..." [(ngModel)]="newTemplate.content"></textarea>
          </div>
          <div class="form-actions">
            <button class="btn-primary" (click)="createTemplate()" [disabled]="!newTemplate.name || !newTemplate.content">
              Salvar Template
            </button>
          </div>
        </div>

        <!-- Templates List -->
        <div class="templates-list" *ngIf="templates.length > 0">
          <div class="template-card" *ngFor="let tpl of templates">
            <div class="template-info">
              <div class="template-name">{{ tpl.name }}</div>
              <span class="channel-badge" [ngClass]="'channel-' + tpl.channel?.toLowerCase()">
                {{ tpl.channel }}
              </span>
            </div>
            <div class="template-content">{{ tpl.content | slice:0:120 }}{{ tpl.content?.length > 120 ? '...' : '' }}</div>
            <div class="template-footer">
              <span class="template-date">{{ tpl.createdAt | date:'dd/MM/yyyy' }}</span>
              <button class="btn-delete" (click)="deleteTemplate(tpl.id)">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <polyline points="3 6 5 6 21 6"/>
                  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                </svg>
                Excluir
              </button>
            </div>
          </div>
        </div>

        <div class="templates-empty" *ngIf="templates.length === 0 && !showTemplateForm">
          <p>Nenhum template cadastrado.</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .messaging-page {
      max-width: 1200px;
      margin: 0 auto;
    }

    /* -- Page Header -- */
    .page-header {
      margin-bottom: 28px;
    }

    .header-content {
      display: flex;
      align-items: center;
      gap: 16px;
    }

    .header-icon {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 48px;
      height: 48px;
      background: linear-gradient(135deg, var(--primary-500), var(--primary-600));
      border-radius: var(--radius-lg);
      color: #fff;
      flex-shrink: 0;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
    }

    .page-title {
      font-size: var(--font-size-2xl);
      font-weight: 700;
      color: var(--gray-900);
      margin: 0 0 2px 0;
      letter-spacing: -0.025em;
      line-height: 1.2;
    }

    .page-subtitle {
      color: var(--gray-500);
      font-size: var(--font-size-sm);
      margin: 0;
      font-weight: 400;
      line-height: 1.5;
    }

    /* -- Filter Bar -- */
    .filter-bar {
      margin-bottom: 24px;
    }

    .channel-tabs {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 4px;
      background: var(--gray-100);
      border-radius: var(--radius-lg);
    }

    .tab-btn {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 8px 20px;
      border: none;
      background: transparent;
      color: var(--gray-600);
      border-radius: var(--radius-md);
      cursor: pointer;
      font-size: var(--font-size-sm);
      font-weight: 500;
      transition: all var(--transition-fast);
      white-space: nowrap;
      line-height: 1.4;
    }

    .tab-btn:hover {
      color: var(--gray-800);
      background: var(--gray-50);
    }

    .tab-btn.active {
      background: #fff;
      color: var(--primary-600);
      box-shadow: var(--card-shadow);
      font-weight: 600;
    }

    .tab-btn svg {
      flex-shrink: 0;
      opacity: 0.7;
    }

    .tab-btn.active svg {
      opacity: 1;
    }

    /* -- Empty State -- */
    .empty-state-card {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 80px 24px;
      background: #fff;
      border: 1px solid var(--gray-200);
      border-radius: var(--radius-lg);
      box-shadow: var(--card-shadow);
      text-align: center;
    }

    .empty-icon-wrapper {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 80px;
      height: 80px;
      background: var(--gray-50);
      border-radius: var(--radius-full);
      color: var(--gray-400);
      margin-bottom: 20px;
    }

    .empty-title {
      font-size: var(--font-size-md);
      font-weight: 600;
      color: var(--gray-700);
      margin: 0 0 8px 0;
    }

    .empty-description {
      font-size: var(--font-size-sm);
      color: var(--gray-500);
      margin: 0;
      max-width: 340px;
      line-height: 1.6;
    }

    /* -- Messages Table -- */
    .messages-table-card {
      background: #fff;
      border: 1px solid var(--gray-200);
      border-radius: var(--radius-lg);
      box-shadow: var(--card-shadow);
      overflow: hidden;
      margin-bottom: 32px;
    }

    .messages-table {
      width: 100%;
      border-collapse: collapse;
    }

    .messages-table thead th {
      padding: 12px 16px;
      text-align: left;
      font-size: var(--font-size-xs);
      font-weight: 600;
      color: var(--gray-500);
      text-transform: uppercase;
      letter-spacing: 0.05em;
      background: var(--gray-50);
      border-bottom: 1px solid var(--gray-200);
    }

    .messages-table tbody tr {
      border-bottom: 1px solid var(--gray-100);
      transition: background var(--transition-fast);
    }

    .messages-table tbody tr:last-child {
      border-bottom: none;
    }

    .messages-table tbody tr:hover {
      background: var(--gray-50);
    }

    .messages-table tbody td {
      padding: 14px 16px;
      font-size: var(--font-size-sm);
      color: var(--gray-700);
    }

    .cell-recipient {
      font-weight: 500;
      color: var(--gray-900);
    }

    .cell-content {
      color: var(--gray-500);
      max-width: 300px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .cell-date {
      color: var(--gray-400);
      white-space: nowrap;
      font-size: var(--font-size-xs);
    }

    /* -- Badges -- */
    .status-badge {
      display: inline-flex;
      align-items: center;
      padding: 2px 10px;
      border-radius: var(--radius-full);
      font-size: var(--font-size-xs);
      font-weight: 600;
      line-height: 1.6;
    }

    .status-sent {
      background: #dcfce7;
      color: #166534;
    }

    .status-pending {
      background: #fef9c3;
      color: #854d0e;
    }

    .status-failed {
      background: #fee2e2;
      color: #991b1b;
    }

    .status-delivered {
      background: #dbeafe;
      color: #1e40af;
    }

    .status-read {
      background: #e0e7ff;
      color: #3730a3;
    }

    .channel-badge {
      display: inline-flex;
      align-items: center;
      padding: 2px 10px;
      border-radius: var(--radius-full);
      font-size: var(--font-size-xs);
      font-weight: 500;
      line-height: 1.6;
    }

    .channel-whatsapp {
      background: #dcfce7;
      color: #166534;
    }

    .channel-email {
      background: #dbeafe;
      color: #1e40af;
    }

    /* -- Templates Section -- */
    .templates-section {
      margin-top: 40px;
    }

    .templates-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 20px;
    }

    .templates-title {
      font-size: var(--font-size-lg);
      font-weight: 700;
      color: var(--gray-900);
      margin: 0;
    }

    .btn-primary {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 8px 20px;
      background: linear-gradient(135deg, var(--primary-500), var(--primary-600));
      color: #fff;
      border: none;
      border-radius: var(--radius-md);
      font-size: var(--font-size-sm);
      font-weight: 500;
      cursor: pointer;
      transition: all var(--transition-fast);
    }

    .btn-primary:hover {
      opacity: 0.9;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.12);
    }

    .btn-primary:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    /* -- Template Form -- */
    .template-form-card {
      background: #fff;
      border: 1px solid var(--gray-200);
      border-radius: var(--radius-lg);
      box-shadow: var(--card-shadow);
      padding: 24px;
      margin-bottom: 20px;
    }

    .form-row {
      display: grid;
      grid-template-columns: 1fr 200px;
      gap: 16px;
      margin-bottom: 16px;
    }

    .form-group {
      display: flex;
      flex-direction: column;
      gap: 6px;
      margin-bottom: 16px;
    }

    .form-row .form-group {
      margin-bottom: 0;
    }

    .form-label {
      font-size: var(--font-size-sm);
      font-weight: 500;
      color: var(--gray-700);
    }

    .form-input {
      padding: 8px 12px;
      border: 1px solid var(--gray-300);
      border-radius: var(--radius-md);
      font-size: var(--font-size-sm);
      color: var(--gray-900);
      background: #fff;
      transition: border-color var(--transition-fast);
      font-family: inherit;
    }

    .form-input:focus {
      outline: none;
      border-color: var(--primary-500);
      box-shadow: 0 0 0 3px rgba(var(--primary-500-rgb, 99, 102, 241), 0.1);
    }

    .form-textarea {
      min-height: 100px;
      resize: vertical;
    }

    .form-actions {
      display: flex;
      justify-content: flex-end;
    }

    /* -- Templates List -- */
    .templates-list {
      display: grid;
      gap: 12px;
    }

    .template-card {
      background: #fff;
      border: 1px solid var(--gray-200);
      border-radius: var(--radius-lg);
      box-shadow: var(--card-shadow);
      padding: 20px;
    }

    .template-info {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-bottom: 8px;
    }

    .template-name {
      font-size: var(--font-size-sm);
      font-weight: 600;
      color: var(--gray-900);
    }

    .template-content {
      font-size: var(--font-size-sm);
      color: var(--gray-500);
      line-height: 1.6;
      margin-bottom: 12px;
    }

    .template-footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .template-date {
      font-size: var(--font-size-xs);
      color: var(--gray-400);
    }

    .btn-delete {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 6px 12px;
      background: transparent;
      color: var(--gray-400);
      border: 1px solid var(--gray-200);
      border-radius: var(--radius-md);
      font-size: var(--font-size-xs);
      cursor: pointer;
      transition: all var(--transition-fast);
    }

    .btn-delete:hover {
      color: #dc2626;
      border-color: #fecaca;
      background: #fef2f2;
    }

    .templates-empty {
      text-align: center;
      padding: 40px 24px;
      color: var(--gray-400);
      font-size: var(--font-size-sm);
    }

    .templates-empty p {
      margin: 0;
    }
  `]
})
export class MessagingComponent implements OnInit {
  channel = 'all';
  messages: any[] = [];
  templates: any[] = [];
  showTemplateForm = false;
  newTemplate = { name: '', channel: 'WHATSAPP', content: '' };

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.loadMessages();
    this.loadTemplates();
  }

  loadMessages(): void {
    this.api.get<any>('/messaging/messages').subscribe(res => {
      this.messages = res.data?.content || [];
    });
  }

  loadTemplates(): void {
    this.api.get<any[]>('/messaging/templates').subscribe(res => {
      this.templates = res.data || [];
    });
  }

  get filteredMessages(): any[] {
    if (this.channel === 'all') return this.messages;
    return this.messages.filter(m => m.channel.toLowerCase() === this.channel);
  }

  createTemplate(): void {
    if (!this.newTemplate.name || !this.newTemplate.content) return;
    this.api.post('/messaging/templates', this.newTemplate).subscribe(() => {
      this.newTemplate = { name: '', channel: 'WHATSAPP', content: '' };
      this.showTemplateForm = false;
      this.loadTemplates();
    });
  }

  deleteTemplate(id: string): void {
    this.api.delete(`/messaging/templates/${id}`).subscribe(() => this.loadTemplates());
  }
}
