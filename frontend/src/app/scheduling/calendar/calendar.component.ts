import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/services/api.service';

@Component({
  selector: 'app-calendar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page">
      <!-- Page Header -->
      <div class="page-header">
        <div class="page-header__text">
          <h1 class="page-header__title">Agendamentos</h1>
          <p class="page-header__subtitle">Gerencie seus agendamentos e compromissos</p>
        </div>
        <button (click)="showForm = !showForm" class="btn-primary">
          <svg class="btn-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
            <path d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z"/>
          </svg>
          Novo Agendamento
        </button>
      </div>

      <!-- Form Card -->
      <div *ngIf="showForm" class="form-card">
        <div class="form-card__header">
          <h3 class="form-card__title">Novo Agendamento</h3>
          <p class="form-card__description">Preencha os dados para criar um novo agendamento</p>
        </div>
        <form (ngSubmit)="create()">
          <div class="form-row">
            <div class="form-group">
              <label class="form-label" for="customerId">Cliente</label>
              <input
                id="customerId"
                [(ngModel)]="form.customerId"
                name="customerId"
                placeholder="ID do Cliente"
                class="form-input"
                required
              >
            </div>
            <div class="form-group">
              <label class="form-label" for="serviceId">Serviço</label>
              <input
                id="serviceId"
                [(ngModel)]="form.serviceId"
                name="serviceId"
                placeholder="ID do Serviço"
                class="form-input"
                required
              >
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label" for="startAt">Data e Hora</label>
              <input
                id="startAt"
                [(ngModel)]="form.startAt"
                name="startAt"
                type="datetime-local"
                class="form-input"
                required
              >
            </div>
            <div class="form-group">
              <label class="form-label" for="notes">Notas</label>
              <input
                id="notes"
                [(ngModel)]="form.notes"
                name="notes"
                placeholder="Observações adicionais"
                class="form-input"
              >
            </div>
          </div>
          <div class="form-actions">
            <button type="button" (click)="showForm = false" class="btn-secondary">Cancelar</button>
            <button type="submit" class="btn-primary">
              <svg class="btn-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
              </svg>
              Agendar
            </button>
          </div>
        </form>
      </div>

      <!-- Appointments List -->
      <div class="appointments-list">
        <div
          *ngFor="let apt of appointments"
          class="appointment-card"
          [ngClass]="'appointment-card--' + apt.status.toLowerCase()"
        >
          <div class="appointment-card__time">
            <strong class="appointment-card__hour">{{ apt.startAt | date:'HH:mm' }}</strong>
            <span class="appointment-card__date">{{ apt.startAt | date:'dd/MM' }}</span>
          </div>
          <div class="appointment-card__divider"></div>
          <div class="appointment-card__info">
            <h4 class="appointment-card__service">{{ apt.serviceName || 'Serviço' }}</h4>
            <p class="appointment-card__customer">
              <svg class="info-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                <path fill-rule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clip-rule="evenodd"/>
              </svg>
              {{ apt.customerName || 'Cliente' }}
            </p>
          </div>
          <div class="appointment-card__actions">
            <span
              class="status-badge"
              [ngClass]="'status-badge--' + apt.status.toLowerCase()"
            >
              {{ apt.status }}
            </span>
          </div>
        </div>

        <!-- Empty State -->
        <div *ngIf="appointments.length === 0" class="empty-state">
          <svg class="empty-state__icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5"/>
          </svg>
          <h3 class="empty-state__title">Nenhum agendamento encontrado</h3>
          <p class="empty-state__text">Comece criando um novo agendamento clicando no botão acima.</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    /* ===== Page Layout ===== */
    .page {
      max-width: 960px;
      margin: 0 auto;
    }

    /* ===== Page Header ===== */
    .page-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 32px;
    }

    .page-header__title {
      font-size: var(--font-size-2xl, 1.75rem);
      font-weight: 700;
      color: var(--gray-900, #111827);
      margin: 0 0 4px;
      letter-spacing: -0.025em;
    }

    .page-header__subtitle {
      font-size: var(--font-size-sm, 0.875rem);
      color: var(--gray-500, #6b7280);
      margin: 0;
    }

    /* ===== Buttons ===== */
    .btn-primary {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 10px 20px;
      background: var(--primary-600, #4f46e5);
      color: #fff;
      border: none;
      border-radius: var(--radius-md, 8px);
      font-size: var(--font-size-sm, 0.875rem);
      font-weight: 600;
      cursor: pointer;
      transition: var(--transition-fast, all 0.15s ease);
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
    }

    .btn-primary:hover {
      background: var(--primary-700, #4338ca);
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
      transform: translateY(-1px);
    }

    .btn-primary:active {
      transform: translateY(0);
    }

    .btn-secondary {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 10px 20px;
      background: var(--gray-50, #f9fafb);
      color: var(--gray-700, #374151);
      border: 1px solid var(--gray-200, #e5e7eb);
      border-radius: var(--radius-md, 8px);
      font-size: var(--font-size-sm, 0.875rem);
      font-weight: 600;
      cursor: pointer;
      transition: var(--transition-fast, all 0.15s ease);
    }

    .btn-secondary:hover {
      background: var(--gray-100, #f3f4f6);
      border-color: var(--gray-300, #d1d5db);
    }

    .btn-icon {
      width: 16px;
      height: 16px;
      flex-shrink: 0;
    }

    /* ===== Form Card ===== */
    .form-card {
      background: #fff;
      padding: 28px;
      border-radius: var(--radius-lg, 12px);
      margin-bottom: 28px;
      box-shadow: var(--card-shadow, 0 1px 3px rgba(0, 0, 0, 0.08), 0 1px 2px rgba(0, 0, 0, 0.06));
      border: 1px solid var(--gray-100, #f3f4f6);
      animation: slideDown 0.2s ease-out;
    }

    @keyframes slideDown {
      from {
        opacity: 0;
        transform: translateY(-8px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .form-card__header {
      margin-bottom: 24px;
      padding-bottom: 16px;
      border-bottom: 1px solid var(--gray-100, #f3f4f6);
    }

    .form-card__title {
      font-size: var(--font-size-lg, 1.125rem);
      font-weight: 700;
      color: var(--gray-900, #111827);
      margin: 0 0 4px;
    }

    .form-card__description {
      font-size: var(--font-size-sm, 0.875rem);
      color: var(--gray-500, #6b7280);
      margin: 0;
    }

    .form-row {
      display: flex;
      gap: 16px;
      margin-bottom: 16px;
    }

    .form-group {
      flex: 1;
      display: flex;
      flex-direction: column;
    }

    .form-label {
      font-size: var(--font-size-sm, 0.875rem);
      font-weight: 600;
      color: var(--gray-700, #374151);
      margin-bottom: 6px;
    }

    .form-input {
      padding: 10px 14px;
      border: 1px solid var(--gray-200, #e5e7eb);
      border-radius: var(--radius-md, 8px);
      font-size: var(--font-size-sm, 0.875rem);
      color: var(--gray-900, #111827);
      background: var(--gray-50, #f9fafb);
      transition: var(--transition-fast, all 0.15s ease);
      outline: none;
      width: 100%;
      box-sizing: border-box;
    }

    .form-input::placeholder {
      color: var(--gray-400, #9ca3af);
    }

    .form-input:focus {
      border-color: var(--primary-500, #6366f1);
      box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.15);
      background: #fff;
    }

    .form-actions {
      display: flex;
      justify-content: flex-end;
      gap: 12px;
      margin-top: 8px;
      padding-top: 20px;
      border-top: 1px solid var(--gray-100, #f3f4f6);
    }

    /* ===== Appointment Cards ===== */
    .appointments-list {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .appointment-card {
      display: flex;
      align-items: center;
      gap: 20px;
      background: #fff;
      padding: 18px 24px;
      border-radius: var(--radius-lg, 12px);
      box-shadow: var(--card-shadow, 0 1px 3px rgba(0, 0, 0, 0.08), 0 1px 2px rgba(0, 0, 0, 0.06));
      border: 1px solid var(--gray-100, #f3f4f6);
      border-left: 4px solid transparent;
      transition: var(--transition-fast, all 0.15s ease);
    }

    .appointment-card:hover {
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
      transform: translateY(-1px);
    }

    /* Status-based left border colors */
    .appointment-card--scheduled {
      border-left-color: var(--info-500, #3b82f6);
    }

    .appointment-card--confirmed {
      border-left-color: var(--success-500, #22c55e);
    }

    .appointment-card--completed {
      border-left-color: #7c3aed;
    }

    /* Time section */
    .appointment-card__time {
      text-align: center;
      min-width: 64px;
      flex-shrink: 0;
    }

    .appointment-card__hour {
      display: block;
      font-size: var(--font-size-xl, 1.25rem);
      font-weight: 700;
      color: var(--gray-900, #111827);
      line-height: 1.2;
    }

    .appointment-card__date {
      display: block;
      font-size: var(--font-size-xs, 0.75rem);
      color: var(--gray-400, #9ca3af);
      margin-top: 2px;
    }

    /* Divider */
    .appointment-card__divider {
      width: 1px;
      height: 40px;
      background: var(--gray-200, #e5e7eb);
      flex-shrink: 0;
    }

    /* Info section */
    .appointment-card__info {
      flex: 1;
      min-width: 0;
    }

    .appointment-card__service {
      font-size: var(--font-size-sm, 0.875rem);
      font-weight: 600;
      color: var(--gray-900, #111827);
      margin: 0 0 4px;
    }

    .appointment-card__customer {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: var(--font-size-xs, 0.75rem);
      color: var(--gray-500, #6b7280);
      margin: 0;
    }

    .info-icon {
      width: 14px;
      height: 14px;
      flex-shrink: 0;
      color: var(--gray-400, #9ca3af);
    }

    /* Status badges */
    .status-badge {
      display: inline-flex;
      align-items: center;
      padding: 4px 12px;
      border-radius: var(--radius-full, 9999px);
      font-size: var(--font-size-xs, 0.75rem);
      font-weight: 600;
      letter-spacing: 0.025em;
      white-space: nowrap;
    }

    .status-badge--scheduled {
      background: var(--info-50, #eff6ff);
      color: var(--info-500, #3b82f6);
    }

    .status-badge--confirmed {
      background: var(--success-50, #f0fdf4);
      color: var(--success-500, #22c55e);
    }

    .status-badge--completed {
      background: #f5f3ff;
      color: #7c3aed;
    }

    /* ===== Empty State ===== */
    .empty-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 64px 24px;
      text-align: center;
    }

    .empty-state__icon {
      width: 56px;
      height: 56px;
      color: var(--gray-300, #d1d5db);
      margin-bottom: 16px;
    }

    .empty-state__title {
      font-size: var(--font-size-base, 1rem);
      font-weight: 600;
      color: var(--gray-600, #4b5563);
      margin: 0 0 8px;
    }

    .empty-state__text {
      font-size: var(--font-size-sm, 0.875rem);
      color: var(--gray-400, #9ca3af);
      margin: 0;
      max-width: 320px;
    }

    /* ===== Responsive ===== */
    @media (max-width: 640px) {
      .page-header {
        flex-direction: column;
        align-items: flex-start;
        gap: 16px;
      }

      .form-row {
        flex-direction: column;
        gap: 12px;
      }

      .appointment-card {
        padding: 14px 16px;
        gap: 14px;
      }
    }
  `]
})
export class CalendarComponent {
  appointments: any[] = [];
  showForm = false;
  form = { customerId: '', serviceId: '', startAt: '', notes: '' };

  constructor(private api: ApiService) {}

  ngOnInit(): void { this.load(); }

  load(): void {
    this.api.get<any>('/appointments').subscribe(res => {
      this.appointments = res.data?.content || [];
    });
  }

  create(): void {
    this.api.post('/appointments', this.form).subscribe(() => {
      this.showForm = false;
      this.form = { customerId: '', serviceId: '', startAt: '', notes: '' };
      this.load();
    });
  }
}
