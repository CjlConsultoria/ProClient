import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface Company {
  id: string;
  name: string;
  slug: string;
  logoUrl?: string;
  phone?: string;
  status: string;
  createdAt: string;
}

@Injectable({ providedIn: 'root' })
export class TenantService {
  private currentCompanySubject = new BehaviorSubject<Company | null>(this.getStoredCompany());
  currentCompany$ = this.currentCompanySubject.asObservable();

  setCurrentCompany(company: Company): void {
    localStorage.setItem('currentCompany', JSON.stringify(company));
    this.currentCompanySubject.next(company);
  }

  getCurrentCompany(): Company | null {
    return this.currentCompanySubject.value;
  }

  getTenantId(): string | null {
    return this.currentCompanySubject.value?.id || null;
  }

  clearCompany(): void {
    localStorage.removeItem('currentCompany');
    this.currentCompanySubject.next(null);
  }

  private getStoredCompany(): Company | null {
    const stored = localStorage.getItem('currentCompany');
    return stored ? JSON.parse(stored) : null;
  }
}
