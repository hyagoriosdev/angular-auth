import { Injectable } from '@angular/core';
import { Observable, delay, of, throwError } from 'rxjs';
import { AuthRepository } from '../../core/repositories/auth.repository';
import { AuthResponse, LoginCredentials, RegisterCredentials } from '../../core/models/auth.model';
import { User } from '../../core/models/user.model';

@Injectable({
  providedIn: 'root'
})
export class LocalAuthRepository implements AuthRepository {
  private readonly USERS_KEY = 'angular_auth_users';
  private readonly CURRENT_USER_KEY = 'angular_auth_current_user';

  private getUsers(): User[] {
    if (typeof window === 'undefined') return [];
    try {
      return JSON.parse(localStorage.getItem(this.USERS_KEY) || '[]');
    } catch {
      return [];
    }
  }

  private saveUsers(users: User[]): void {
    if (typeof window !== 'undefined') {
      localStorage.setItem(this.USERS_KEY, JSON.stringify(users));
    }
  }

  private setCurrentSession(response: AuthResponse | null): void {
    if (typeof window !== 'undefined') {
      if (response) {
        localStorage.setItem(this.CURRENT_USER_KEY, JSON.stringify(response));
      } else {
        localStorage.removeItem(this.CURRENT_USER_KEY);
      }
    }
  }

  login(credentials: LoginCredentials): Observable<AuthResponse> {
    const users = this.getUsers();
    // Simulate finding user (ignoring password for this simple mock unless we stored it in another way)
    const user = users.find(u => u.email === credentials.email);
    
    if (user) {
      if (credentials.password !== 'password123') { // Mock check for demonstration purposes
         // Realistically we'd hash and store, but let's mock it
         return throwError(() => new Error('Invalid credentials. Password in mock is "password123"')).pipe(delay(800));
      }

      const response: AuthResponse = {
        user,
        token: 'mock-jwt-token-' + Date.now()
      };
      this.setCurrentSession(response);
      return of(response).pipe(delay(800));
    }
    return throwError(() => new Error('User not found.')).pipe(delay(800));
  }

  register(credentials: RegisterCredentials): Observable<AuthResponse> {
    const users = this.getUsers();
    
    if (users.some(u => u.email === credentials.email)) {
      return throwError(() => new Error('Email already exists.')).pipe(delay(800));
    }
    
    if (users.some(u => u.username === credentials.username)) {
      return throwError(() => new Error('Username already exists.')).pipe(delay(800));
    }

    const newUser: User = {
      id: crypto.randomUUID(),
      username: credentials.username,
      email: credentials.email,
      createdAt: new Date()
    };

    this.saveUsers([...users, newUser]);

    const response: AuthResponse = {
      user: newUser,
      token: 'mock-jwt-token-' + Date.now()
    };
    this.setCurrentSession(response);
    
    return of(response).pipe(delay(800));
  }

  logout(): Observable<void> {
    this.setCurrentSession(null);
    return of(void 0).pipe(delay(300));
  }

  getCurrentUser(): Observable<User | null> {
    if (typeof window !== 'undefined') {
      try {
        const session = JSON.parse(localStorage.getItem(this.CURRENT_USER_KEY) || 'null') as AuthResponse | null;
        return of(session?.user || null).pipe(delay(100)); // Slightly faster delay for initial load
      } catch {
        return of(null).pipe(delay(100));
      }
    }
    return of(null).pipe(delay(100));
  }
}
