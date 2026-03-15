import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from '../../core/services/api.service';
import { TenantService } from '../../core/services/tenant.service';

@Component({
  selector: 'app-create-company',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="onboarding-container">
      <div class="onboarding-card">
        <!-- Progress Bar -->
        <div class="progress-bar">
          <div class="progress-fill" style="width: 33%"></div>
        </div>

        <!-- Step Badge -->
        <div class="step-badge">Passo 1 de 3</div>

        <h1>Crie sua empresa</h1>
        <p class="subtitle">Informe os dados da sua empresa para começar</p>

        <form (ngSubmit)="onSubmit()">
          <div class="form-group">
            <label for="companyName">Nome da empresa</label>
            <input
              id="companyName"
              type="text"
              [(ngModel)]="name"
              name="name"
              required
              placeholder="Minha Empresa"
              class="form-input"
            >
          </div>
          <div class="form-group">
            <label for="companyPhone">Telefone</label>
            <input
              id="companyPhone"
              type="tel"
              [(ngModel)]="phone"
              name="phone"
              placeholder="(11) 99999-9999"
              class="form-input"
            >
          </div>
          <button type="submit" [disabled]="loading" class="btn-primary">
            <span *ngIf="loading" class="spinner"></span>
            {{ loading ? 'Criando...' : 'Continuar' }}
          </button>
        </form>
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

    .onboarding-card {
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

    .form-group {
      margin-bottom: 24px;
    }

    .form-group label {
      display: block;
      margin-bottom: 8px;
      font-weight: 500;
      font-size: var(--font-size-sm, 14px);
      color: var(--gray-700, #374151);
    }

    .form-input {
      width: 100%;
      padding: 12px 16px;
      border: 1.5px solid var(--gray-200, #e5e7eb);
      border-radius: var(--radius-md, 8px);
      font-size: var(--font-size-sm, 14px);
      color: var(--gray-900, #111827);
      background: var(--gray-50, #f9fafb);
      box-sizing: border-box;
      transition: var(--transition-fast, all 0.15s ease);
      outline: none;
    }

    .form-input::placeholder {
      color: var(--gray-400, #9ca3af);
    }

    .form-input:focus {
      border-color: var(--primary-500, #6366f1);
      background: #fff;
      box-shadow: 0 0 0 3px var(--primary-50, rgba(99, 102, 241, 0.1));
    }

    .btn-primary {
      width: 100%;
      padding: 14px 24px;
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
      margin-top: 8px;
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
      .onboarding-card {
        padding: 36px 24px;
      }
    }
  `]
})
export class CreateCompanyComponent {
  name = '';
  phone = '';
  loading = false;

  constructor(
    private api: ApiService,
    private tenantService: TenantService,
    private router: Router
  ) {}

  onSubmit(): void {
    this.loading = true;
    this.api.post('/companies', { name: this.name, phone: this.phone }).subscribe({
      next: (res: any) => {
        this.tenantService.setCurrentCompany(res.data);
        this.router.navigate(['/onboarding/select-plan']);
      },
      error: () => this.loading = false
    });
  }
}
