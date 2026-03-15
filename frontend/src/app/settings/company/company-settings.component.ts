import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TenantService } from '../../core/services/tenant.service';

@Component({
  selector: 'app-company-settings',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page">
      <div class="page-header">
        <h1 class="page-title">Configuracoes da Empresa</h1>
        <p class="page-subtitle">Visualize as informacoes da sua empresa</p>
      </div>

      <div class="settings-card">
        <div class="card-header">
          <h2 class="card-title">Informacoes Gerais</h2>
        </div>
        <div class="card-body">
          <div class="form-group">
            <label class="form-label">Nome da Empresa</label>
            <input class="form-input" [value]="company?.name || ''" readonly>
          </div>
          <div class="form-group">
            <label class="form-label">Slug</label>
            <input class="form-input" [value]="company?.slug || ''" readonly>
          </div>
          <div class="form-group">
            <label class="form-label">Status</label>
            <input class="form-input" [value]="company?.status || ''" readonly>
          </div>
        </div>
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

    .settings-card {
      background: #fff;
      border-radius: var(--radius-lg, 12px);
      box-shadow: var(--card-shadow, 0 1px 3px rgba(0, 0, 0, 0.1));
      max-width: 640px;
      overflow: hidden;
    }

    .card-header {
      padding: 20px 24px;
      border-bottom: 1px solid var(--gray-100, #f3f4f6);
    }

    .card-title {
      font-size: var(--font-size-lg, 1.125rem);
      font-weight: 600;
      color: var(--gray-900, #111827);
      margin: 0;
    }

    .card-body {
      padding: 24px;
    }

    .form-group {
      margin-bottom: 20px;
    }

    .form-group:last-child {
      margin-bottom: 0;
    }

    .form-label {
      display: block;
      font-size: var(--font-size-sm, 0.875rem);
      font-weight: 500;
      color: var(--gray-700, #374151);
      margin-bottom: 6px;
    }

    .form-input {
      width: 100%;
      padding: 10px 14px;
      font-size: var(--font-size-sm, 0.875rem);
      color: var(--gray-700, #374151);
      background: var(--gray-50, #f9fafb);
      border: 1px solid var(--gray-200, #e5e7eb);
      border-radius: var(--radius-md, 8px);
      box-sizing: border-box;
      cursor: default;
      outline: none;
    }
  `]
})
export class CompanySettingsComponent {
  company: any;

  constructor(private tenantService: TenantService) {
    this.company = this.tenantService.getCurrentCompany();
  }
}
