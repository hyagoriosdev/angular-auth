import { Component, output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { RegisterCredentials } from '../../../core/models/auth.model';

@Component({
  selector: 'app-register-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatIconModule],
  template: `
    <div class="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div class="mb-8">
        <h2 class="text-2xl font-semibold text-zinc-100">Create Account</h2>
        <p class="text-xs text-zinc-500 uppercase tracking-widest mt-2">Join the architecture demo</p>
      </div>

      <form [formGroup]="registerForm" (ngSubmit)="onSubmit()" class="space-y-5">
        
        <div class="space-y-1">
           <label for="register-username" class="text-[10px] font-bold uppercase tracking-wider text-zinc-500">Username</label>
           <div class="relative">
             <mat-icon class="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 text-[18px]">person</mat-icon>
             <input 
               id="register-username"
               type="text" 
               formControlName="username"
               class="w-full bg-zinc-950 border border-zinc-800 rounded-lg pl-10 pr-4 py-2.5 text-sm text-zinc-200 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all placeholder:text-zinc-700"
               placeholder="arch_dev"
             >
           </div>
           @if (username?.invalid && (username?.dirty || username?.touched)) {
             <div class="text-[10px] text-rose-400 mt-1 pl-1">Min 3 characters required</div>
          }
        </div>

        <div class="space-y-1">
          <label for="register-email" class="text-[10px] font-bold uppercase tracking-wider text-zinc-500">Email Address</label>
          <div class="relative">
             <mat-icon class="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 text-[18px]">alternate_email</mat-icon>
             <input 
               id="register-email"
               type="email" 
               formControlName="email"
               class="w-full bg-zinc-950 border border-zinc-800 rounded-lg pl-10 pr-4 py-2.5 text-sm text-zinc-200 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all placeholder:text-zinc-700"
               placeholder="new@example.com"
             >
          </div>
          @if (email?.invalid && (email?.dirty || email?.touched)) {
             <div class="text-[10px] text-rose-400 mt-1 pl-1">Valid email required</div>
          }
        </div>

        <div class="space-y-1">
          <label for="register-password" class="text-[10px] font-bold uppercase tracking-wider text-zinc-500">Password</label>
          <div class="relative">
             <mat-icon class="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 text-[18px]">shield</mat-icon>
             <input 
               id="register-password"
               type="password" 
               formControlName="password"
               class="w-full bg-zinc-950 border border-zinc-800 rounded-lg pl-10 pr-4 py-2.5 text-sm text-zinc-200 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all placeholder:text-zinc-700"
               placeholder="••••••••"
             >
          </div>
           @if (password?.invalid && (password?.dirty || password?.touched)) {
             <div class="text-[10px] text-rose-400 mt-1 pl-1">Password must be at least 6 characters</div>
          }
        </div>

        <button 
          type="submit" 
          [disabled]="registerForm.invalid || isLoading"
          class="w-full mt-4 bg-indigo-500 text-white font-bold py-2.5 rounded-lg hover:bg-indigo-600 focus:ring-2 focus:ring-indigo-500/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          @if (isLoading) {
            <mat-icon class="animate-spin text-[16px] text-indigo-200">sync</mat-icon> Creating...
          } @else {
            Register Account <mat-icon class="text-[16px]">how_to_reg</mat-icon>
          }
        </button>

      </form>
      
      <div class="mt-8 text-center border-t border-zinc-800/50 pt-6">
        <p class="text-xs text-zinc-500">
          Already registered? 
          <button (click)="toggleView.emit()" class="text-zinc-300 hover:text-white font-bold ml-1">Sign in here</button>
        </p>
      </div>
    </div>
  `,
  styles: ``
})
export class RegisterFormComponent {
  private fb = inject(FormBuilder);
  
  toggleView = output<void>();
  submitRegister = output<RegisterCredentials>();
  
  isLoading = false;

  registerForm = this.fb.nonNullable.group({
    username: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });

  get username() { return this.registerForm.get('username'); }
  get email() { return this.registerForm.get('email'); }
  get password() { return this.registerForm.get('password'); }

  setLoading(state: boolean): void {
     this.isLoading = state;
  }

  onSubmit() {
    if (this.registerForm.valid) {
      this.submitRegister.emit(this.registerForm.getRawValue());
    } else {
      this.registerForm.markAllAsTouched();
    }
  }
}
