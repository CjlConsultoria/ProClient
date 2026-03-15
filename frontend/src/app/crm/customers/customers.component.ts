import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/services/api.service';

@Component({
  selector: 'app-customers',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page">
      <div class="page-header">
        <div>
          <h1>Clientes</h1>
          <p class="page-subtitle">Gerenciamento de clientes</p>
        </div>
        <button (click)="showForm = !showForm" class="btn btn-primary">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          Novo Cliente
        </button>
      </div>

      <div *ngIf="showForm" class="card form-card">
        <div class="card-header">
          <h3>Novo Cliente</h3>
        </div>
        <div class="card-body">
          <form (ngSubmit)="create()">
            <div class="form-grid">
              <div class="form-group">
                <label>Nome</label>
                <input [(ngModel)]="form.name" name="name" placeholder="Nome do cliente" required>
              </div>
              <div class="form-group">
                <label>Email</label>
                <input [(ngModel)]="form.email" name="email" placeholder="email@exemplo.com">
              </div>
              <div class="form-group">
                <label>Telefone</label>
                <input [(ngModel)]="form.phone" name="phone" placeholder="(11) 99999-9999">
              </div>
            </div>
            <div class="form-group">
              <label>Notas</label>
              <textarea [(ngModel)]="form.notes" name="notes" placeholder="Observacoes sobre o cliente" rows="3"></textarea>
            </div>
            <div class="form-actions">
              <button type="button" (click)="showForm = false" class="btn btn-ghost">Cancelar</button>
              <button type="submit" class="btn btn-primary">Salvar Cliente</button>
            </div>
          </form>
        </div>
      </div>

      <div class="card">
        <div class="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Nome</th>
                <th>Email</th>
                <th>Telefone</th>
                <th>Criado em</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let c of customers">
                <td class="td-primary">{{ c.name }}</td>
                <td>{{ c.email }}</td>
                <td>{{ c.phone }}</td>
                <td>{{ c.createdAt | date:'dd/MM/yyyy' }}</td>
                <td class="td-actions">
                  <button (click)="remove(c.id)" class="btn-icon btn-icon-danger" title="Excluir">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div *ngIf="customers.length === 0" class="empty-state">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
          <p>Nenhum cliente encontrado</p>
          <span>Clique em "Novo Cliente" para comecar</span>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .page { max-width: 1200px; }
    .page-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 24px; }
    .page-header h1 { font-size: var(--font-size-2xl); font-weight: 700; color: var(--gray-900); margin-bottom: 4px; letter-spacing: -0.02em; }
    .page-subtitle { color: var(--gray-500); font-size: var(--font-size-sm); }

    .btn { display: inline-flex; align-items: center; gap: 8px; padding: 10px 18px; border-radius: var(--radius-md); font-size: var(--font-size-sm); font-weight: 500; cursor: pointer; border: none; transition: all var(--transition-fast); }
    .btn-primary { background: var(--primary-600); color: white; }
    .btn-primary:hover { background: var(--primary-700); }
    .btn-ghost { background: transparent; color: var(--gray-600); border: 1px solid var(--gray-300); }
    .btn-ghost:hover { background: var(--gray-50); }

    .card { background: var(--card-bg); border: 1px solid var(--card-border); border-radius: var(--card-radius); overflow: hidden; }
    .card-header { padding: 20px 24px; border-bottom: 1px solid var(--card-border); }
    .card-header h3 { font-size: var(--font-size-md); font-weight: 600; color: var(--gray-900); }
    .card-body { padding: 24px; }
    .form-card { margin-bottom: 20px; }

    .form-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-bottom: 20px; }
    .form-group label { display: block; margin-bottom: 6px; font-size: var(--font-size-sm); font-weight: 500; color: var(--gray-700); }
    .form-group input, .form-group textarea {
      width: 100%; padding: 10px 14px; border: 1px solid var(--gray-300); border-radius: var(--radius-md);
      font-size: var(--font-size-sm); color: var(--gray-900); background: white; outline: none; transition: all var(--transition-fast);
      font-family: inherit;
    }
    .form-group textarea { resize: vertical; }
    .form-group input:focus, .form-group textarea:focus { border-color: var(--primary-500); box-shadow: var(--focus-ring); }
    .form-group input::placeholder, .form-group textarea::placeholder { color: var(--gray-400); }
    .form-actions { display: flex; justify-content: flex-end; gap: 12px; padding-top: 8px; border-top: 1px solid var(--gray-100); }

    .table-wrapper { overflow-x: auto; }
    table { width: 100%; border-collapse: collapse; }
    th { text-align: left; padding: 12px 20px; background: var(--gray-50); color: var(--gray-500); font-size: var(--font-size-xs); font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; border-bottom: 1px solid var(--card-border); }
    td { padding: 14px 20px; border-bottom: 1px solid var(--gray-100); font-size: var(--font-size-sm); color: var(--gray-600); }
    .td-primary { font-weight: 500; color: var(--gray-900); }
    .td-actions { text-align: right; }
    tbody tr:hover { background: var(--gray-25); }
    tbody tr:last-child td { border-bottom: none; }

    .btn-icon { width: 32px; height: 32px; border-radius: var(--radius-md); display: inline-flex; align-items: center; justify-content: center; border: none; cursor: pointer; transition: all var(--transition-fast); background: transparent; }
    .btn-icon-danger { color: var(--gray-400); }
    .btn-icon-danger:hover { background: var(--danger-50); color: var(--danger-600); }

    .empty-state { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 60px 20px; color: var(--gray-400); }
    .empty-state p { font-size: var(--font-size-base); font-weight: 500; color: var(--gray-600); margin: 8px 0 0; }
    .empty-state span { font-size: var(--font-size-sm); }

    @media (max-width: 768px) { .form-grid { grid-template-columns: 1fr; } }
  `]
})
export class CustomersComponent implements OnInit {
  customers: any[] = [];
  showForm = false;
  form = { name: '', email: '', phone: '', notes: '' };

  constructor(private api: ApiService) {}

  ngOnInit(): void { this.load(); }

  load(): void {
    this.api.get<any>('/customers').subscribe(res => {
      this.customers = res.data?.content || [];
    });
  }

  create(): void {
    this.api.post('/customers', this.form).subscribe(() => {
      this.showForm = false;
      this.form = { name: '', email: '', phone: '', notes: '' };
      this.load();
    });
  }

  remove(id: string): void {
    this.api.delete(`/customers/${id}`).subscribe(() => this.load());
  }
}
