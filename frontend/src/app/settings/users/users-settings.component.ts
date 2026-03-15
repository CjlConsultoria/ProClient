import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/services/api.service';
import { TenantService } from '../../core/services/tenant.service';

@Component({
  selector: 'app-users-settings',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page">
      <div class="page-header">
        <div class="page-header-text">
          <h1 class="page-title">Usuarios</h1>
          <p class="page-subtitle">Gerencie os membros da sua equipe</p>
        </div>
        <button class="btn-invite" (click)="showInviteForm = !showInviteForm">
          <svg class="btn-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
            <path d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z"/>
          </svg>
          Convidar Usuario
        </button>
      </div>

      <!-- Invite Form -->
      <div class="invite-form-card" *ngIf="showInviteForm">
        <h3 class="invite-form-title">Convidar novo membro</h3>
        <div class="invite-form-fields">
          <div class="form-group">
            <label class="form-label" for="inviteEmail">Email</label>
            <input
              id="inviteEmail"
              type="email"
              class="form-input"
              placeholder="usuario@exemplo.com"
              [(ngModel)]="inviteEmail"
            />
          </div>
          <div class="form-group">
            <label class="form-label" for="inviteRole">Papel</label>
            <select id="inviteRole" class="form-input" [(ngModel)]="inviteRole">
              <option value="USER">Usuario</option>
              <option value="MANAGER">Gerente</option>
            </select>
          </div>
          <div class="invite-form-actions">
            <button class="btn-cancel" (click)="showInviteForm = false">Cancelar</button>
            <button class="btn-invite" [disabled]="loading || !inviteEmail" (click)="invite()">
              {{ loading ? 'Enviando...' : 'Enviar convite' }}
            </button>
          </div>
        </div>
      </div>

      <!-- Users Table -->
      <div class="table-card" *ngIf="users.length > 0">
        <table class="users-table">
          <thead>
            <tr>
              <th>Nome</th>
              <th>Email</th>
              <th>Papel</th>
              <th>Status</th>
              <th>Acoes</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let user of users">
              <td class="user-name">{{ user.userName || '-' }}</td>
              <td class="user-email">{{ user.userEmail }}</td>
              <td>
                <span class="badge" [ngClass]="'badge-' + (user.roleName || 'USER').toLowerCase()">
                  {{ user.roleName || 'USER' }}
                </span>
              </td>
              <td>
                <span class="badge" [ngClass]="'badge-status-' + (user.status || 'active').toLowerCase()">
                  {{ user.status || 'active' }}
                </span>
              </td>
              <td>
                <button class="btn-remove" (click)="removeUser(user.id)">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" class="btn-remove-icon">
                    <path fill-rule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clip-rule="evenodd"/>
                  </svg>
                  Remover
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Empty State -->
      <div class="empty-state-card" *ngIf="users.length === 0">
        <div class="empty-state-icon">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
            <circle cx="9" cy="7" r="4"/>
            <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
            <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
          </svg>
        </div>
        <h3 class="empty-state-title">Nenhum usuario encontrado</h3>
        <p class="empty-state-text">Comece convidando membros para sua equipe usando o botao acima.</p>
      </div>
    </div>
  `,
  styles: [`
    .page {
      padding: 32px;
    }

    .page-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 32px;
    }

    .page-header-text {
      display: flex;
      flex-direction: column;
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

    .btn-invite {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 10px 20px;
      font-size: var(--font-size-sm, 0.875rem);
      font-weight: 500;
      color: #fff;
      background: var(--primary-600, #4f46e5);
      border: none;
      border-radius: var(--radius-md, 8px);
      cursor: pointer;
      transition: background 0.15s ease;
    }

    .btn-invite:hover {
      background: var(--primary-500, #6366f1);
    }

    .btn-invite:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }

    .btn-icon {
      width: 16px;
      height: 16px;
    }

    /* Invite Form */
    .invite-form-card {
      background: #fff;
      border-radius: var(--radius-lg, 12px);
      box-shadow: var(--card-shadow, 0 1px 3px rgba(0, 0, 0, 0.1));
      padding: 24px;
      margin-bottom: 24px;
    }

    .invite-form-title {
      font-size: var(--font-size-base, 1rem);
      font-weight: 600;
      color: var(--gray-900, #111827);
      margin: 0 0 20px;
    }

    .invite-form-fields {
      display: flex;
      gap: 16px;
      align-items: flex-end;
      flex-wrap: wrap;
    }

    .form-group {
      display: flex;
      flex-direction: column;
      gap: 6px;
      flex: 1;
      min-width: 200px;
    }

    .form-label {
      font-size: var(--font-size-sm, 0.875rem);
      font-weight: 500;
      color: var(--gray-700, #374151);
    }

    .form-input {
      padding: 9px 12px;
      font-size: var(--font-size-sm, 0.875rem);
      border: 1px solid var(--gray-300, #d1d5db);
      border-radius: var(--radius-md, 8px);
      color: var(--gray-900, #111827);
      background: #fff;
      outline: none;
      transition: border-color 0.15s ease, box-shadow 0.15s ease;
    }

    .form-input:focus {
      border-color: var(--primary-500, #6366f1);
      box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
    }

    .invite-form-actions {
      display: flex;
      gap: 8px;
      align-items: center;
    }

    .btn-cancel {
      padding: 9px 16px;
      font-size: var(--font-size-sm, 0.875rem);
      font-weight: 500;
      color: var(--gray-700, #374151);
      background: #fff;
      border: 1px solid var(--gray-300, #d1d5db);
      border-radius: var(--radius-md, 8px);
      cursor: pointer;
      transition: background 0.15s ease;
    }

    .btn-cancel:hover {
      background: var(--gray-50, #f9fafb);
    }

    /* Users Table */
    .table-card {
      background: #fff;
      border-radius: var(--radius-lg, 12px);
      box-shadow: var(--card-shadow, 0 1px 3px rgba(0, 0, 0, 0.1));
      overflow: hidden;
    }

    .users-table {
      width: 100%;
      border-collapse: collapse;
    }

    .users-table th {
      text-align: left;
      padding: 12px 16px;
      font-size: var(--font-size-xs, 0.75rem);
      font-weight: 600;
      color: var(--gray-500, #6b7280);
      text-transform: uppercase;
      letter-spacing: 0.05em;
      border-bottom: 1px solid var(--gray-200, #e5e7eb);
      background: var(--gray-50, #f9fafb);
    }

    .users-table td {
      padding: 14px 16px;
      font-size: var(--font-size-sm, 0.875rem);
      color: var(--gray-700, #374151);
      border-bottom: 1px solid var(--gray-100, #f3f4f6);
    }

    .users-table tr:last-child td {
      border-bottom: none;
    }

    .user-name {
      font-weight: 500;
      color: var(--gray-900, #111827);
    }

    .user-email {
      color: var(--gray-500, #6b7280);
    }

    /* Badges */
    .badge {
      display: inline-block;
      padding: 2px 10px;
      font-size: var(--font-size-xs, 0.75rem);
      font-weight: 500;
      border-radius: 9999px;
      text-transform: capitalize;
    }

    .badge-user {
      background: var(--blue-50, #eff6ff);
      color: var(--blue-700, #1d4ed8);
    }

    .badge-manager {
      background: var(--purple-50, #faf5ff);
      color: var(--purple-700, #7e22ce);
    }

    .badge-admin {
      background: var(--amber-50, #fffbeb);
      color: var(--amber-700, #b45309);
    }

    .badge-status-active {
      background: var(--green-50, #f0fdf4);
      color: var(--green-700, #15803d);
    }

    .badge-status-pending {
      background: var(--yellow-50, #fefce8);
      color: var(--yellow-700, #a16207);
    }

    .badge-status-invited {
      background: var(--blue-50, #eff6ff);
      color: var(--blue-700, #1d4ed8);
    }

    .badge-status-inactive {
      background: var(--gray-100, #f3f4f6);
      color: var(--gray-600, #4b5563);
    }

    /* Remove Button */
    .btn-remove {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 6px 12px;
      font-size: var(--font-size-xs, 0.75rem);
      font-weight: 500;
      color: var(--red-600, #dc2626);
      background: transparent;
      border: 1px solid var(--red-200, #fecaca);
      border-radius: var(--radius-md, 8px);
      cursor: pointer;
      transition: background 0.15s ease, border-color 0.15s ease;
    }

    .btn-remove:hover {
      background: var(--red-50, #fef2f2);
      border-color: var(--red-300, #fca5a5);
    }

    .btn-remove-icon {
      width: 14px;
      height: 14px;
    }

    /* Empty State */
    .empty-state-card {
      background: #fff;
      border-radius: var(--radius-lg, 12px);
      box-shadow: var(--card-shadow, 0 1px 3px rgba(0, 0, 0, 0.1));
      text-align: center;
      padding: 64px 32px;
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
      max-width: 360px;
      margin-left: auto;
      margin-right: auto;
      line-height: 1.5;
    }
  `]
})
export class UsersSettingsComponent implements OnInit {
  users: any[] = [];
  showInviteForm = false;
  inviteEmail = '';
  inviteRole = 'USER';
  loading = false;

  constructor(private api: ApiService, private tenantService: TenantService) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    const companyId = this.tenantService.getTenantId();
    if (!companyId) return;
    this.api.get<any>(`/companies/${companyId}/users`).subscribe(res => {
      this.users = res.data || [];
    });
  }

  invite(): void {
    const companyId = this.tenantService.getTenantId();
    if (!companyId || !this.inviteEmail) return;
    this.loading = true;
    this.api.post(`/companies/${companyId}/invite`, {
      email: this.inviteEmail,
      roleName: this.inviteRole
    }).subscribe({
      next: () => {
        this.inviteEmail = '';
        this.showInviteForm = false;
        this.loading = false;
        this.loadUsers();
      },
      error: () => this.loading = false
    });
  }

  removeUser(companyUserId: string): void {
    const companyId = this.tenantService.getTenantId();
    if (!companyId) return;
    this.api.delete(`/companies/${companyId}/users/${companyUserId}`).subscribe(() => this.loadUsers());
  }
}
