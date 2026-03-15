import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="auth-page">
      <div class="auth-left">
        <div class="auth-left-content">
          <div class="auth-logo">
            <div class="logo-icon">
              <svg width="36" height="36" viewBox="0 0 32 32" fill="none">
                <rect width="32" height="32" rx="8" fill="url(#pcGradL)"/>
                <text x="16" y="21.5" text-anchor="middle" fill="white" font-family="Inter, sans-serif" font-weight="800" font-size="15">PC</text>
                <defs><linearGradient id="pcGradL" x1="0" y1="0" x2="32" y2="32"><stop stop-color="#818cf8"/><stop offset="1" stop-color="#6366f1"/></linearGradient></defs>
              </svg>
            </div>
            <span class="logo-text">ProClient</span>
          </div>
          <h2>Gerencie seu negocio de forma inteligente</h2>
          <p class="left-desc">CRM, agendamentos, automacoes e mensagens em uma unica plataforma.</p>
          <div class="auth-features">
            <div class="feature-item">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
              <span>Pipeline de vendas completo</span>
            </div>
            <div class="feature-item">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
              <span>Automacoes inteligentes</span>
            </div>
            <div class="feature-item">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
              <span>Integracoes WhatsApp e Email</span>
            </div>
          </div>
        </div>
      </div>

      <div class="auth-right">
        <div class="auth-card">
          <div class="auth-header">
            <h1>Bem-vindo de volta</h1>
            <p>Entre com suas credenciais para acessar sua conta</p>
          </div>

          <div *ngIf="error" class="alert alert-error">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>
            {{ error }}
          </div>

          <form (ngSubmit)="onSubmit()">
            <div class="form-group">
              <label for="email">Email</label>
              <div class="input-wrapper">
                <svg class="input-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                <input id="email" type="email" [(ngModel)]="email" name="email" required placeholder="seu@email.com" autocomplete="email">
              </div>
            </div>
            <div class="form-group">
              <label for="password">Senha</label>
              <div class="input-wrapper">
                <svg class="input-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                <input id="password" type="password" [(ngModel)]="password" name="password" required placeholder="Sua senha" autocomplete="current-password">
              </div>
            </div>
            <button type="submit" [disabled]="loading" class="btn-submit">
              <span *ngIf="!loading">Entrar</span>
              <span *ngIf="loading" class="btn-loading"><span class="spinner"></span>Entrando...</span>
            </button>
          </form>

          <div class="auth-footer">
            <span>Nao tem conta?</span>
            <a routerLink="/register">Criar conta gratuita</a>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .auth-page { display: flex; min-height: 100vh; }
    .auth-left {
      flex: 1; background: linear-gradient(135deg, var(--gray-900) 0%, #1e1b4b 50%, var(--primary-900) 100%);
      display: flex; align-items: center; justify-content: center; padding: 48px;
      position: relative; overflow: hidden;
    }
    .auth-left::before {
      content: ''; position: absolute; top: -50%; right: -20%; width: 600px; height: 600px;
      background: radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 70%); border-radius: 50%;
    }
    .auth-left-content { position: relative; z-index: 1; max-width: 480px; color: white; }
    .auth-logo { display: flex; align-items: center; gap: 12px; margin-bottom: 48px; }
    .logo-icon {
      width: 44px; height: 44px; background: rgba(255,255,255,0.1);
      border-radius: var(--radius-lg); display: flex; align-items: center; justify-content: center;
    }
    .logo-text { font-size: var(--font-size-xl); font-weight: 700; letter-spacing: -0.02em; }
    .auth-left-content h2 { font-size: 2.25rem; font-weight: 800; line-height: 1.2; margin-bottom: 16px; letter-spacing: -0.02em; }
    .left-desc { font-size: var(--font-size-lg); color: rgba(255,255,255,0.65); line-height: 1.6; margin-bottom: 40px; }
    .auth-features { display: flex; flex-direction: column; gap: 16px; }
    .feature-item { display: flex; align-items: center; gap: 12px; color: rgba(255,255,255,0.8); font-size: var(--font-size-base); }
    .feature-item svg { color: var(--primary-400); flex-shrink: 0; }
    .auth-right { flex: 1; display: flex; align-items: center; justify-content: center; padding: 48px; background: var(--gray-50); }
    .auth-card { width: 100%; max-width: 420px; }
    .auth-header { margin-bottom: 32px; }
    .auth-header h1 { font-size: var(--font-size-2xl); font-weight: 700; color: var(--gray-900); margin-bottom: 8px; letter-spacing: -0.02em; }
    .auth-header p { color: var(--gray-500); font-size: var(--font-size-base); }
    .alert { display: flex; align-items: center; gap: 10px; padding: 12px 16px; border-radius: var(--radius-md); font-size: var(--font-size-sm); margin-bottom: 24px; }
    .alert-error { background: var(--danger-50); color: var(--danger-700); border: 1px solid var(--danger-100); }
    .alert svg { flex-shrink: 0; }
    .form-group { margin-bottom: 20px; }
    .form-group label { display: block; margin-bottom: 6px; font-size: var(--font-size-sm); font-weight: 500; color: var(--gray-700); }
    .input-wrapper { position: relative; }
    .input-icon { position: absolute; left: 14px; top: 50%; transform: translateY(-50%); width: 18px; height: 18px; color: var(--gray-400); pointer-events: none; }
    .input-wrapper input {
      width: 100%; padding: 11px 14px 11px 42px; border: 1px solid var(--gray-300);
      border-radius: var(--radius-md); font-size: var(--font-size-base); color: var(--gray-900);
      background: white; transition: all var(--transition-fast); outline: none;
    }
    .input-wrapper input::placeholder { color: var(--gray-400); }
    .input-wrapper input:focus { border-color: var(--primary-500); box-shadow: var(--focus-ring); }
    .btn-submit {
      width: 100%; padding: 12px; background: var(--primary-600); color: white;
      border: none; border-radius: var(--radius-md); font-size: var(--font-size-base);
      font-weight: 600; cursor: pointer; transition: all var(--transition-fast); margin-top: 4px;
    }
    .btn-submit:hover:not(:disabled) { background: var(--primary-700); }
    .btn-submit:disabled { opacity: 0.7; cursor: not-allowed; }
    .btn-loading { display: flex; align-items: center; justify-content: center; gap: 8px; }
    .spinner {
      width: 16px; height: 16px; border: 2px solid rgba(255,255,255,0.3);
      border-top-color: white; border-radius: 50%; animation: spin 0.6s linear infinite;
    }
    @keyframes spin { to { transform: rotate(360deg); } }
    .auth-footer { margin-top: 24px; text-align: center; font-size: var(--font-size-sm); color: var(--gray-500); }
    .auth-footer a { color: var(--primary-600); font-weight: 500; margin-left: 4px; }
    .auth-footer a:hover { color: var(--primary-700); }
    @media (max-width: 1024px) { .auth-left { display: none; } .auth-right { padding: 24px; } }
  `]
})
export class LoginComponent {
  email = '';
  password = '';
  loading = false;
  error = '';

  constructor(private authService: AuthService, private router: Router) {}

  onSubmit(): void {
    this.loading = true;
    this.error = '';

    this.authService.login({ email: this.email, password: this.password }).subscribe({
      next: () => {
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        this.loading = false;
        this.error = err.error?.message || 'Email ou senha incorretos';
      }
    });
  }
}
