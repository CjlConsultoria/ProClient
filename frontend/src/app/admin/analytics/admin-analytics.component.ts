import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../core/services/api.service';

@Component({
  selector: 'app-admin-analytics',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="page">
      <div class="page-header">
        <h1 class="page-title">Analytics</h1>
        <p class="page-subtitle">Metricas gerais da plataforma</p>
      </div>

      <div class="stats-grid" *ngIf="analytics">
        <div class="stat-card highlight">
          <span class="stat-label">MRR</span>
          <p class="stat-value">R$ {{ analytics.mrr | number:'1.2-2' }}</p>
        </div>
        <div class="stat-card highlight">
          <span class="stat-label">ARR</span>
          <p class="stat-value">R$ {{ analytics.arr | number:'1.2-2' }}</p>
        </div>
        <div class="stat-card">
          <span class="stat-label">Total Empresas</span>
          <p class="stat-value">{{ analytics.totalCompanies }}</p>
        </div>
        <div class="stat-card">
          <span class="stat-label">Empresas Ativas</span>
          <p class="stat-value">{{ analytics.activeCompanies }}</p>
        </div>
        <div class="stat-card">
          <span class="stat-label">Total Usuarios</span>
          <p class="stat-value">{{ analytics.totalUsers }}</p>
        </div>
        <div class="stat-card">
          <span class="stat-label">Assinaturas Ativas</span>
          <p class="stat-value">{{ analytics.activeSubscriptions }}</p>
        </div>
        <div class="stat-card">
          <span class="stat-label">Churn Rate</span>
          <p class="stat-value">{{ analytics.churnRate | number:'1.1-1' }}%</p>
        </div>
        <div class="stat-card">
          <span class="stat-label">Novas este mes</span>
          <p class="stat-value">{{ analytics.newCompaniesThisMonth }}</p>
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

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 24px;
    }

    .stat-card {
      background: #fff;
      border-radius: var(--radius-lg, 12px);
      padding: 24px 28px;
      box-shadow: var(--card-shadow, 0 1px 3px rgba(0, 0, 0, 0.08), 0 1px 2px rgba(0, 0, 0, 0.06));
      transition: box-shadow 0.2s ease;
    }

    .stat-card:hover {
      box-shadow: var(--card-shadow-lg, 0 4px 12px rgba(0, 0, 0, 0.1), 0 2px 4px rgba(0, 0, 0, 0.06));
    }

    .stat-card.highlight {
      border-left: 4px solid var(--primary-500, #6366f1);
      background: var(--gray-50, #f9fafb);
    }

    .stat-label {
      display: block;
      font-size: var(--font-size-xs, 0.75rem);
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--gray-500, #6b7280);
      margin-bottom: 12px;
    }

    .stat-value {
      font-size: var(--font-size-2xl, 1.5rem);
      font-weight: 700;
      color: var(--gray-900, #111827);
      margin: 0;
      line-height: 1.2;
    }
  `]
})
export class AdminAnalyticsComponent implements OnInit {
  analytics: any = null;

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.api.get<any>('/admin/analytics').subscribe(res => {
      this.analytics = res.data;
    });
  }
}
