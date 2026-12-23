import { HttpClient } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { Observable, map } from 'rxjs';

interface LoginUser {
  id: string;
  name: string;
  email: string;
  password: string;
}

export interface AuthenticatedUser {
  id: string;
  name: string;
  email: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:3000/users';

  readonly currentUser = signal<AuthenticatedUser | null>(null);
  readonly isAuthenticated = computed(() => this.currentUser() !== null);

  login(email: string, password: string): Observable<boolean> {
    const url = `${this.apiUrl}?email=${encodeURIComponent(email)}`;

    return this.http.get<LoginUser[]>(url).pipe(
      map(users => {
        const user = users.find(candidate => candidate.password === password);
        if (!user) {
          this.currentUser.set(null);
          return false;
        }

        this.currentUser.set({
          id: user.id,
          name: user.name,
          email: user.email,
        });
        return true;
      }),
    );
  }

  logout() {
    this.currentUser.set(null);
  }
}
