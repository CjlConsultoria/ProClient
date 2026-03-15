import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from './core/services/auth.service';
import { TenantService } from './core/services/tenant.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="app-layout" *ngIf="authService.isAuthenticated(); else publicLayout">
      <!-- Sidebar -->
      <aside class="sidebar" [class.collapsed]="sidebarCollapsed">
        <!-- Brand -->
        <div class="sidebar-brand">
          <div class="brand-icon">
            <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
              <rect width="32" height="32" rx="8" fill="url(#pcGrad)"/>
              <text x="16" y="21.5" text-anchor="middle" fill="white" font-family="Inter, sans-serif" font-weight="800" font-size="15">PC</text>
              <defs><linearGradient id="pcGrad" x1="0" y1="0" x2="32" y2="32"><stop stop-color="#6366f1"/><stop offset="1" stop-color="#4f46e5"/></linearGradient></defs>
            </svg>
          </div>
          <div class="brand-text" *ngIf="!sidebarCollapsed">
            <span class="brand-name">ProClient</span>
            <span class="brand-company" *ngIf="tenantService.getCurrentCompany()">
              {{ tenantService.getCurrentCompany()?.name }}
            </span>
          </div>
        </div>

        <!-- Navigation -->
        <nav class="sidebar-nav">
          <div class="nav-section">
            <span class="nav-section-label" *ngIf="!sidebarCollapsed">PRINCIPAL</span>
            <a routerLink="/dashboard" routerLinkActive="active" class="nav-item">
              <svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
                <rect x="3" y="3" width="7" height="7" rx="1"/>
                <rect x="14" y="3" width="7" height="7" rx="1"/>
                <rect x="3" y="14" width="7" height="7" rx="1"/>
                <rect x="14" y="14" width="7" height="7" rx="1"/>
              </svg>
              <span class="nav-label" *ngIf="!sidebarCollapsed">Dashboard</span>
            </a>
          </div>

          <div class="nav-section">
            <span class="nav-section-label" *ngIf="!sidebarCollapsed">CRM</span>
            <a routerLink="/crm/leads" routerLinkActive="active" class="nav-item">
              <svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                <circle cx="9" cy="7" r="4"/>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
              </svg>
              <span class="nav-label" *ngIf="!sidebarCollapsed">Leads</span>
            </a>
            <a routerLink="/crm/customers" routerLinkActive="active" class="nav-item">
              <svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                <circle cx="12" cy="7" r="4"/>
              </svg>
              <span class="nav-label" *ngIf="!sidebarCollapsed">Clientes</span>
            </a>
            <a routerLink="/crm/pipeline" routerLinkActive="active" class="nav-item">
              <svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
                <line x1="8" y1="6" x2="21" y2="6"/>
                <line x1="8" y1="12" x2="21" y2="12"/>
                <line x1="8" y1="18" x2="21" y2="18"/>
                <line x1="3" y1="6" x2="3.01" y2="6"/>
                <line x1="3" y1="12" x2="3.01" y2="12"/>
                <line x1="3" y1="18" x2="3.01" y2="18"/>
              </svg>
              <span class="nav-label" *ngIf="!sidebarCollapsed">Pipeline</span>
            </a>
          </div>

          <div class="nav-section">
            <span class="nav-section-label" *ngIf="!sidebarCollapsed">OPERACIONAL</span>
            <a routerLink="/scheduling" routerLinkActive="active" class="nav-item">
              <svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                <line x1="16" y1="2" x2="16" y2="6"/>
                <line x1="8" y1="2" x2="8" y2="6"/>
                <line x1="3" y1="10" x2="21" y2="10"/>
              </svg>
              <span class="nav-label" *ngIf="!sidebarCollapsed">Agendamentos</span>
            </a>
            <a routerLink="/automations" routerLinkActive="active" class="nav-item">
              <svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
              </svg>
              <span class="nav-label" *ngIf="!sidebarCollapsed">Automacoes</span>
            </a>
            <a routerLink="/messaging" routerLinkActive="active" class="nav-item">
              <svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
              </svg>
              <span class="nav-label" *ngIf="!sidebarCollapsed">Mensagens</span>
            </a>
          </div>

          <div class="nav-section">
            <span class="nav-section-label" *ngIf="!sidebarCollapsed">CONFIGURACOES</span>
            <a routerLink="/settings/company" routerLinkActive="active" class="nav-item">
              <svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="3"/>
                <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>
              </svg>
              <span class="nav-label" *ngIf="!sidebarCollapsed">Configuracoes</span>
            </a>
            <a routerLink="/settings/billing" routerLinkActive="active" class="nav-item">
              <svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
                <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/>
                <line x1="1" y1="10" x2="23" y2="10"/>
              </svg>
              <span class="nav-label" *ngIf="!sidebarCollapsed">Assinatura</span>
            </a>
          </div>

          <div class="nav-section" *ngIf="authService.isAdmin()">
            <span class="nav-section-label" *ngIf="!sidebarCollapsed">ADMINISTRACAO</span>
            <a routerLink="/admin/companies" routerLinkActive="active" class="nav-item">
              <svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                <polyline points="9 22 9 12 15 12 15 22"/>
              </svg>
              <span class="nav-label" *ngIf="!sidebarCollapsed">Empresas</span>
            </a>
            <a routerLink="/admin/analytics" routerLinkActive="active" class="nav-item">
              <svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
                <line x1="18" y1="20" x2="18" y2="10"/>
                <line x1="12" y1="20" x2="12" y2="4"/>
                <line x1="6" y1="20" x2="6" y2="14"/>
              </svg>
              <span class="nav-label" *ngIf="!sidebarCollapsed">Analytics</span>
            </a>
          </div>
        </nav>

        <!-- Sidebar Footer -->
        <div class="sidebar-footer">
          <button (click)="toggleSidebar()" class="sidebar-toggle">
            <svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" [style.transform]="sidebarCollapsed ? 'rotate(180deg)' : ''">
              <polyline points="11 17 6 12 11 7"/>
              <polyline points="18 17 13 12 18 7"/>
            </svg>
            <span class="nav-label" *ngIf="!sidebarCollapsed">Recolher</span>
          </button>
          <button (click)="logout()" class="sidebar-logout">
            <svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
              <polyline points="16 17 21 12 16 7"/>
              <line x1="21" y1="12" x2="9" y2="12"/>
            </svg>
            <span class="nav-label" *ngIf="!sidebarCollapsed">Sair</span>
          </button>
        </div>
      </aside>

      <!-- Main Content -->
      <main class="main-content">
        <router-outlet></router-outlet>
      </main>
    </div>

    <ng-template #publicLayout>
      <router-outlet></router-outlet>
    </ng-template>
  `,
  styles: [`
    .app-layout {
      display: flex;
      min-height: 100vh;
      background: var(--content-bg);
    }

    /* Sidebar */
    .sidebar {
      width: var(--sidebar-width);
      background: var(--sidebar-bg);
      display: flex;
      flex-direction: column;
      position: fixed;
      top: 0;
      left: 0;
      height: 100vh;
      z-index: 50;
      transition: width var(--transition-slow);
      border-right: 1px solid rgba(255, 255, 255, 0.06);
    }

    .sidebar.collapsed {
      width: var(--sidebar-width-collapsed);
    }

    /* Brand */
    .sidebar-brand {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 20px 20px 16px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.06);
      min-height: 65px;
    }

    .brand-icon {
      width: 36px;
      height: 36px;
      background: linear-gradient(135deg, var(--primary-500), var(--primary-700));
      border-radius: var(--radius-md);
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      flex-shrink: 0;
    }

    .brand-text {
      display: flex;
      flex-direction: column;
      overflow: hidden;
      white-space: nowrap;
    }

    .brand-name {
      font-size: var(--font-size-md);
      font-weight: 700;
      color: white;
      letter-spacing: -0.01em;
    }

    .brand-company {
      font-size: var(--font-size-xs);
      color: var(--sidebar-text);
      margin-top: 1px;
    }

    /* Navigation */
    .sidebar-nav {
      flex: 1;
      overflow-y: auto;
      overflow-x: hidden;
      padding: 8px 0;
    }

    .sidebar-nav::-webkit-scrollbar {
      width: 0;
    }

    .nav-section {
      padding: 4px 12px;
    }

    .nav-section-label {
      display: block;
      padding: 16px 8px 6px;
      font-size: 10px;
      font-weight: 600;
      letter-spacing: 0.08em;
      color: rgba(148, 163, 184, 0.5);
      text-transform: uppercase;
    }

    .nav-item {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 9px 12px;
      border-radius: var(--radius-md);
      color: var(--sidebar-text);
      font-size: var(--font-size-sm);
      font-weight: 450;
      transition: all var(--transition-fast);
      cursor: pointer;
      margin: 1px 0;
    }

    .nav-item:hover {
      background: var(--sidebar-hover);
      color: var(--sidebar-text-active);
    }

    .nav-item.active {
      background: rgba(99, 102, 241, 0.12);
      color: var(--primary-400);
    }

    .nav-item.active .nav-icon {
      color: var(--primary-400);
    }

    .nav-icon {
      width: 20px;
      height: 20px;
      flex-shrink: 0;
      stroke-width: 1.75;
    }

    .nav-label {
      white-space: nowrap;
      overflow: hidden;
    }

    /* Sidebar Footer */
    .sidebar-footer {
      padding: 8px 12px 12px;
      border-top: 1px solid rgba(255, 255, 255, 0.06);
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .sidebar-toggle,
    .sidebar-logout {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 9px 12px;
      border-radius: var(--radius-md);
      color: var(--sidebar-text);
      font-size: var(--font-size-sm);
      font-weight: 450;
      transition: all var(--transition-fast);
      cursor: pointer;
      border: none;
      background: none;
      width: 100%;
      text-align: left;
    }

    .sidebar-toggle:hover {
      background: var(--sidebar-hover);
      color: var(--sidebar-text-active);
    }

    .sidebar-logout:hover {
      background: rgba(239, 68, 68, 0.1);
      color: #f87171;
    }

    .sidebar-toggle .nav-icon {
      transition: transform var(--transition-base);
    }

    /* Main Content */
    .main-content {
      flex: 1;
      margin-left: var(--sidebar-width);
      padding: var(--spacing-2xl);
      min-height: 100vh;
      transition: margin-left var(--transition-slow);
      max-width: calc(100vw - var(--sidebar-width));
    }

    .sidebar.collapsed ~ .main-content {
      margin-left: var(--sidebar-width-collapsed);
      max-width: calc(100vw - var(--sidebar-width-collapsed));
    }

    /* Collapsed sidebar adjustments */
    .sidebar.collapsed .sidebar-brand {
      justify-content: center;
      padding: 20px 12px 16px;
    }

    .sidebar.collapsed .nav-section {
      padding: 4px 8px;
    }

    .sidebar.collapsed .nav-item {
      justify-content: center;
      padding: 9px;
    }

    .sidebar.collapsed .sidebar-toggle,
    .sidebar.collapsed .sidebar-logout {
      justify-content: center;
      padding: 9px;
    }
  `]
})
export class AppComponent {
  sidebarCollapsed = false;

  constructor(
    public authService: AuthService,
    public tenantService: TenantService,
    private router: Router
  ) {}

  toggleSidebar(): void {
    this.sidebarCollapsed = !this.sidebarCollapsed;
  }

  logout(): void {
    this.tenantService.clearCompany();
    this.authService.logout();
  }
}
