import { Observable } from 'rxjs';
import { AuthResponse, LoginCredentials, RegisterCredentials } from '../models/auth.model';
import { User } from '../models/user.model';

export abstract class AuthRepository {
  abstract login(credentials: LoginCredentials): Observable<AuthResponse>;
  abstract register(credentials: RegisterCredentials): Observable<AuthResponse>;
  abstract logout(): Observable<void>;
  abstract getCurrentUser(): Observable<User | null>;
}
