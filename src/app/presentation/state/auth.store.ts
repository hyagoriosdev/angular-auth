import { Injectable, computed, inject, signal } from '@angular/core';
import { LocalAuthRepository } from '../../data/repositories/local-auth.repository';
import { User } from '../../core/models/user.model';
import { LoginCredentials, RegisterCredentials } from '../../core/models/auth.model';

interface AuthState {
  user: User | null;
  loading: boolean;
  error: string | null;
  isInitialized: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class AuthStore {
  // Injecting concrete Local for demonstration, ideally abstract via Token
  private readonly repository = inject(LocalAuthRepository);

  private state = signal<AuthState>({
    user: null,
    loading: false,
    error: null,
    isInitialized: false,
  });

  // Selectors
  readonly user = computed(() => this.state().user);
  readonly isAuthenticated = computed(() => !!this.state().user);
  readonly loading = computed(() => this.state().loading);
  readonly error = computed(() => this.state().error);
  readonly isInitialized = computed(() => this.state().isInitialized);

  init(): void {
    this.state.update(s => ({ ...s, loading: true, error: null }));
    this.repository.getCurrentUser().subscribe({
      next: (user) => this.state.update(s => ({ ...s, user, loading: false, isInitialized: true })),
      error: () => this.state.update(s => ({ ...s, user: null, loading: false, isInitialized: true }))
    });
  }

  login(credentials: LoginCredentials): void {
    this.state.update(s => ({ ...s, loading: true, error: null }));
    this.repository.login(credentials).subscribe({
      next: (response) => this.state.update(s => ({ ...s, user: response.user, loading: false })),
      error: (err: Error) => this.state.update(s => ({ ...s, error: err.message, loading: false }))
    });
  }

  register(credentials: RegisterCredentials): void {
    this.state.update(s => ({ ...s, loading: true, error: null }));
    this.repository.register(credentials).subscribe({
      next: (response) => this.state.update(s => ({ ...s, user: response.user, loading: false })),
      error: (err: Error) => this.state.update(s => ({ ...s, error: err.message, loading: false }))
    });
  }

  logout(): void {
    this.state.update(s => ({ ...s, loading: true, error: null }));
    this.repository.logout().subscribe({
      next: () => this.state.update(s => ({ ...s, user: null, loading: false })),
      error: (err: Error) => this.state.update(s => ({ ...s, error: err.message, loading: false }))
    });
  }

  clearError(): void {
    this.state.update(s => ({ ...s, error: null }));
  }
}
