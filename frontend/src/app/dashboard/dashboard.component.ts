import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../core/services/api.service';
import { TenantService } from '../core/services/tenant.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="dashboard">
      <!-- Page Header -->
      <div class="dashboard-header">
        <div class="header-content">
          <h1 class="header-title">Dashboard</h1>
          <p class="header-subtitle">Visao geral do seu negocio</p>
        </div>
      </div>

      <!-- Stats Grid -->
      <div class="stats-grid">
        <div class="stat-card stat-card--primary">
          <div class="stat-card__top">
            <div class="stat-card__info">
              <span class="stat-card__label">Total de Leads</span>
              <span class="stat-card__value">{{ stats.totalLeads }}</span>
            </div>
            <div class="stat-card__icon-wrapper stat-card__icon-wrapper--primary">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                <circle cx="9" cy="7" r="4"/>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
              </svg>
            </div>
          </div>
          <div class="stat-card__footer">
            <a routerLink="/crm/leads" class="stat-card__link">
              Ver todos
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"/></svg>
            </a>
          </div>
        </div>

        <div class="stat-card stat-card--success">
          <div class="stat-card__top">
            <div class="stat-card__info">
              <span class="stat-card__label">Clientes</span>
              <span class="stat-card__value">{{ stats.totalCustomers }}</span>
            </div>
            <div class="stat-card__icon-wrapper stat-card__icon-wrapper--success">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                <circle cx="12" cy="7" r="4"/>
              </svg>
            </div>
          </div>
          <div class="stat-card__footer">
            <a routerLink="/crm/customers" class="stat-card__link">
              Ver todos
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"/></svg>
            </a>
          </div>
        </div>

        <div class="stat-card stat-card--warning">
          <div class="stat-card__top">
            <div class="stat-card__info">
              <span class="stat-card__label">Agendamentos Hoje</span>
              <span class="stat-card__value">{{ stats.appointmentsToday }}</span>
            </div>
            <div class="stat-card__icon-wrapper stat-card__icon-wrapper--warning">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                <line x1="16" y1="2" x2="16" y2="6"/>
                <line x1="8" y1="2" x2="8" y2="6"/>
                <line x1="3" y1="10" x2="21" y2="10"/>
              </svg>
            </div>
          </div>
          <div class="stat-card__footer">
            <a routerLink="/scheduling" class="stat-card__link">
              Ver calendario
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"/></svg>
            </a>
          </div>
        </div>

        <div class="stat-card stat-card--info">
          <div class="stat-card__top">
            <div class="stat-card__info">
              <span class="stat-card__label">Automacoes Ativas</span>
              <span class="stat-card__value">{{ stats.activeAutomations }}</span>
            </div>
            <div class="stat-card__icon-wrapper stat-card__icon-wrapper--info">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75">
                <polyline points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
              </svg>
            </div>
          </div>
          <div class="stat-card__footer">
            <a routerLink="/automations" class="stat-card__link">
              Gerenciar
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"/></svg>
            </a>
          </div>
        </div>
      </div>

      <!-- Quick Actions -->
      <div class="section">
        <h2 class="section-title">Acoes Rapidas</h2>
        <div class="actions-grid">
          <a routerLink="/crm/leads" class="action-card">
            <div class="action-card__icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75">
                <line x1="12" y1="5" x2="12" y2="19"/>
                <line x1="5" y1="12" x2="19" y2="12"/>
              </svg>
            </div>
            <div class="action-card__text">
              <span class="action-card__title">Novo Lead</span>
            </div>
          </a>
          <a routerLink="/scheduling" class="action-card">
            <div class="action-card__icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                <line x1="16" y1="2" x2="16" y2="6"/>
                <line x1="8" y1="2" x2="8" y2="6"/>
                <line x1="3" y1="10" x2="21" y2="10"/>
              </svg>
            </div>
            <div class="action-card__text">
              <span class="action-card__title">Novo Agendamento</span>
            </div>
          </a>
          <a routerLink="/automations" class="action-card">
            <div class="action-card__icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75">
                <polyline points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
              </svg>
            </div>
            <div class="action-card__text">
              <span class="action-card__title">Nova Automacao</span>
            </div>
          </a>
          <a routerLink="/messaging" class="action-card">
            <div class="action-card__icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
              </svg>
            </div>
            <div class="action-card__text">
              <span class="action-card__title">Enviar Mensagem</span>
            </div>
          </a>
        </div>
      </div>
    </div>
  `,
  styles: [`
    /* Dashboard Container */
    .dashboard {
      max-width: 1200px;
      margin: 0 auto;
    }

    /* Page Header */
    .dashboard-header {
      margin-bottom: 36px;
    }

    .header-title {
      font-size: var(--font-size-3xl);
      font-weight: 800;
      color: var(--gray-900);
      margin: 0 0 6px 0;
      letter-spacing: -0.03em;
      line-height: 1.2;
    }

    .header-subtitle {
      font-size: var(--font-size-base);
      color: var(--gray-500);
      margin: 0;
      font-weight: 400;
    }

    /* Stats Grid */
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 24px;
      margin-bottom: 48px;
    }

    .stat-card {
      background: white;
      border: 1px solid var(--gray-200);
      border-radius: var(--radius-lg);
      padding: 24px;
      display: flex;
      flex-direction: column;
      gap: 20px;
      position: relative;
      overflow: hidden;
      transition: box-shadow 0.2s ease, transform 0.2s ease;
      box-shadow: var(--card-shadow);
    }

    .stat-card::before {
      content: '';
      position: absolute;
      left: 0;
      top: 0;
      bottom: 0;
      width: 4px;
      border-radius: 0 4px 4px 0;
    }

    .stat-card--primary::before { background: var(--primary-500); }
    .stat-card--success::before { background: var(--success-500); }
    .stat-card--warning::before { background: var(--warning-500); }
    .stat-card--info::before { background: var(--info-500); }

    .stat-card:hover {
      box-shadow: var(--card-shadow-lg);
      transform: translateY(-2px);
    }

    .stat-card__top {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
    }

    .stat-card__info {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .stat-card__label {
      font-size: var(--font-size-xs);
      color: var(--gray-500);
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }

    .stat-card__value {
      font-size: var(--font-size-3xl);
      font-weight: 800;
      color: var(--gray-900);
      letter-spacing: -0.03em;
      line-height: 1.1;
    }

    .stat-card__icon-wrapper {
      width: 48px;
      height: 48px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .stat-card__icon-wrapper svg {
      width: 22px;
      height: 22px;
    }

    .stat-card__icon-wrapper--primary {
      background: var(--primary-50, #eef2ff);
      color: var(--primary-600);
    }

    .stat-card__icon-wrapper--success {
      background: var(--success-50, #ecfdf5);
      color: var(--success-500);
    }

    .stat-card__icon-wrapper--warning {
      background: var(--warning-50, #fffbeb);
      color: var(--warning-500);
    }

    .stat-card__icon-wrapper--info {
      background: var(--info-50, #eff6ff);
      color: var(--info-500);
    }

    .stat-card__footer {
      border-top: 1px solid var(--gray-100);
      padding-top: 14px;
      margin-top: auto;
    }

    .stat-card__link {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-size: var(--font-size-sm);
      color: var(--primary-600);
      font-weight: 600;
      text-decoration: none;
      transition: gap 0.15s ease, color 0.15s ease;
    }

    .stat-card__link:hover {
      gap: 10px;
      color: var(--primary-500);
    }

    /* Section */
    .section {
      margin-bottom: 40px;
    }

    .section-title {
      font-size: var(--font-size-lg);
      font-weight: 700;
      color: var(--gray-900);
      margin: 0 0 20px 0;
      letter-spacing: -0.01em;
    }

    /* Quick Actions Grid */
    .actions-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 20px;
    }

    .action-card {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 16px;
      padding: 28px 20px;
      background: white;
      border: 1px solid var(--gray-200);
      border-radius: var(--radius-lg);
      cursor: pointer;
      transition: all 0.2s ease;
      text-decoration: none;
      box-shadow: var(--card-shadow);
      position: relative;
      overflow: hidden;
    }

    .action-card::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 0;
      height: 3px;
      background: var(--primary-500);
      border-radius: 3px 3px 0 0;
      transition: width 0.25s ease;
    }

    .action-card:hover {
      border-color: var(--primary-300);
      box-shadow: var(--card-shadow-lg);
      transform: translateY(-3px);
    }

    .action-card:hover::after {
      width: 40px;
    }

    .action-card__icon {
      width: 52px;
      height: 52px;
      border-radius: 50%;
      background: var(--gray-50);
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.2s ease;
      color: var(--gray-500);
    }

    .action-card__icon svg {
      width: 22px;
      height: 22px;
    }

    .action-card:hover .action-card__icon {
      background: var(--primary-50, #eef2ff);
      color: var(--primary-600);
      transform: scale(1.08);
    }

    .action-card__text {
      text-align: center;
    }

    .action-card__title {
      font-size: var(--font-size-sm);
      font-weight: 600;
      color: var(--gray-700);
      transition: color 0.2s ease;
    }

    .action-card:hover .action-card__title {
      color: var(--primary-600);
    }

    /* Responsive */
    @media (max-width: 1024px) {
      .stats-grid,
      .actions-grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    @media (max-width: 640px) {
      .stats-grid,
      .actions-grid {
        grid-template-columns: 1fr;
      }

      .header-title {
        font-size: var(--font-size-2xl);
      }
    }
  `]
})
export class DashboardComponent implements OnInit {
  stats = {
    totalLeads: 0,
    totalCustomers: 0,
    appointmentsToday: 0,
    activeAutomations: 0
  };

  constructor(private api: ApiService, private tenantService: TenantService) {}

  ngOnInit(): void {
    if (!this.tenantService.getTenantId()) return;

    this.api.get<any>('/leads', { size: 1 }).subscribe(res => {
      this.stats.totalLeads = res.data?.totalElements || 0;
    });
    this.api.get<any>('/customers', { size: 1 }).subscribe(res => {
      this.stats.totalCustomers = res.data?.totalElements || 0;
    });
  }
}
