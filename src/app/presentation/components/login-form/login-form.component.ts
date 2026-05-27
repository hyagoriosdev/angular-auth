import { Component, output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { LoginCredentials } from '../../../core/models/auth.model';

@Component({
  selector: 'app-login-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatIconModule],
  template: `
    <div class="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div class="mb-8">
        <h2 class="text-2xl font-semibold text-zinc-100">Welcome Back</h2>
        <p class="text-xs text-zinc-500 uppercase tracking-widest mt-2">Sign in to your dashboard</p>
      </div>

      <form [formGroup]="loginForm" (ngSubmit)="onSubmit()" class="space-y-5">
        
        <div class="space-y-1">
          <label for="login-email" class="text-[10px] font-bold uppercase tracking-wider text-zinc-500">Email Address</label>
          <div class="relative">
             <mat-icon class="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 text-[18px]">mail</mat-icon>
             <input 
               id="login-email"
               type="email" 
               formControlName="email"
               class="w-full bg-zinc-950 border border-zinc-800 rounded-lg pl-10 pr-4 py-2.5 text-sm text-zinc-200 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all placeholder:text-zinc-700"
               placeholder="developer@example.com"
             >
          </div>
          @if (email?.invalid && (email?.dirty || email?.touched)) {
             <div class="text-[10px] text-rose-400 mt-1 pl-1">Valid email required</div>
          }
        </div>

        <div class="space-y-1">
          <div class="flex justify-between items-center bg-transparent">
             <label for="login-password" class="text-[10px] font-bold uppercase tracking-wider text-zinc-500">Password</label>
             <a href="#" class="text-[10px] text-indigo-400 hover:text-indigo-300 font-medium">Forgot?</a>
          </div>
          <div class="relative">
             <mat-icon class="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 text-[18px]">lock</mat-icon>
             <input 
               id="login-password"
               type="password" 
               formControlName="password"
               class="w-full bg-zinc-950 border border-zinc-800 rounded-lg pl-10 pr-4 py-2.5 text-sm text-zinc-200 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all placeholder:text-zinc-700"
               placeholder="••••••••"
             >
          </div>
           @if (password?.invalid && (password?.dirty || password?.touched)) {
             <div class="text-[10px] text-rose-400 mt-1 pl-1">Password required</div>
          }
        </div>

        <button 
          type="submit" 
          [disabled]="loginForm.invalid || isLoading"
          class="w-full mt-4 bg-zinc-100 text-zinc-950 font-bold py-2.5 rounded-lg hover:bg-white focus:ring-2 focus:ring-zinc-400/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          @if (isLoading) {
            <mat-icon class="animate-spin text-[16px] text-zinc-500">sync</mat-icon> Authenticating...
          } @else {
            Sign In <mat-icon class="text-[16px]">arrow_forward</mat-icon>
          }
        </button>

      </form>
      
      <div class="mt-8 text-center border-t border-zinc-800/50 pt-6">
        <p class="text-xs text-zinc-500">
          Don't have an account? 
          <button (click)="toggleView.emit()" class="text-indigo-400 hover:text-indigo-300 font-bold ml-1">Register now</button>
        </p>
      </div>
    </div>
  `,
  styles: ``
})
export class LoginFormComponent {
  private fb = inject(FormBuilder);
  
  toggleView = output<void>();
  submitLogin = output<LoginCredentials>();
  
  isLoading = false; // Usually we prefer binding to store state

  loginForm = this.fb.nonNullable.group({
    email: ['demo@demo.com', [Validators.required, Validators.email]],
    password: ['password123', Validators.required] // Prefilled for demo ease
  });

  get email() { return this.loginForm.get('email'); }
  get password() { return this.loginForm.get('password'); }

  setLoading(state: boolean): void {
     this.isLoading = state;
  }

  onSubmit() {
    if (this.loginForm.valid) {
      this.submitLogin.emit(this.loginForm.getRawValue());
    } else {
      this.loginForm.markAllAsTouched();
    }
  }
}
