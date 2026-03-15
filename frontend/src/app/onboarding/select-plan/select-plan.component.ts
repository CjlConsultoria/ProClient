import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ApiService } from '../../core/services/api.service';

interface Plan {
  id: string;
  name: string;
  slug: string;
  price: number;
  currency: string;
  features: string;
  limitsConfig: string;
}

@Component({
  selector: 'app-select-plan',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="onboarding-container">
      <div class="plans-wrapper">
        <!-- Progress Bar -->
        <div class="progress-bar-track">
          <div class="progress-bar-fill" style="width: 66%"></div>
        </div>

        <!-- Step Badge -->
        <div class="step-badge">Passo 2 de 3</div>

        <h1>Escolha seu plano</h1>
        <p class="subtitle">Selecione o plano ideal para sua empresa</p>

        <div class="plans-grid">
          <div
            *ngFor="let plan of plans"
            class="plan-card"
            [class.selected]="selectedPlanId === plan.id"
            (click)="selectPlan(plan)"
          >
            <div class="plan-header">
              <h3>{{ plan.name }}</h3>
              <div class="price">
                <span class="currency">R$</span>
                <span class="amount">{{ plan.price }}</span>
                <span class="period">/mês</span>
              </div>
            </div>

            <div class="divider"></div>

            <ul class="features" *ngIf="getFeatures(plan) as features">
              <li *ngFor="let feat of features" [class.enabled]="feat.enabled" [class.disabled]="!feat.enabled">
                <span class="feature-icon" [class.check]="feat.enabled" [class.cross]="!feat.enabled">
                  {{ feat.enabled ? '✓' : '✗' }}
                </span>
                <span class="feature-name">{{ feat.name }}</span>
              </li>
            </ul>

            <button class="btn-select" [class.active]="selectedPlanId === plan.id">
              <span *ngIf="selectedPlanId === plan.id" class="selected-check">✓</span>
              {{ selectedPlanId === plan.id ? 'Selecionado' : 'Selecionar' }}
            </button>
          </div>
        </div>

        <button (click)="continue()" [disabled]="!selectedPlanId" class="btn-primary">
          Continuar para pagamento
          <span class="btn-arrow">→</span>
        </button>
      </div>
    </div>
  `,
  styles: [`
    .onboarding-container {
      display: flex;
      justify-content: center;
      padding: 48px 24px;
      min-height: 100vh;
      background: var(--gray-50, #f9fafb);
    }

    .plans-wrapper {
      max-width: 960px;
      width: 100%;
      position: relative;
    }

    /* Progress Bar */
    .progress-bar-track {
      height: 4px;
      background: var(--gray-100, #f3f4f6);
      border-radius: 2px;
      margin-bottom: 32px;
      overflow: hidden;
    }

    .progress-bar-fill {
      height: 100%;
      background: var(--primary-500, #6366f1);
      border-radius: 2px;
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
      margin-bottom: 16px;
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
      margin: 0 0 40px;
      font-size: var(--font-size-sm, 14px);
      line-height: 1.5;
    }

    /* Plans Grid */
    .plans-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 24px;
      margin-bottom: 40px;
    }

    .plan-card {
      background: #fff;
      border-radius: var(--radius-xl, 16px);
      padding: 32px 28px;
      text-align: center;
      border: 2px solid var(--gray-100, #f3f4f6);
      cursor: pointer;
      transition: var(--transition-fast, all 0.15s ease);
      display: flex;
      flex-direction: column;
      position: relative;
    }

    .plan-card:hover {
      border-color: var(--gray-200, #e5e7eb);
      box-shadow: var(--card-shadow, 0 1px 3px rgba(0,0,0,0.08), 0 4px 24px rgba(0,0,0,0.06));
      transform: translateY(-2px);
    }

    .plan-card.selected {
      border-color: var(--primary-500, #6366f1);
      box-shadow: 0 0 0 3px var(--primary-50, rgba(99,102,241,0.1)),
                  var(--card-shadow-lg, 0 4px 32px rgba(99,102,241,0.15));
    }

    .plan-header {
      margin-bottom: 0;
    }

    .plan-card h3 {
      margin: 0 0 16px;
      font-size: var(--font-size-lg, 18px);
      font-weight: 600;
      color: var(--gray-900, #111827);
    }

    .price {
      display: flex;
      align-items: baseline;
      justify-content: center;
      gap: 2px;
      margin-bottom: 4px;
    }

    .price .currency {
      font-size: var(--font-size-base, 16px);
      font-weight: 600;
      color: var(--gray-500, #6b7280);
      align-self: flex-start;
      margin-top: 8px;
    }

    .price .amount {
      font-size: var(--font-size-3xl, 36px);
      font-weight: 800;
      color: var(--gray-900, #111827);
      line-height: 1;
      letter-spacing: -0.02em;
    }

    .price .period {
      color: var(--gray-400, #9ca3af);
      font-size: var(--font-size-sm, 14px);
      margin-left: 2px;
    }

    .divider {
      height: 1px;
      background: var(--gray-100, #f3f4f6);
      margin: 24px 0;
    }

    /* Features */
    .features {
      list-style: none;
      padding: 0;
      margin: 0 0 24px;
      text-align: left;
      flex: 1;
    }

    .features li {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 8px 0;
      font-size: var(--font-size-sm, 14px);
    }

    .features li.enabled .feature-name {
      color: var(--gray-700, #374151);
    }

    .features li.disabled .feature-name {
      color: var(--gray-400, #9ca3af);
    }

    .feature-icon {
      width: 20px;
      height: 20px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      border-radius: 50%;
      font-size: 11px;
      font-weight: 700;
      flex-shrink: 0;
    }

    .feature-icon.check {
      background: var(--primary-50, #eef2ff);
      color: var(--primary-600, #4f46e5);
    }

    .feature-icon.cross {
      background: var(--gray-100, #f3f4f6);
      color: var(--gray-400, #9ca3af);
    }

    /* Select Button */
    .btn-select {
      width: 100%;
      padding: 12px 20px;
      border: 1.5px solid var(--gray-200, #e5e7eb);
      background: #fff;
      color: var(--gray-600, #4b5563);
      border-radius: var(--radius-md, 8px);
      cursor: pointer;
      font-size: var(--font-size-sm, 14px);
      font-weight: 600;
      transition: var(--transition-fast, all 0.15s ease);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
    }

    .btn-select:hover {
      border-color: var(--primary-500, #6366f1);
      color: var(--primary-600, #4f46e5);
    }

    .btn-select.active {
      background: var(--primary-600, #4f46e5);
      border-color: var(--primary-600, #4f46e5);
      color: #fff;
    }

    .selected-check {
      font-size: 12px;
    }

    /* Continue Button */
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
      opacity: 0.5;
      cursor: not-allowed;
    }

    .btn-arrow {
      font-size: 18px;
      transition: transform 0.15s ease;
    }

    .btn-primary:hover:not(:disabled) .btn-arrow {
      transform: translateX(3px);
    }

    @media (max-width: 768px) {
      .plans-grid {
        grid-template-columns: 1fr;
        max-width: 400px;
        margin-left: auto;
        margin-right: auto;
      }
    }
  `]
})
export class SelectPlanComponent implements OnInit {
  plans: Plan[] = [];
  selectedPlanId: string | null = null;

  constructor(private api: ApiService, private router: Router) {}

  ngOnInit(): void {
    this.api.get<Plan[]>('/billing/plans').subscribe(res => {
      this.plans = res.data;
    });
  }

  selectPlan(plan: Plan): void {
    this.selectedPlanId = plan.id;
  }

  getFeatures(plan: Plan): { name: string; enabled: boolean }[] {
    try {
      const features = JSON.parse(plan.features);
      return Object.entries(features).map(([key, value]) => ({
        name: key.charAt(0).toUpperCase() + key.slice(1).replace('_', ' '),
        enabled: value as boolean
      }));
    } catch {
      return [];
    }
  }

  continue(): void {
    if (this.selectedPlanId) {
      sessionStorage.setItem('selectedPlanId', this.selectedPlanId);
      this.router.navigate(['/onboarding/checkout']);
    }
  }
}
