import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/services/api.service';
import { TenantService } from '../../core/services/tenant.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="onboarding-container">
      <div class="checkout-card">
        <!-- Progress Bar -->
        <div class="progress-bar">
          <div class="progress-fill" style="width: 100%"></div>
        </div>

        <!-- Step Badge -->
        <div class="step-badge">Passo 3 de 3</div>

        <h1>Pagamento</h1>
        <p class="subtitle">Escolha o método de pagamento</p>

        <div class="gateway-options">
          <label
            class="gateway-card"
            [class.selected]="gateway === 'STRIPE'"
          >
            <input type="radio" [(ngModel)]="gateway" value="STRIPE" name="gateway" class="gateway-radio">
            <div class="radio-indicator">
              <div class="radio-dot"></div>
            </div>
            <div class="gateway-info">
              <span class="gateway-name">Cartão de Crédito</span>
              <span class="gateway-provider">via Stripe</span>
            </div>
          </label>

          <label
            class="gateway-card"
            [class.selected]="gateway === 'MERCADOPAGO'"
          >
            <input type="radio" [(ngModel)]="gateway" value="MERCADOPAGO" name="gateway" class="gateway-radio">
            <div class="radio-indicator">
              <div class="radio-dot"></div>
            </div>
            <div class="gateway-info">
              <span class="gateway-name">PIX / Boleto</span>
              <span class="gateway-provider">via Mercado Pago</span>
            </div>
          </label>
        </div>

        <button (click)="checkout()" [disabled]="loading" class="btn-primary">
          <span *ngIf="loading" class="spinner"></span>
          {{ loading ? 'Processando...' : 'Ir para pagamento' }}
        </button>
      </div>
    </div>
  `,
  styles: [`
    .onboarding-container {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      background: var(--gray-50, #f9fafb);
      padding: 24px;
    }

    .checkout-card {
      background: #fff;
      border-radius: var(--radius-xl, 16px);
      padding: 48px 40px;
      width: 100%;
      max-width: 480px;
      box-shadow: var(--card-shadow, 0 1px 3px rgba(0,0,0,0.08), 0 4px 24px rgba(0,0,0,0.06));
      position: relative;
      overflow: hidden;
    }

    /* Progress Bar */
    .progress-bar {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 4px;
      background: var(--gray-100, #f3f4f6);
    }

    .progress-fill {
      height: 100%;
      background: var(--primary-500, #6366f1);
      border-radius: 0 2px 2px 0;
      transition: width 0.4s ease;
    }

    /* Step Badge */
    .step-badge {
      display: inline-flex;
      align-items: center;
      padding: 6px 14px;
      background: var(--primary-50, #eef2ff);
      color: var(--primary-700, #4338ca);
      font-size: var(--font-size-xs, 12px);
      font-weight: 600;
      border-radius: 9999px;
      margin-bottom: 24px;
      letter-spacing: 0.02em;
      text-transform: uppercase;
    }

    h1 {
      margin: 0 0 8px;
      font-size: var(--font-size-2xl, 28px);
      font-weight: 700;
      color: var(--gray-900, #111827);
      letter-spacing: -0.02em;
    }

    .subtitle {
      color: var(--gray-500, #6b7280);
      margin: 0 0 32px;
      font-size: var(--font-size-sm, 14px);
      line-height: 1.5;
    }

    /* Gateway Options */
    .gateway-options {
      margin-bottom: 32px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .gateway-card {
      display: flex;
      align-items: center;
      gap: 16px;
      padding: 20px 24px;
      border: 2px solid var(--gray-100, #f3f4f6);
      border-radius: var(--radius-lg, 12px);
      cursor: pointer;
      transition: var(--transition-fast, all 0.15s ease);
      background: #fff;
    }

    .gateway-card:hover {
      border-color: var(--gray-200, #e5e7eb);
      background: var(--gray-50, #f9fafb);
    }

    .gateway-card.selected {
      border-color: var(--primary-500, #6366f1);
      background: var(--primary-50, #eef2ff);
    }

    /* Hidden native radio */
    .gateway-radio {
      position: absolute;
      opacity: 0;
      width: 0;
      height: 0;
      pointer-events: none;
    }

    /* Custom radio indicator */
    .radio-indicator {
      width: 22px;
      height: 22px;
      border-radius: 50%;
      border: 2px solid var(--gray-300, #d1d5db);
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      transition: var(--transition-fast, all 0.15s ease);
    }

    .radio-dot {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: transparent;
      transition: var(--transition-fast, all 0.15s ease);
    }

    .gateway-card.selected .radio-indicator {
      border-color: var(--primary-500, #6366f1);
    }

    .gateway-card.selected .radio-dot {
      background: var(--primary-500, #6366f1);
    }

    .gateway-info {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .gateway-name {
      font-weight: 600;
      font-size: var(--font-size-base, 16px);
      color: var(--gray-900, #111827);
    }

    .gateway-provider {
      font-size: var(--font-size-xs, 12px);
      color: var(--gray-400, #9ca3af);
    }

    /* Submit Button */
    .btn-primary {
      width: 100%;
      padding: 16px 24px;
      background: var(--primary-600, #4f46e5);
      color: #fff;
      border: none;
      border-radius: var(--radius-md, 8px);
      font-size: var(--font-size-base, 16px);
      font-weight: 600;
      cursor: pointer;
      transition: var(--transition-fast, all 0.15s ease);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
    }

    .btn-primary:hover:not(:disabled) {
      background: var(--primary-700, #4338ca);
      box-shadow: 0 4px 12px rgba(79, 70, 229, 0.3);
      transform: translateY(-1px);
    }

    .btn-primary:active:not(:disabled) {
      transform: translateY(0);
    }

    .btn-primary:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }

    /* Loading Spinner */
    .spinner {
      width: 18px;
      height: 18px;
      border: 2px solid rgba(255,255,255,0.3);
      border-top-color: #fff;
      border-radius: 50%;
      animation: spin 0.6s linear infinite;
    }

    @keyframes spin {
      to { transform: rotate(360deg); }
    }

    @media (max-width: 520px) {
      .checkout-card {
        padding: 36px 24px;
      }

      .gateway-card {
        padding: 16px 20px;
      }
    }
  `]
})
export class CheckoutComponent implements OnInit {
  gateway = 'STRIPE';
  loading = false;
  planId: string | null = null;

  constructor(private api: ApiService, private tenantService: TenantService) {}

  ngOnInit(): void {
    this.planId = sessionStorage.getItem('selectedPlanId');
  }

  checkout(): void {
    const companyId = this.tenantService.getTenantId();
    if (!companyId || !this.planId) return;

    this.loading = true;
    this.api.post('/billing/checkout', {
      companyId,
      planId: this.planId,
      gateway: this.gateway
    }).subscribe({
      next: (res: any) => {
        if (res.data.checkoutUrl) {
          window.location.href = res.data.checkoutUrl;
        }
      },
      error: () => this.loading = false
    });
  }
}
