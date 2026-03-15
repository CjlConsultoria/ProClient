import { Routes } from '@angular/router';
import { authGuard, adminGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },

  // Auth (public)
  {
    path: 'login',
    loadComponent: () => import('./auth/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'register',
    loadComponent: () => import('./auth/register/register.component').then(m => m.RegisterComponent)
  },

  // Onboarding (authenticated)
  {
    path: 'onboarding',
    canActivate: [authGuard],
    children: [
      {
        path: 'create-company',
        loadComponent: () => import('./onboarding/create-company/create-company.component').then(m => m.CreateCompanyComponent)
      },
      {
        path: 'select-plan',
        loadComponent: () => import('./onboarding/select-plan/select-plan.component').then(m => m.SelectPlanComponent)
      },
      {
        path: 'checkout',
        loadComponent: () => import('./onboarding/checkout/checkout.component').then(m => m.CheckoutComponent)
      }
    ]
  },

  // Main app (authenticated + tenant)
  {
    path: 'dashboard',
    canActivate: [authGuard],
    loadComponent: () => import('./dashboard/dashboard.component').then(m => m.DashboardComponent)
  },
  {
    path: 'crm',
    canActivate: [authGuard],
    children: [
      {
        path: 'leads',
        loadComponent: () => import('./crm/leads/leads.component').then(m => m.LeadsComponent)
      },
      {
        path: 'customers',
        loadComponent: () => import('./crm/customers/customers.component').then(m => m.CustomersComponent)
      },
      {
        path: 'pipeline',
        loadComponent: () => import('./crm/pipeline/pipeline.component').then(m => m.PipelineComponent)
      }
    ]
  },
  {
    path: 'scheduling',
    canActivate: [authGuard],
    loadComponent: () => import('./scheduling/calendar/calendar.component').then(m => m.CalendarComponent)
  },
  {
    path: 'automations',
    canActivate: [authGuard],
    loadComponent: () => import('./automation/automation.component').then(m => m.AutomationComponent)
  },
  {
    path: 'messaging',
    canActivate: [authGuard],
    loadComponent: () => import('./messaging/messaging.component').then(m => m.MessagingComponent)
  },
  {
    path: 'settings',
    canActivate: [authGuard],
    children: [
      {
        path: 'company',
        loadComponent: () => import('./settings/company/company-settings.component').then(m => m.CompanySettingsComponent)
      },
      {
        path: 'users',
        loadComponent: () => import('./settings/users/users-settings.component').then(m => m.UsersSettingsComponent)
      },
      {
        path: 'billing',
        loadComponent: () => import('./settings/billing/billing-settings.component').then(m => m.BillingSettingsComponent)
      }
    ]
  },

  // Admin (admin only)
  {
    path: 'admin',
    canActivate: [authGuard, adminGuard],
    children: [
      {
        path: 'companies',
        loadComponent: () => import('./admin/companies/admin-companies.component').then(m => m.AdminCompaniesComponent)
      },
      {
        path: 'analytics',
        loadComponent: () => import('./admin/analytics/admin-analytics.component').then(m => m.AdminAnalyticsComponent)
      }
    ]
  },

  { path: '**', redirectTo: '/dashboard' }
];
