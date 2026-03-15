import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../core/services/api.service';

@Component({
  selector: 'app-admin-companies',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="page">
      <div class="page-header">
        <h1 class="page-title">Empresas</h1>
        <p class="page-subtitle">Gerenciamento de todas as empresas da plataforma</p>
      </div>

      <div class="table-card">
        <table>
          <thead>
            <tr>
              <th>Empresa</th>
              <th>Slug</th>
              <th>Status</th>
              <th>Plano</th>
              <th>Usuarios</th>
              <th>Criado em</th>
              <th>Acoes</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let company of companies">
              <td class="cell-name">{{ company.name }}</td>
              <td class="cell-slug">{{ company.slug }}</td>
              <td>
                <span class="status-badge" [ngClass]="company.status.toLowerCase()">
                  {{ company.status }}
                </span>
              </td>
              <td>{{ company.planName }}</td>
              <td>{{ company.userCount }}</td>
              <td class="cell-date">{{ company.createdAt | date:'dd/MM/yyyy' }}</td>
              <td class="cell-actions">
                <button
                  *ngIf="company.status === 'ACTIVE'"
                  (click)="suspend(company.id)"
                  class="btn-action btn-warning">
                  Suspender
                </button>
                <button
                  *ngIf="company.status === 'SUSPENDED'"
                  (click)="activate(company.id)"
                  class="btn-action btn-success">
                  Ativar
                </button>
              </td>
            </tr>
          </tbody>
        </table>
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
      font-size: var(--font-size-3xl, 1.875rem);
      font-weight: 700;
      color: var(--gray-900, #111827);
      margin: 0 0 8px 0;
    }

    .page-subtitle {
      font-size: var(--font-size-sm, 0.875rem);
      color: var(--gray-500, #6b7280);
      margin: 0;
    }

    .table-card {
      background: #fff;
      border-radius: var(--radius-lg, 12px);
      box-shadow: var(--card-shadow, 0 1px 3px rgba(0, 0, 0, 0.08), 0 1px 2px rgba(0, 0, 0, 0.06));
      overflow: hidden;
    }

    table {
      width: 100%;
      border-collapse: collapse;
    }

    thead tr {
      background: var(--gray-50, #f9fafb);
      border-bottom: 1px solid var(--gray-200, #e5e7eb);
    }

    th {
      text-align: left;
      padding: 14px 20px;
      font-size: var(--font-size-xs, 0.75rem);
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--gray-500, #6b7280);
    }

    td {
      padding: 16px 20px;
      font-size: var(--font-size-sm, 0.875rem);
      color: var(--gray-700, #374151);
      border-top: 1px solid var(--gray-100, #f3f4f6);
    }

    tbody tr {
      transition: background-color 0.15s ease;
    }

    tbody tr:hover {
      background-color: var(--gray-50, #f9fafb);
    }

    .cell-name {
      font-weight: 600;
      color: var(--gray-900, #111827);
    }

    .cell-slug {
      font-family: monospace;
      font-size: var(--font-size-xs, 0.75rem);
      color: var(--gray-500, #6b7280);
    }

    .cell-date {
      color: var(--gray-500, #6b7280);
      font-size: var(--font-size-xs, 0.75rem);
    }

    .cell-actions {
      text-align: right;
    }

    .status-badge {
      display: inline-flex;
      align-items: center;
      padding: 4px 12px;
      border-radius: var(--radius-full, 9999px);
      font-size: var(--font-size-xs, 0.75rem);
      font-weight: 600;
      letter-spacing: 0.02em;
    }

    .status-badge.active {
      background: var(--success-50, #ecfdf5);
      color: var(--success-600, #059669);
    }

    .status-badge.pending {
      background: var(--warning-50, #fffbeb);
      color: var(--warning-600, #d97706);
    }

    .status-badge.suspended {
      background: var(--danger-50, #fef2f2);
      color: var(--danger-600, #dc2626);
    }

    .btn-action {
      padding: 6px 16px;
      border-radius: var(--radius-md, 8px);
      font-size: var(--font-size-xs, 0.75rem);
      font-weight: 600;
      cursor: pointer;
      border: none;
      transition: all 0.15s ease;
    }

    .btn-warning {
      background: var(--warning-50, #fffbeb);
      color: var(--warning-600, #d97706);
      border: 1px solid var(--warning-500, #f59e0b);
    }

    .btn-warning:hover {
      background: var(--warning-500, #f59e0b);
      color: #fff;
    }

    .btn-success {
      background: var(--success-50, #ecfdf5);
      color: var(--success-600, #059669);
      border: 1px solid var(--success-500, #10b981);
    }

    .btn-success:hover {
      background: var(--success-500, #10b981);
      color: #fff;
    }
  `]
})
export class AdminCompaniesComponent implements OnInit {
  companies: any[] = [];

  constructor(private api: ApiService) {}

  ngOnInit(): void { this.load(); }

  load(): void {
    this.api.get<any>('/admin/companies').subscribe(res => {
      this.companies = res.data?.content || [];
    });
  }

  suspend(id: string): void {
    this.api.post(`/admin/companies/${id}/suspend`, {}).subscribe(() => this.load());
  }

  activate(id: string): void {
    this.api.post(`/admin/companies/${id}/activate`, {}).subscribe(() => this.load());
  }
}
