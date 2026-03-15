import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/services/api.service';

interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  source: string;
  score: number;
  status: string;
  createdAt: string;
}

@Component({
  selector: 'app-leads',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="leads-page">
      <!-- Page Header -->
      <div class="page-header">
        <div class="page-header-text">
          <h1>Leads</h1>
          <p class="page-subtitle">Gerenciamento de leads</p>
        </div>
        <button (click)="showForm = !showForm" class="btn-primary">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
            <line x1="12" y1="5" x2="12" y2="19"/>
            <line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
          Novo Lead
        </button>
      </div>

      <!-- Form Card -->
      <div *ngIf="showForm" class="form-card">
        <div class="form-card-header">
          <h3>Adicionar Novo Lead</h3>
        </div>
        <div class="form-card-body">
          <form (ngSubmit)="createLead()">
            <div class="form-row">
              <div class="form-field">
                <label for="leadName">Nome</label>
                <input id="leadName" [(ngModel)]="newLead.name" name="name" placeholder="Nome do lead" required>
              </div>
              <div class="form-field">
                <label for="leadEmail">Email</label>
                <input id="leadEmail" [(ngModel)]="newLead.email" name="email" placeholder="email@exemplo.com" type="email">
              </div>
              <div class="form-field">
                <label for="leadPhone">Telefone</label>
                <input id="leadPhone" [(ngModel)]="newLead.phone" name="phone" placeholder="(11) 99999-9999">
              </div>
            </div>
            <div class="form-row">
              <div class="form-field">
                <label for="leadSource">Origem</label>
                <input id="leadSource" [(ngModel)]="newLead.source" name="source" placeholder="Site, indicacao...">
              </div>
              <div class="form-field">
                <label for="leadScore">Score</label>
                <input id="leadScore" [(ngModel)]="newLead.score" name="score" placeholder="0-100" type="number" min="0" max="100">
              </div>
              <div class="form-field"></div>
            </div>
            <div class="form-actions">
              <button type="button" (click)="showForm = false" class="btn-secondary">Cancelar</button>
              <button type="submit" class="btn-primary">Salvar Lead</button>
            </div>
          </form>
        </div>
      </div>

      <!-- Table Card -->
      <div class="table-card">
        <div class="table-wrapper" *ngIf="leads.length > 0">
          <table>
            <thead>
              <tr>
                <th>Nome</th>
                <th>Email</th>
                <th>Telefone</th>
                <th>Origem</th>
                <th>Score</th>
                <th>Status</th>
                <th class="th-actions">Ações</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let lead of leads">
                <td class="td-name">{{ lead.name }}</td>
                <td class="td-email">{{ lead.email }}</td>
                <td>{{ lead.phone }}</td>
                <td>{{ lead.source }}</td>
                <td>
                  <span class="score-badge">{{ lead.score }}</span>
                </td>
                <td>
                  <span class="status-badge" [ngClass]="'status-' + lead.status.toLowerCase()">
                    {{ lead.status }}
                  </span>
                </td>
                <td class="td-actions">
                  <button (click)="deleteLead(lead.id)" class="btn-danger-sm" title="Excluir">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <polyline points="3 6 5 6 21 6"/>
                      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                    </svg>
                    Excluir
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Empty State -->
        <div *ngIf="leads.length === 0" class="empty-state">
          <div class="empty-state-icon">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
              <circle cx="9" cy="7" r="4"/>
              <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
              <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
            </svg>
          </div>
          <p class="empty-state-title">Nenhum lead encontrado</p>
          <span class="empty-state-description">Clique em "Novo Lead" para começar a adicionar leads</span>
        </div>
      </div>
    </div>
  `,
  styles: [`
    /* Page Layout */
    .leads-page {
      max-width: 1200px;
      margin: 0 auto;
      padding: 32px 24px;
    }

    /* Page Header */
    .page-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 28px;
    }

    .page-header-text h1 {
      font-size: var(--font-size-2xl);
      font-weight: 700;
      color: var(--gray-900);
      margin: 0 0 4px 0;
      letter-spacing: -0.025em;
    }

    .page-subtitle {
      color: var(--gray-500);
      font-size: var(--font-size-sm);
      margin: 0;
    }

    /* Buttons */
    .btn-primary {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 10px 20px;
      background: var(--primary-600);
      color: white;
      border: none;
      border-radius: var(--radius-md);
      font-size: var(--font-size-sm);
      font-weight: 500;
      cursor: pointer;
      transition: all var(--transition-fast);
    }

    .btn-primary:hover {
      background: var(--primary-700);
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.12);
    }

    .btn-secondary {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 10px 20px;
      background: var(--gray-100);
      color: var(--gray-700);
      border: none;
      border-radius: var(--radius-md);
      font-size: var(--font-size-sm);
      font-weight: 500;
      cursor: pointer;
      transition: all var(--transition-fast);
    }

    .btn-secondary:hover {
      background: var(--gray-200);
    }

    .btn-danger-sm {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 6px 12px;
      background: transparent;
      color: var(--danger-500);
      border: 1px solid var(--danger-500);
      border-radius: var(--radius-md);
      font-size: var(--font-size-xs);
      font-weight: 500;
      cursor: pointer;
      transition: all var(--transition-fast);
    }

    .btn-danger-sm:hover {
      background: var(--danger-50);
      color: var(--danger-600);
      border-color: var(--danger-600);
    }

    /* Form Card */
    .form-card {
      background: white;
      border-radius: var(--radius-lg);
      box-shadow: var(--card-shadow);
      margin-bottom: 24px;
      overflow: hidden;
    }

    .form-card-header {
      padding: 20px 28px;
      border-bottom: 1px solid var(--gray-100);
    }

    .form-card-header h3 {
      font-size: var(--font-size-md);
      font-weight: 600;
      color: var(--gray-900);
      margin: 0;
    }

    .form-card-body {
      padding: 28px;
    }

    .form-row {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 20px;
      margin-bottom: 20px;
    }

    .form-field label {
      display: block;
      margin-bottom: 6px;
      font-size: var(--font-size-sm);
      font-weight: 500;
      color: var(--gray-700);
    }

    .form-field input {
      width: 100%;
      padding: 10px 14px;
      border: 1px solid var(--gray-300);
      border-radius: var(--radius-md);
      font-size: var(--font-size-sm);
      color: var(--gray-900);
      background: white;
      outline: none;
      transition: all var(--transition-fast);
      box-sizing: border-box;
    }

    .form-field input:focus {
      border-color: var(--primary-500);
      box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
    }

    .form-field input::placeholder {
      color: var(--gray-400);
    }

    .form-actions {
      display: flex;
      justify-content: flex-end;
      gap: 12px;
      padding-top: 20px;
      border-top: 1px solid var(--gray-100);
    }

    /* Table Card */
    .table-card {
      background: white;
      border-radius: var(--radius-lg);
      box-shadow: var(--card-shadow);
      overflow: hidden;
    }

    .table-wrapper {
      overflow-x: auto;
    }

    table {
      width: 100%;
      border-collapse: collapse;
    }

    thead th {
      text-align: left;
      padding: 12px 24px;
      background: var(--gray-50);
      color: var(--gray-500);
      font-size: var(--font-size-xs);
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      border-bottom: 1px solid var(--gray-200);
      white-space: nowrap;
    }

    .th-actions {
      text-align: right;
    }

    tbody td {
      padding: 16px 24px;
      border-bottom: 1px solid var(--gray-100);
      font-size: var(--font-size-sm);
      color: var(--gray-600);
      vertical-align: middle;
    }

    tbody tr:last-child td {
      border-bottom: none;
    }

    tbody tr:hover {
      background: var(--gray-50);
    }

    .td-name {
      font-weight: 600;
      color: var(--gray-900);
    }

    .td-email {
      color: var(--gray-500);
    }

    .td-actions {
      text-align: right;
      white-space: nowrap;
    }

    /* Score Badge */
    .score-badge {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-width: 32px;
      padding: 2px 10px;
      background: var(--info-50);
      color: var(--info-500);
      border-radius: var(--radius-full);
      font-size: var(--font-size-xs);
      font-weight: 600;
    }

    /* Status Badges */
    .status-badge {
      display: inline-flex;
      align-items: center;
      padding: 4px 12px;
      border-radius: var(--radius-full);
      font-size: var(--font-size-xs);
      font-weight: 500;
      text-transform: capitalize;
    }

    .status-new {
      background: var(--success-50);
      color: var(--success-500);
    }

    .status-contacted {
      background: var(--warning-50);
      color: var(--warning-500);
    }

    .status-qualified {
      background: var(--info-50);
      color: var(--info-500);
    }

    .status-converted {
      background: #f3e8ff;
      color: #7c3aed;
    }

    /* Empty State */
    .empty-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 72px 24px;
      text-align: center;
    }

    .empty-state-icon {
      width: 80px;
      height: 80px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: var(--gray-50);
      border-radius: var(--radius-full);
      color: var(--gray-400);
      margin-bottom: 16px;
    }

    .empty-state-title {
      font-size: var(--font-size-base);
      font-weight: 600;
      color: var(--gray-700);
      margin: 0 0 4px 0;
    }

    .empty-state-description {
      font-size: var(--font-size-sm);
      color: var(--gray-400);
    }

    /* Responsive */
    @media (max-width: 768px) {
      .leads-page {
        padding: 20px 16px;
      }

      .page-header {
        flex-direction: column;
        align-items: flex-start;
        gap: 16px;
      }

      .form-row {
        grid-template-columns: 1fr;
        gap: 16px;
      }

      .form-card-body {
        padding: 20px;
      }

      thead th,
      tbody td {
        padding: 12px 16px;
      }
    }
  `]
})
export class LeadsComponent implements OnInit {
  leads: Lead[] = [];
  showForm = false;
  newLead = { name: '', email: '', phone: '', source: '', score: 0 };

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.loadLeads();
  }

  loadLeads(): void {
    this.api.get<any>('/leads').subscribe(res => {
      this.leads = res.data?.content || [];
    });
  }

  createLead(): void {
    this.api.post('/leads', this.newLead).subscribe(() => {
      this.showForm = false;
      this.newLead = { name: '', email: '', phone: '', source: '', score: 0 };
      this.loadLeads();
    });
  }

  deleteLead(id: string): void {
    this.api.delete(`/leads/${id}`).subscribe(() => this.loadLeads());
  }
}
