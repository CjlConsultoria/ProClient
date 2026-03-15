import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../core/services/api.service';
import { TenantService } from '../../core/services/tenant.service';

@Component({
  selector: 'app-billing-settings',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="page">
      <div class="page-header">
        <h1 class="page-title">Assinatura</h1>
        <p class="page-subtitle">Gerencie seu plano e informacoes de cobranca</p>
      </div>

      <div *ngIf="subscription" class="subscription-card">
        <div class="plan-section">
          <div class="plan-details">
            <span class="plan-label">Plano atual</span>
            <h2 class="plan-name">{{ subscription.plan.name }}</h2>
            <p class="plan-price">
              <span class="price-value">R$ {{ subscription.plan.price }}</span>
              <span class="price-period">/mes</span>
            </p>
          </div>
          <div class="plan-status">
            <span class="status-badge" [ngClass]="{
              'status-active': subscription.status.toLowerCase() === 'active',
              'status-pending': subscription.status.toLowerCase() === 'pending',
              'status-suspended': subscription.status.toLowerCase() === 'suspended'
            }">
              <span class="status-dot"></span>
              {{ subscription.status }}
            </span>
          </div>
        </div>
        <div class="period-section">
          <div class="period-item">
            <span class="period-label">Inicio do periodo</span>
            <span class="period-value">{{ subscription.currentPeriodStart | date:'dd/MM/yyyy' }}</span>
          </div>
          <div class="period-item">
            <span class="period-label">Fim do periodo</span>
            <span class="period-value">{{ subscription.currentPeriodEnd | date:'dd/MM/yyyy' }}</span>
          </div>
        </div>
        <div class="actions-section">
          <button
            class="btn-cancel-subscription"
            (click)="showCancelConfirm = true"
            *ngIf="!showCancelConfirm && subscription.status.toLowerCase() === 'active'"
          >
            Cancelar Assinatura
          </button>
        </div>
        <div class="cancel-confirm-card" *ngIf="showCancelConfirm">
          <div class="cancel-confirm-icon">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
              <line x1="12" y1="9" x2="12" y2="13"/>
              <line x1="12" y1="17" x2="12.01" y2="17"/>
            </svg>
          </div>
          <h3 class="cancel-confirm-title">Tem certeza?</h3>
          <p class="cancel-confirm-text">
            Ao cancelar sua assinatura, voce perdera acesso aos recursos do plano ao final do periodo atual.
          </p>
          <div class="cancel-confirm-actions">
            <button
              class="btn-confirm-cancel"
              (click)="cancelSubscription()"
              [disabled]="cancelling"
            >
              {{ cancelling ? 'Cancelando...' : 'Sim, cancelar assinatura' }}
            </button>
            <button
              class="btn-keep-plan"
              (click)="showCancelConfirm = false"
              [disabled]="cancelling"
            >
              Manter plano
            </button>
          </div>
        </div>
      </div>

      <div *ngIf="!subscription" class="empty-state-card">
        <div class="empty-state-icon">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
            <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/>
            <line x1="1" y1="10" x2="23" y2="10"/>
          </svg>
        </div>
        <h3 class="empty-state-title">Nenhuma assinatura ativa</h3>
        <p class="empty-state-text">
          Voce ainda nao possui um plano.
          <a class="empty-state-link" href="/onboarding/select-plan">Escolher um plano</a>
        </p>
      </div>
    </div>
  `,
  styles: [`
    .page {
      padding: 32px;
    }

    .page-header {
      margin-bottom: 32px;
    }

    .page-title {
      font-size: var(--font-size-2xl, 1.5rem);
      font-weight: 700;
      color: var(--gray-900, #111827);
      margin: 0 0 4px;
    }

    .page-subtitle {
      font-size: var(--font-size-sm, 0.875rem);
      color: var(--gray-500, #6b7280);
      margin: 0;
    }

    .subscription-card {
      background: #fff;
      border-radius: var(--radius-lg, 12px);
      box-shadow: var(--card-shadow, 0 1px 3px rgba(0, 0, 0, 0.1));
      max-width: 640px;
      overflow: hidden;
    }

    .plan-section {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      padding: 28px 24px;
    }

    .plan-label {
      font-size: var(--font-size-xs, 0.75rem);
      font-weight: 500;
      color: var(--gray-500, #6b7280);
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }

    .plan-name {
      font-size: var(--font-size-xl, 1.25rem);
      font-weight: 700;
      color: var(--gray-900, #111827);
      margin: 4px 0 8px;
    }

    .plan-price {
      margin: 0;
    }

    .price-value {
      font-size: var(--font-size-2xl, 1.5rem);
      font-weight: 700;
      color: var(--gray-900, #111827);
    }

    .price-period {
      font-size: var(--font-size-sm, 0.875rem);
      font-weight: 400;
      color: var(--gray-500, #6b7280);
    }

    .status-badge {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 5px 14px;
      border-radius: var(--radius-full, 9999px);
      font-size: var(--font-size-xs, 0.75rem);
      font-weight: 600;
    }

    .status-dot {
      width: 7px;
      height: 7px;
      border-radius: var(--radius-full, 9999px);
      display: inline-block;
    }

    .status-active {
      background: var(--success-50, #ecfdf5);
      color: var(--success-600, #059669);
    }

    .status-active .status-dot {
      background: var(--success-500, #10b981);
    }

    .status-pending {
      background: var(--warning-50, #fffbeb);
      color: var(--warning-500, #f59e0b);
    }

    .status-pending .status-dot {
      background: var(--warning-500, #f59e0b);
    }

    .status-suspended {
      background: var(--danger-50, #fef2f2);
      color: var(--danger-600, #dc2626);
    }

    .status-suspended .status-dot {
      background: var(--danger-600, #dc2626);
    }

    .period-section {
      display: flex;
      gap: 32px;
      padding: 20px 24px;
      background: var(--gray-50, #f9fafb);
      border-top: 1px solid var(--gray-100, #f3f4f6);
    }

    .period-item {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .period-label {
      font-size: var(--font-size-xs, 0.75rem);
      font-weight: 500;
      color: var(--gray-500, #6b7280);
    }

    .period-value {
      font-size: var(--font-size-sm, 0.875rem);
      font-weight: 600;
      color: var(--gray-700, #374151);
    }

    .actions-section {
      padding: 20px 24px;
      border-top: 1px solid var(--gray-100, #f3f4f6);
      display: flex;
      justify-content: flex-end;
    }

    .btn-cancel-subscription {
      background: none;
      border: 1px solid var(--danger-300, #fca5a5);
      color: var(--danger-600, #dc2626);
      font-size: var(--font-size-sm, 0.875rem);
      font-weight: 500;
      padding: 8px 20px;
      border-radius: var(--radius-md, 8px);
      cursor: pointer;
      transition: background 0.15s, border-color 0.15s;
    }

    .btn-cancel-subscription:hover {
      background: var(--danger-50, #fef2f2);
      border-color: var(--danger-400, #f87171);
    }

    .cancel-confirm-card {
      padding: 24px;
      background: var(--danger-50, #fef2f2);
      border-top: 1px solid var(--danger-100, #fee2e2);
      text-align: center;
    }

    .cancel-confirm-icon {
      width: 40px;
      height: 40px;
      margin: 0 auto 12px;
      color: var(--danger-500, #ef4444);
    }

    .cancel-confirm-icon svg {
      width: 100%;
      height: 100%;
    }

    .cancel-confirm-title {
      font-size: var(--font-size-lg, 1.125rem);
      font-weight: 600;
      color: var(--gray-900, #111827);
      margin: 0 0 8px;
    }

    .cancel-confirm-text {
      font-size: var(--font-size-sm, 0.875rem);
      color: var(--gray-600, #4b5563);
      margin: 0 0 20px;
      line-height: 1.5;
    }

    .cancel-confirm-actions {
      display: flex;
      justify-content: center;
      gap: 12px;
    }

    .btn-confirm-cancel {
      background: var(--danger-600, #dc2626);
      color: #fff;
      border: none;
      font-size: var(--font-size-sm, 0.875rem);
      font-weight: 500;
      padding: 8px 20px;
      border-radius: var(--radius-md, 8px);
      cursor: pointer;
      transition: background 0.15s;
    }

    .btn-confirm-cancel:hover {
      background: var(--danger-700, #b91c1c);
    }

    .btn-confirm-cancel:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }

    .btn-keep-plan {
      background: #fff;
      color: var(--gray-700, #374151);
      border: 1px solid var(--gray-300, #d1d5db);
      font-size: var(--font-size-sm, 0.875rem);
      font-weight: 500;
      padding: 8px 20px;
      border-radius: var(--radius-md, 8px);
      cursor: pointer;
      transition: background 0.15s;
    }

    .btn-keep-plan:hover {
      background: var(--gray-50, #f9fafb);
    }

    .btn-keep-plan:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }

    .empty-state-card {
      background: #fff;
      border-radius: var(--radius-lg, 12px);
      box-shadow: var(--card-shadow, 0 1px 3px rgba(0, 0, 0, 0.1));
      text-align: center;
      padding: 64px 32px;
      max-width: 640px;
    }

    .empty-state-icon {
      width: 56px;
      height: 56px;
      margin: 0 auto 20px;
      color: var(--gray-300, #d1d5db);
    }

    .empty-state-icon svg {
      width: 100%;
      height: 100%;
    }

    .empty-state-title {
      font-size: var(--font-size-lg, 1.125rem);
      font-weight: 600;
      color: var(--gray-900, #111827);
      margin: 0 0 8px;
    }

    .empty-state-text {
      font-size: var(--font-size-sm, 0.875rem);
      color: var(--gray-500, #6b7280);
      margin: 0;
      line-height: 1.5;
    }

    .empty-state-link {
      color: var(--primary-600, #4f46e5);
      font-weight: 500;
      text-decoration: none;
    }

    .empty-state-link:hover {
      text-decoration: underline;
    }
  `]
})
export class BillingSettingsComponent implements OnInit {
  subscription: any = null;
  showCancelConfirm = false;
  cancelling = false;

  constructor(private api: ApiService, private tenantService: TenantService) {}

  ngOnInit(): void {
    const companyId = this.tenantService.getTenantId();
    if (companyId) {
      this.api.get<any>(`/billing/subscription/${companyId}`).subscribe({
        next: res => this.subscription = res.data,
        error: () => {}
      });
    }
  }

  cancelSubscription(): void {
    const companyId = this.tenantService.getTenantId();
    if (!companyId) return;
    this.cancelling = true;
    this.api.post(`/billing/subscription/${companyId}/cancel`, {}).subscribe({
      next: () => {
        this.cancelling = false;
        this.showCancelConfirm = false;
        this.ngOnInit();
      },
      error: () => this.cancelling = false
    });
  }
}
