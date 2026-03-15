import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="auth-page">
      <div class="auth-left">
        <div class="auth-left-content">
          <div class="auth-logo">
            <div class="logo-icon">
              <svg width="36" height="36" viewBox="0 0 32 32" fill="none">
                <rect width="32" height="32" rx="8" fill="url(#pcGradR)"/>
                <text x="16" y="21.5" text-anchor="middle" fill="white" font-family="Inter, sans-serif" font-weight="800" font-size="15">PC</text>
                <defs><linearGradient id="pcGradR" x1="0" y1="0" x2="32" y2="32"><stop stop-color="#818cf8"/><stop offset="1" stop-color="#6366f1"/></linearGradient></defs>
              </svg>
            </div>
            <span class="logo-text">ProClient</span>
          </div>
          <h2>Comece a transformar seu negocio hoje</h2>
          <p class="left-desc">Junte-se a milhares de empresas que ja usam o ProClient para crescer.</p>
          <div class="auth-features">
            <div class="feature-item">
              <div class="feature-icon-wrap">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
              </div>
              <div class="feature-text">
                <span class="feature-title">Teste gratuito por 14 dias</span>
                <span class="feature-sub">Explore todas as funcionalidades sem compromisso</span>
              </div>
            </div>
            <div class="feature-item">
              <div class="feature-icon-wrap">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
              </div>
              <div class="feature-text">
                <span class="feature-title">Sem necessidade de cartao</span>
                <span class="feature-sub">Comece agora, pague depois se quiser</span>
              </div>
            </div>
            <div class="feature-item">
              <div class="feature-icon-wrap">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
              </div>
              <div class="feature-text">
                <span class="feature-title">Cancele quando quiser</span>
                <span class="feature-sub">Sem contratos ou taxas de cancelamento</span>
              </div>
            </div>
          </div>
        </div>
        <div class="auth-left-footer">
          <span>Usado por mais de 2.000 empresas</span>
        </div>
      </div>

      <div class="auth-right">
        <div class="auth-card">
          <div class="auth-header">
            <div class="auth-header-badge">Comece gratis</div>
            <h1>Criar conta</h1>
            <p>Preencha seus dados para comecar</p>
          </div>

          <div *ngIf="error" class="alert alert-error">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>
            {{ error }}
          </div>

          <form (ngSubmit)="onSubmit()">
            <div class="form-row">
              <div class="form-group">
                <label for="name">Nome completo</label>
                <div class="input-wrapper">
                  <svg class="input-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                  <input id="name" type="text" [(ngModel)]="name" name="name" required placeholder="Seu nome">
                </div>
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label for="email">Email</label>
                <div class="input-wrapper">
                  <svg class="input-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                  <input id="email" type="email" [(ngModel)]="email" name="email" required placeholder="seu@email.com">
                </div>
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label for="phone">Telefone <span class="label-optional">(opcional)</span></label>
                <div class="input-wrapper">
                  <svg class="input-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                  <input id="phone" type="tel" [(ngModel)]="phone" name="phone" placeholder="(11) 99999-9999">
                </div>
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label for="password">Senha</label>
                <div class="input-wrapper">
                  <svg class="input-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                  <input id="password" type="password" [(ngModel)]="password" name="password" required placeholder="Minimo 8 caracteres" minlength="8">
                </div>
                <div class="password-hint">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>
                  Use pelo menos 8 caracteres com letras e numeros
                </div>
              </div>
            </div>
            <button type="submit" [disabled]="loading" class="btn-submit">
              <span *ngIf="!loading">
                Criar conta
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14"/><path d="M12 5l7 7-7 7"/></svg>
              </span>
              <span *ngIf="loading" class="btn-loading"><span class="spinner"></span>Criando conta...</span>
            </button>
          </form>

          <div class="auth-divider">
            <span>ou</span>
          </div>

          <div class="auth-footer">
            <span>Ja tem conta?</span>
            <a routerLink="/login">Fazer login</a>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    :host { display: block; }

    .auth-page {
      display: flex;
      min-height: 100vh;
      font-family: inherit;
    }

    /* ---- Left Panel ---- */
    .auth-left {
      flex: 1;
      background: linear-gradient(145deg, var(--gray-900) 0%, #1e1b4b 40%, var(--primary-900) 100%);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 48px;
      position: relative;
      overflow: hidden;
    }

    .auth-left::before {
      content: '';
      position: absolute;
      top: -40%;
      right: -15%;
      width: 700px;
      height: 700px;
      background: radial-gradient(circle, rgba(99,102,241,0.18) 0%, transparent 65%);
      border-radius: 50%;
      pointer-events: none;
    }

    .auth-left::after {
      content: '';
      position: absolute;
      bottom: -30%;
      left: -10%;
      width: 500px;
      height: 500px;
      background: radial-gradient(circle, rgba(139,92,246,0.12) 0%, transparent 65%);
      border-radius: 50%;
      pointer-events: none;
    }

    .auth-left-content {
      position: relative;
      z-index: 1;
      max-width: 480px;
      color: white;
    }

    .auth-logo {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 48px;
    }

    .logo-icon {
      width: 48px;
      height: 48px;
      background: rgba(255,255,255,0.1);
      backdrop-filter: blur(8px);
      border-radius: var(--radius-lg);
      display: flex;
      align-items: center;
      justify-content: center;
      border: 1px solid rgba(255,255,255,0.08);
    }

    .logo-text {
      font-size: 1.25rem;
      font-weight: 700;
      letter-spacing: -0.02em;
    }

    .auth-left-content h2 {
      font-size: 2.25rem;
      font-weight: 800;
      line-height: 1.15;
      margin-bottom: 16px;
      letter-spacing: -0.025em;
    }

    .left-desc {
      font-size: 1.0625rem;
      color: rgba(255,255,255,0.6);
      line-height: 1.65;
      margin-bottom: 44px;
    }

    .auth-features {
      display: flex;
      flex-direction: column;
      gap: 20px;
    }

    .feature-item {
      display: flex;
      align-items: flex-start;
      gap: 14px;
    }

    .feature-icon-wrap {
      width: 36px;
      height: 36px;
      min-width: 36px;
      background: rgba(99,102,241,0.2);
      border: 1px solid rgba(99,102,241,0.25);
      border-radius: var(--radius-md);
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--primary-400, #818cf8);
    }

    .feature-text {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .feature-title {
      font-size: var(--font-size-base);
      font-weight: 600;
      color: rgba(255,255,255,0.92);
    }

    .feature-sub {
      font-size: var(--font-size-sm);
      color: rgba(255,255,255,0.45);
      line-height: 1.4;
    }

    .auth-left-footer {
      position: absolute;
      bottom: 32px;
      left: 0;
      right: 0;
      text-align: center;
      z-index: 1;
    }

    .auth-left-footer span {
      font-size: var(--font-size-sm);
      color: rgba(255,255,255,0.35);
      letter-spacing: 0.02em;
    }

    /* ---- Right Panel ---- */
    .auth-right {
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 48px;
      background: var(--gray-50);
    }

    .auth-card {
      width: 100%;
      max-width: 440px;
    }

    .auth-header {
      margin-bottom: 32px;
    }

    .auth-header-badge {
      display: inline-flex;
      align-items: center;
      padding: 4px 12px;
      background: var(--primary-50, #eef2ff);
      color: var(--primary-700, #4338ca);
      font-size: 0.75rem;
      font-weight: 600;
      border-radius: 100px;
      margin-bottom: 16px;
      letter-spacing: 0.02em;
      text-transform: uppercase;
    }

    .auth-header h1 {
      font-size: var(--font-size-2xl);
      font-weight: 700;
      color: var(--gray-900);
      margin-bottom: 8px;
      letter-spacing: -0.02em;
    }

    .auth-header p {
      color: var(--gray-500);
      font-size: var(--font-size-base);
      line-height: 1.5;
    }

    /* ---- Alert ---- */
    .alert {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 12px 16px;
      border-radius: var(--radius-md);
      font-size: var(--font-size-sm);
      margin-bottom: 24px;
      line-height: 1.4;
    }

    .alert-error {
      background: var(--danger-50);
      color: var(--danger-700);
      border: 1px solid var(--danger-100);
    }

    .alert svg {
      flex-shrink: 0;
    }

    /* ---- Form ---- */
    .form-row {
      margin-bottom: 18px;
    }

    .form-group {
      display: flex;
      flex-direction: column;
    }

    .form-group label {
      display: block;
      margin-bottom: 6px;
      font-size: var(--font-size-sm);
      font-weight: 500;
      color: var(--gray-700);
    }

    .label-optional {
      font-weight: 400;
      color: var(--gray-400);
    }

    .input-wrapper {
      position: relative;
    }

    .input-icon {
      position: absolute;
      left: 14px;
      top: 50%;
      transform: translateY(-50%);
      width: 18px;
      height: 18px;
      color: var(--gray-400);
      pointer-events: none;
      transition: color var(--transition-fast);
    }

    .input-wrapper input {
      width: 100%;
      padding: 11px 14px 11px 42px;
      border: 1px solid var(--gray-300);
      border-radius: var(--radius-md);
      font-size: var(--font-size-base);
      color: var(--gray-900);
      background: white;
      transition: all var(--transition-fast);
      outline: none;
      line-height: 1.5;
    }

    .input-wrapper input::placeholder {
      color: var(--gray-400);
    }

    .input-wrapper input:focus {
      border-color: var(--primary-500);
      box-shadow: var(--focus-ring);
    }

    .input-wrapper input:focus ~ .input-icon,
    .input-wrapper:focus-within .input-icon {
      color: var(--primary-500);
    }

    .password-hint {
      display: flex;
      align-items: center;
      gap: 6px;
      margin-top: 6px;
      font-size: 0.75rem;
      color: var(--gray-400);
      line-height: 1.4;
    }

    .password-hint svg {
      flex-shrink: 0;
      color: var(--gray-400);
    }

    /* ---- Submit Button ---- */
    .btn-submit {
      width: 100%;
      padding: 12px 20px;
      background: var(--primary-600);
      color: white;
      border: none;
      border-radius: var(--radius-md);
      font-size: var(--font-size-base);
      font-weight: 600;
      cursor: pointer;
      transition: all var(--transition-fast);
      margin-top: 6px;
      line-height: 1.5;
    }

    .btn-submit span {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
    }

    .btn-submit:hover:not(:disabled) {
      background: var(--primary-700);
      transform: translateY(-1px);
      box-shadow: 0 4px 12px rgba(99,102,241,0.25);
    }

    .btn-submit:active:not(:disabled) {
      transform: translateY(0);
    }

    .btn-submit:disabled {
      opacity: 0.7;
      cursor: not-allowed;
    }

    .btn-loading {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
    }

    .spinner {
      width: 16px;
      height: 16px;
      border: 2px solid rgba(255,255,255,0.3);
      border-top-color: white;
      border-radius: 50%;
      animation: spin 0.6s linear infinite;
    }

    @keyframes spin {
      to { transform: rotate(360deg); }
    }

    /* ---- Divider ---- */
    .auth-divider {
      display: flex;
      align-items: center;
      margin: 24px 0 20px;
      gap: 16px;
    }

    .auth-divider::before,
    .auth-divider::after {
      content: '';
      flex: 1;
      height: 1px;
      background: var(--gray-200, #e5e7eb);
    }

    .auth-divider span {
      font-size: var(--font-size-sm);
      color: var(--gray-400);
      text-transform: lowercase;
    }

    /* ---- Footer ---- */
    .auth-footer {
      text-align: center;
      font-size: var(--font-size-sm);
      color: var(--gray-500);
    }

    .auth-footer a {
      color: var(--primary-600);
      font-weight: 600;
      margin-left: 4px;
      text-decoration: none;
      transition: color var(--transition-fast);
    }

    .auth-footer a:hover {
      color: var(--primary-700);
      text-decoration: underline;
    }

    /* ---- Responsive ---- */
    @media (max-width: 1024px) {
      .auth-left {
        display: none;
      }

      .auth-right {
        padding: 24px;
      }

      .auth-card {
        max-width: 400px;
      }
    }

    @media (max-width: 480px) {
      .auth-right {
        padding: 20px 16px;
      }
    }
  `]
})
export class RegisterComponent {
  name = '';
  email = '';
  phone = '';
  password = '';
  loading = false;
  error = '';

  constructor(private authService: AuthService, private router: Router) {}

  onSubmit(): void {
    this.loading = true;
    this.error = '';

    this.authService.register({
      name: this.name,
      email: this.email,
      password: this.password,
      phone: this.phone || undefined
    }).subscribe({
      next: () => {
        this.router.navigate(['/onboarding/create-company']);
      },
      error: (err) => {
        this.loading = false;
        this.error = err.error?.message || 'Erro ao criar conta';
      }
    });
  }
}
