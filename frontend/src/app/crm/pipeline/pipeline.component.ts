import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/services/api.service';

@Component({
  selector: 'app-pipeline',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="pipeline-page">
      <div class="page-header">
        <div class="header-content">
          <div class="header-top-row">
            <div>
              <h1 class="page-title">Pipeline de Vendas</h1>
              <p class="page-subtitle">Visualize e gerencie suas oportunidades de negocio</p>
            </div>
            <button class="new-deal-btn" (click)="showForm = !showForm">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <line x1="12" y1="5" x2="12" y2="19"/>
                <line x1="5" y1="12" x2="19" y2="12"/>
              </svg>
              Novo Negocio
            </button>
          </div>
        </div>
      </div>

      <div class="new-deal-form" *ngIf="showForm">
        <h3 class="form-title">Criar Novo Negocio</h3>
        <div class="form-grid">
          <div class="form-group">
            <label class="form-label">Titulo</label>
            <input class="form-input" type="text" [(ngModel)]="newDeal.title" placeholder="Nome do negocio" />
          </div>
          <div class="form-group">
            <label class="form-label">Valor (R$)</label>
            <input class="form-input" type="number" [(ngModel)]="newDeal.value" placeholder="0.00" />
          </div>
          <div class="form-group">
            <label class="form-label">Etapa</label>
            <select class="form-input" [(ngModel)]="newDeal.pipelineStageId">
              <option value="" disabled>Selecione uma etapa</option>
              <option *ngFor="let stage of stages" [value]="stage.id">{{ stage.name }}</option>
            </select>
          </div>
        </div>
        <div class="form-actions">
          <button class="btn-cancel" (click)="showForm = false">Cancelar</button>
          <button class="btn-submit" (click)="createDeal()">Criar Negocio</button>
        </div>
      </div>

      <div class="pipeline-board">
        <div class="pipeline-column" *ngFor="let stage of stages">
          <div class="column-header" [style.border-top-color]="stage.color">
            <div class="column-title-row">
              <h3 class="column-name">{{ stage.name }}</h3>
              <span class="column-badge" [style.background]="stage.color + '18'" [style.color]="stage.color">
                {{ stage.deals.length }}
              </span>
            </div>
          </div>

          <div class="deals-list">
            <div class="deal-card" *ngFor="let deal of stage.deals">
              <h4 class="deal-title">{{ deal.title }}</h4>
              <p class="deal-value">R$ {{ deal.value | number:'1.2-2' }}</p>
              <div class="deal-footer">
                <span class="deal-lead">
                  <svg class="deal-lead-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                    <circle cx="12" cy="7" r="4"/>
                  </svg>
                  {{ deal.leadName }}
                </span>
              </div>
            </div>

            <div *ngIf="stage.deals.length === 0" class="empty-stage">
              <svg class="empty-icon" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                <line x1="12" y1="8" x2="12" y2="16"/>
                <line x1="8" y1="12" x2="16" y2="12"/>
              </svg>
              <span class="empty-text">Nenhum negocio nesta etapa</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    :host {
      display: block;
      width: 100%;
      height: 100%;
    }

    .pipeline-page {
      padding: 32px;
      height: 100%;
      display: flex;
      flex-direction: column;
    }

    /* ---- Page Header ---- */
    .page-header {
      margin-bottom: 28px;
    }

    .header-content {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .header-top-row {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
    }

    .page-title {
      font-size: var(--font-size-2xl, 1.5rem);
      font-weight: 700;
      color: var(--gray-900, #111827);
      margin: 0;
      letter-spacing: -0.025em;
    }

    .page-subtitle {
      font-size: var(--font-size-sm, 0.875rem);
      color: var(--gray-500, #6b7280);
      margin: 0;
      font-weight: 400;
    }

    .new-deal-btn {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 10px 20px;
      background: var(--primary-500, #6366f1);
      color: white;
      border: none;
      border-radius: var(--radius-md, 8px);
      font-size: var(--font-size-sm, 0.875rem);
      font-weight: 600;
      cursor: pointer;
      transition: background 0.2s ease;
      white-space: nowrap;
    }

    .new-deal-btn:hover {
      background: var(--primary-600, #4f46e5);
    }

    /* ---- New Deal Form ---- */
    .new-deal-form {
      background: white;
      border: 1px solid var(--gray-200, #e5e7eb);
      border-radius: var(--radius-lg, 12px);
      padding: 24px;
      margin-bottom: 24px;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06), 0 1px 2px rgba(0, 0, 0, 0.04);
    }

    .form-title {
      margin: 0 0 20px;
      font-size: var(--font-size-base, 1rem);
      font-weight: 600;
      color: var(--gray-900, #111827);
    }

    .form-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 16px;
      margin-bottom: 20px;
    }

    .form-group {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .form-label {
      font-size: var(--font-size-sm, 0.875rem);
      font-weight: 500;
      color: var(--gray-700, #374151);
    }

    .form-input {
      padding: 10px 12px;
      border: 1px solid var(--gray-300, #d1d5db);
      border-radius: var(--radius-md, 8px);
      font-size: var(--font-size-sm, 0.875rem);
      color: var(--gray-900, #111827);
      background: white;
      transition: border-color 0.2s ease;
      outline: none;
    }

    .form-input:focus {
      border-color: var(--primary-500, #6366f1);
      box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
    }

    .form-actions {
      display: flex;
      justify-content: flex-end;
      gap: 12px;
    }

    .btn-cancel {
      padding: 10px 20px;
      background: white;
      color: var(--gray-700, #374151);
      border: 1px solid var(--gray-300, #d1d5db);
      border-radius: var(--radius-md, 8px);
      font-size: var(--font-size-sm, 0.875rem);
      font-weight: 500;
      cursor: pointer;
      transition: background 0.2s ease;
    }

    .btn-cancel:hover {
      background: var(--gray-50, #f9fafb);
    }

    .btn-submit {
      padding: 10px 20px;
      background: var(--primary-500, #6366f1);
      color: white;
      border: none;
      border-radius: var(--radius-md, 8px);
      font-size: var(--font-size-sm, 0.875rem);
      font-weight: 600;
      cursor: pointer;
      transition: background 0.2s ease;
    }

    .btn-submit:hover {
      background: var(--primary-600, #4f46e5);
    }

    /* ---- Pipeline Board ---- */
    .pipeline-board {
      display: flex;
      gap: 20px;
      overflow-x: auto;
      flex: 1;
      padding-bottom: 16px;
      scrollbar-width: thin;
      scrollbar-color: var(--gray-300, #d1d5db) transparent;
    }

    .pipeline-board::-webkit-scrollbar {
      height: 6px;
    }

    .pipeline-board::-webkit-scrollbar-track {
      background: transparent;
    }

    .pipeline-board::-webkit-scrollbar-thumb {
      background: var(--gray-300, #d1d5db);
      border-radius: 3px;
    }

    /* ---- Column ---- */
    .pipeline-column {
      min-width: 300px;
      max-width: 340px;
      flex: 1;
      background: var(--gray-50, #f9fafb);
      border-radius: var(--radius-lg, 12px);
      display: flex;
      flex-direction: column;
      border: 1px solid var(--gray-200, #e5e7eb);
    }

    .column-header {
      padding: 16px 20px;
      border-top: 3px solid transparent;
      border-radius: var(--radius-lg, 12px) var(--radius-lg, 12px) 0 0;
      background: white;
      border-bottom: 1px solid var(--gray-200, #e5e7eb);
    }

    .column-title-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .column-name {
      margin: 0;
      font-size: var(--font-size-sm, 0.875rem);
      font-weight: 600;
      color: var(--gray-700, #374151);
      text-transform: uppercase;
      letter-spacing: 0.04em;
    }

    .column-badge {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-width: 24px;
      height: 24px;
      padding: 0 8px;
      border-radius: 9999px;
      font-size: var(--font-size-xs, 0.75rem);
      font-weight: 700;
    }

    /* ---- Deals List ---- */
    .deals-list {
      padding: 12px;
      flex: 1;
      min-height: 240px;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    /* ---- Deal Card ---- */
    .deal-card {
      background: white;
      border-radius: var(--radius-md, 8px);
      padding: 16px;
      box-shadow: var(--card-shadow, 0 1px 3px rgba(0, 0, 0, 0.06), 0 1px 2px rgba(0, 0, 0, 0.04));
      cursor: grab;
      transition: transform 0.2s ease, box-shadow 0.2s ease;
      border: 1px solid var(--gray-100, #f3f4f6);
    }

    .deal-card:hover {
      transform: translateY(-2px);
      box-shadow: var(--card-shadow-lg, 0 10px 15px -3px rgba(0, 0, 0, 0.08), 0 4px 6px -2px rgba(0, 0, 0, 0.04));
      border-color: var(--gray-200, #e5e7eb);
    }

    .deal-card:active {
      cursor: grabbing;
    }

    .deal-title {
      margin: 0 0 8px;
      font-size: var(--font-size-sm, 0.875rem);
      font-weight: 600;
      color: var(--gray-900, #111827);
      line-height: 1.4;
    }

    .deal-value {
      margin: 0 0 12px;
      font-size: var(--font-size-base, 1rem);
      font-weight: 700;
      color: var(--success-500, #22c55e);
      letter-spacing: -0.01em;
    }

    .deal-footer {
      display: flex;
      align-items: center;
      padding-top: 10px;
      border-top: 1px solid var(--gray-100, #f3f4f6);
    }

    .deal-lead {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      color: var(--gray-500, #6b7280);
      font-size: var(--font-size-xs, 0.75rem);
      font-weight: 500;
    }

    .deal-lead-icon {
      opacity: 0.6;
      flex-shrink: 0;
    }

    /* ---- Empty Stage ---- */
    .empty-stage {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 12px;
      flex: 1;
      margin: 8px 0;
      padding: 40px 24px;
      border: 2px dashed var(--gray-200, #e5e7eb);
      border-radius: var(--radius-md, 8px);
    }

    .empty-icon {
      color: var(--gray-300, #d1d5db);
    }

    .empty-text {
      color: var(--gray-400, #9ca3af);
      font-size: var(--font-size-sm, 0.875rem);
      font-weight: 500;
    }
  `]
})
export class PipelineComponent implements OnInit {
  stages: any[] = [];
  deals: any[] = [];
  showForm = false;
  newDeal = { title: '', value: 0, pipelineStageId: '' };

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.loadPipeline();
  }

  loadPipeline(): void {
    this.api.get<any>('/pipelines/default').subscribe({
      next: res => {
        this.stages = (res.data.stages || []).map((s: any) => ({
          ...s,
          deals: []
        }));
        this.loadDeals();
      },
      error: () => {
        // Fallback if no pipeline exists
        this.stages = [
          { id: null, name: 'Novo', color: '#3b82f6', deals: [] },
          { id: null, name: 'Contato', color: '#f59e0b', deals: [] },
          { id: null, name: 'Proposta', color: '#8b5cf6', deals: [] },
          { id: null, name: 'Negociacao', color: '#06b6d4', deals: [] },
          { id: null, name: 'Fechado', color: '#10b981', deals: [] }
        ];
      }
    });
  }

  loadDeals(): void {
    this.api.get<any[]>('/deals/all').subscribe(res => {
      const deals = res.data || [];
      // Clear deals from stages
      this.stages.forEach(s => s.deals = []);
      // Map deals to stages
      deals.forEach((deal: any) => {
        const stage = this.stages.find(s => s.id === deal.pipelineStageId);
        if (stage) {
          stage.deals.push(deal);
        }
      });
    });
  }

  createDeal(): void {
    if (!this.newDeal.title) return;
    this.api.post('/deals', this.newDeal).subscribe(() => {
      this.newDeal = { title: '', value: 0, pipelineStageId: this.stages[0]?.id || '' };
      this.showForm = false;
      this.loadDeals();
    });
  }
}
