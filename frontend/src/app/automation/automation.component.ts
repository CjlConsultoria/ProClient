import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../core/services/api.service';

@Component({
  selector: 'app-automation',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="automation-page">
      <div class="page-header">
        <div class="page-header__text">
          <h1 class="page-title">Automacoes</h1>
          <p class="page-subtitle">Configure fluxos automaticos</p>
        </div>
        <button (click)="showForm = !showForm" class="btn btn-primary">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
          Nova Automacao
        </button>
      </div>

      <!-- Form Card -->
      <div *ngIf="showForm" class="form-card">
        <div class="form-card__header">
          <h3 class="form-card__title">Nova Automacao</h3>
        </div>
        <div class="form-card__body">
          <form (ngSubmit)="create()">
            <div class="form-grid form-grid--2">
              <div class="form-field">
                <label class="form-label">Nome</label>
                <input class="form-input" [(ngModel)]="form.name" name="name" placeholder="Nome da automacao" required>
              </div>
              <div class="form-field">
                <label class="form-label">Descricao</label>
                <input class="form-input" [(ngModel)]="form.description" name="description" placeholder="Descricao breve">
              </div>
            </div>

            <div class="form-section">
              <h4 class="form-section__title">Trigger</h4>
              <div class="form-field">
                <label class="form-label">Evento</label>
                <select class="form-select" [(ngModel)]="trigger.eventType" name="eventType">
                  <option value="lead.created">Novo Lead</option>
                  <option value="appointment.created">Novo Agendamento</option>
                  <option value="deal.won">Negocio Ganho</option>
                </select>
              </div>
            </div>

            <div class="form-section">
              <h4 class="form-section__title">Condicao (opcional)</h4>
              <div class="form-grid form-grid--3">
                <div class="form-field">
                  <label class="form-label">Campo</label>
                  <input class="form-input" [(ngModel)]="condition.field" name="field" placeholder="Ex: leadScore">
                </div>
                <div class="form-field">
                  <label class="form-label">Operador</label>
                  <select class="form-select" [(ngModel)]="condition.operator" name="operator">
                    <option value="greater_than">Maior que</option>
                    <option value="equals">Igual a</option>
                    <option value="contains">Contem</option>
                  </select>
                </div>
                <div class="form-field">
                  <label class="form-label">Valor</label>
                  <input class="form-input" [(ngModel)]="condition.value" name="value" placeholder="Valor">
                </div>
              </div>
            </div>

            <div class="form-section">
              <h4 class="form-section__title">Acao</h4>
              <div class="form-field">
                <label class="form-label">Tipo</label>
                <select class="form-select" [(ngModel)]="action.actionType" name="actionType">
                  <option value="send_whatsapp">Enviar WhatsApp</option>
                  <option value="send_email">Enviar Email</option>
                </select>
              </div>
            </div>

            <div class="form-actions">
              <button type="button" (click)="showForm = false" class="btn btn-ghost">Cancelar</button>
              <button type="submit" class="btn btn-primary">Criar Automacao</button>
            </div>
          </form>
        </div>
      </div>

      <!-- Automations List -->
      <div class="automation-list">
        <div *ngFor="let auto of automations" class="automation-card">
          <div class="automation-card__left">
            <h3 class="automation-card__name">{{ auto.name }}</h3>
            <p class="automation-card__desc">{{ auto.description }}</p>
            <div class="automation-card__badges">
              <span *ngFor="let t of auto.triggers" class="badge badge--trigger">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <polyline points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
                </svg>
                {{ t.eventType }}
              </span>
              <span *ngFor="let a of auto.actions" class="badge badge--action">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4 20-7z"/>
                </svg>
                {{ a.actionType }}
              </span>
            </div>
          </div>
          <div class="automation-card__right">
            <label class="toggle-switch">
              <input type="checkbox" [checked]="auto.active" (change)="toggle(auto.id)">
              <span class="toggle-switch__track">
                <span class="toggle-switch__thumb"></span>
              </span>
            </label>
            <button (click)="remove(auto.id)" class="btn-delete" title="Excluir">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
              </svg>
            </button>
          </div>
        </div>

        <div *ngIf="automations.length === 0" class="empty-state">
          <div class="empty-state__icon">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
            </svg>
          </div>
          <p class="empty-state__title">Nenhuma automacao criada</p>
          <span class="empty-state__hint">Clique em "+ Nova Automacao" para comecar</span>
        </div>
      </div>
    </div>
  `,
  styles: [`
    /* ── Page Layout ─────────────────────────────────────── */
    .automation-page {
      max-width: 960px;
      margin: 0 auto;
      padding: 32px 24px;
    }

    /* ── Page Header ─────────────────────────────────────── */
    .page-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 32px;
    }

    .page-title {
      font-size: var(--font-size-2xl);
      font-weight: 700;
      color: var(--gray-900);
      margin: 0 0 4px;
      letter-spacing: -0.025em;
    }

    .page-subtitle {
      font-size: var(--font-size-sm);
      color: var(--gray-500);
      margin: 0;
    }

    /* ── Buttons ─────────────────────────────────────────── */
    .btn {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 10px 20px;
      border-radius: var(--radius-md);
      font-size: var(--font-size-sm);
      font-weight: 600;
      cursor: pointer;
      border: none;
      transition: all var(--transition-fast);
      line-height: 1.4;
    }

    .btn-primary {
      background: var(--primary-600);
      color: #fff;
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.06);
    }
    .btn-primary:hover {
      background: var(--primary-700);
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
    }

    .btn-ghost {
      background: #fff;
      color: var(--gray-700);
      border: 1px solid var(--gray-300);
    }
    .btn-ghost:hover {
      background: var(--gray-50);
      border-color: var(--gray-400);
    }

    /* ── Form Card ───────────────────────────────────────── */
    .form-card {
      background: #fff;
      border: 1px solid var(--gray-200);
      border-radius: var(--radius-lg);
      box-shadow: var(--card-shadow);
      margin-bottom: 28px;
      overflow: hidden;
    }

    .form-card__header {
      padding: 20px 28px;
      border-bottom: 1px solid var(--gray-100);
    }

    .form-card__title {
      font-size: var(--font-size-md);
      font-weight: 600;
      color: var(--gray-900);
      margin: 0;
    }

    .form-card__body {
      padding: 28px;
    }

    /* ── Form Elements ───────────────────────────────────── */
    .form-grid {
      display: grid;
      gap: 20px;
    }
    .form-grid--2 { grid-template-columns: repeat(2, 1fr); }
    .form-grid--3 { grid-template-columns: repeat(3, 1fr); }

    .form-section {
      margin-top: 28px;
      padding-top: 28px;
      border-top: 1px solid var(--gray-100);
    }

    .form-section__title {
      font-size: var(--font-size-sm);
      font-weight: 600;
      color: var(--gray-800);
      margin: 0 0 16px;
      letter-spacing: -0.01em;
    }

    .form-field {
      margin-bottom: 16px;
    }

    .form-label {
      display: block;
      margin-bottom: 6px;
      font-size: var(--font-size-xs);
      font-weight: 500;
      color: var(--gray-600);
      text-transform: uppercase;
      letter-spacing: 0.04em;
    }

    .form-input,
    .form-select {
      width: 100%;
      padding: 10px 14px;
      border: 1px solid var(--gray-300);
      border-radius: var(--radius-md);
      font-size: var(--font-size-sm);
      color: var(--gray-900);
      background: #fff;
      outline: none;
      transition: border-color var(--transition-fast), box-shadow var(--transition-fast);
      -webkit-appearance: none;
      appearance: none;
      box-sizing: border-box;
    }

    .form-input::placeholder {
      color: var(--gray-400);
    }

    .form-input:focus,
    .form-select:focus {
      border-color: var(--primary-500);
      box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.12);
    }

    .form-select {
      background-image: url("data:image/svg+xml,%3Csvg width='12' height='8' viewBox='0 0 12 8' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1.5L6 6.5L11 1.5' stroke='%236B7280' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
      background-repeat: no-repeat;
      background-position: right 14px center;
      padding-right: 38px;
      cursor: pointer;
    }

    .form-actions {
      display: flex;
      justify-content: flex-end;
      gap: 12px;
      padding-top: 20px;
      margin-top: 28px;
      border-top: 1px solid var(--gray-100);
    }

    /* ── Automation List ──────────────────────────────────── */
    .automation-list {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .automation-card {
      display: flex;
      justify-content: space-between;
      align-items: center;
      background: #fff;
      border: 1px solid var(--gray-200);
      border-radius: var(--radius-lg);
      padding: 20px 24px;
      transition: box-shadow var(--transition-fast), border-color var(--transition-fast);
    }

    .automation-card:hover {
      box-shadow: var(--card-shadow);
      border-color: var(--gray-300);
    }

    .automation-card__left {
      flex: 1;
      min-width: 0;
    }

    .automation-card__name {
      font-size: var(--font-size-base);
      font-weight: 600;
      color: var(--gray-900);
      margin: 0 0 4px;
    }

    .automation-card__desc {
      font-size: var(--font-size-sm);
      color: var(--gray-500);
      margin: 0 0 12px;
      line-height: 1.5;
    }

    .automation-card__badges {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
    }

    .automation-card__right {
      display: flex;
      align-items: center;
      gap: 12px;
      flex-shrink: 0;
      margin-left: 24px;
    }

    /* ── Badges ───────────────────────────────────────────── */
    .badge {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 4px 10px;
      border-radius: var(--radius-full);
      font-size: var(--font-size-xs);
      font-weight: 500;
      line-height: 1.4;
    }

    .badge--trigger {
      background: var(--info-50);
      color: var(--info-500);
    }

    .badge--action {
      background: var(--danger-50);
      color: var(--danger-600);
    }

    /* ── Toggle Switch (iOS-style) ───────────────────────── */
    .toggle-switch {
      position: relative;
      display: inline-flex;
      align-items: center;
      cursor: pointer;
    }

    .toggle-switch input {
      position: absolute;
      opacity: 0;
      width: 0;
      height: 0;
    }

    .toggle-switch__track {
      position: relative;
      width: 44px;
      height: 24px;
      background: var(--gray-300);
      border-radius: var(--radius-full);
      transition: background var(--transition-fast);
    }

    .toggle-switch__thumb {
      position: absolute;
      top: 2px;
      left: 2px;
      width: 20px;
      height: 20px;
      background: #fff;
      border-radius: 50%;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.15);
      transition: transform var(--transition-fast);
    }

    .toggle-switch input:checked + .toggle-switch__track {
      background: var(--success-500);
    }

    .toggle-switch input:checked + .toggle-switch__track .toggle-switch__thumb {
      transform: translateX(20px);
    }

    /* ── Delete Button ───────────────────────────────────── */
    .btn-delete {
      width: 36px;
      height: 36px;
      border-radius: var(--radius-md);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      border: none;
      cursor: pointer;
      background: transparent;
      color: var(--gray-400);
      transition: all var(--transition-fast);
      flex-shrink: 0;
    }

    .btn-delete:hover {
      background: var(--danger-50);
      color: var(--danger-600);
    }

    /* ── Empty State ─────────────────────────────────────── */
    .empty-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 80px 24px;
      text-align: center;
    }

    .empty-state__icon {
      width: 80px;
      height: 80px;
      border-radius: var(--radius-full);
      background: var(--gray-50);
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--gray-300);
      margin-bottom: 20px;
    }

    .empty-state__title {
      font-size: var(--font-size-base);
      font-weight: 600;
      color: var(--gray-700);
      margin: 0 0 6px;
    }

    .empty-state__hint {
      font-size: var(--font-size-sm);
      color: var(--gray-400);
    }

    /* ── Responsive ──────────────────────────────────────── */
    @media (max-width: 768px) {
      .page-header {
        flex-direction: column;
        align-items: flex-start;
        gap: 16px;
      }

      .form-grid--2,
      .form-grid--3 {
        grid-template-columns: 1fr;
      }

      .automation-card {
        flex-direction: column;
        align-items: flex-start;
        gap: 16px;
      }

      .automation-card__right {
        margin-left: 0;
        align-self: flex-end;
      }
    }
  `]
})
export class AutomationComponent implements OnInit {
  automations: any[] = [];
  showForm = false;
  form = { name: '', description: '' };
  trigger = { eventType: 'lead.created' };
  condition = { field: '', operator: 'greater_than', value: '' };
  action = { actionType: 'send_whatsapp' };

  constructor(private api: ApiService) {}

  ngOnInit(): void { this.load(); }

  load(): void {
    this.api.get<any[]>('/automations').subscribe(res => {
      this.automations = res.data || [];
    });
  }

  create(): void {
    const body = {
      ...this.form,
      active: true,
      triggers: [this.trigger],
      conditions: this.condition.field ? [this.condition] : [],
      actions: [{ ...this.action, sortOrder: 0, config: '{}' }]
    };
    this.api.post('/automations', body).subscribe(() => {
      this.showForm = false;
      this.load();
    });
  }

  toggle(id: string): void {
    this.api.patch(`/automations/${id}/toggle`, {}).subscribe(() => this.load());
  }

  remove(id: string): void {
    this.api.delete(`/automations/${id}`).subscribe(() => this.load());
  }
}
