import { Component, OnInit, inject, ViewChild, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { AuthStore } from '../../state/auth.store';
import { LoginFormComponent } from '../../components/login-form/login-form.component';
import { RegisterFormComponent } from '../../components/register-form/register-form.component';
import { LoginCredentials, RegisterCredentials } from '../../../core/models/auth.model';

@Component({
  selector: 'app-auth-page',
  standalone: true,
  imports: [CommonModule, MatIconModule, LoginFormComponent, RegisterFormComponent],
  template: `
    <div class="min-h-screen bg-zinc-950 flex flex-col md:flex-row font-sans text-zinc-100 selection:bg-indigo-500/30 selection:text-indigo-200">
      
      <!-- Left Hero / Brand Section -->
      <div class="hidden md:flex flex-col flex-1 bg-zinc-900/50 p-12 border-r border-zinc-800 relative overflow-hidden">
         <!-- Abstract decoration -->
         <div class="absolute -top-32 -left-32 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl"></div>
         <div class="absolute bottom-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl"></div>
         
         <div class="relative z-10 flex items-center gap-3 mb-auto">
             <div class="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-emerald-500 flex items-center justify-center shadow-lg shadow-indigo-500/20">
               <mat-icon class="text-white">lock_person</mat-icon>
             </div>
             <span class="text-xl font-bold tracking-tight">AuthFlow</span>
         </div>
         
         <div class="relative z-10 space-y-6 mt-16 max-w-md">
            <h1 class="text-4xl font-semibold leading-tight text-white mb-6">
              Secure access <br/> <span class="text-zinc-500">for modern apps.</span>
            </h1>
            
            <div class="space-y-4">
              <div class="flex items-start gap-4">
                 <div class="w-8 h-8 rounded-lg bg-zinc-800/50 border border-zinc-700 flex items-center justify-center shrink-0">
                   <mat-icon class="text-[18px] text-indigo-400">shield</mat-icon>
                 </div>
                 <div>
                   <h3 class="text-sm font-bold text-zinc-200">Clean Architecture</h3>
                   <p class="text-xs text-zinc-500">Domain driven state layers isolating business logic from views.</p>
                 </div>
              </div>
              
              <div class="flex items-start gap-4">
                 <div class="w-8 h-8 rounded-lg bg-zinc-800/50 border border-zinc-700 flex items-center justify-center shrink-0">
                   <mat-icon class="text-[18px] text-emerald-400">speed</mat-icon>
                 </div>
                 <div>
                   <h3 class="text-sm font-bold text-zinc-200">Reactive Signals</h3>
                   <p class="text-xs text-zinc-500">State management using Angular Signals for synchronous updates.</p>
                 </div>
              </div>
            </div>
         </div>

         <div class="relative z-10 mt-auto pt-10 text-xs font-mono text-zinc-600 flex justify-between">
           <span>Angular 17+ Client</span>
           <span>v1.0.0</span>
         </div>
      </div>

       <!-- Right Auth Panel -->
       <div class="flex-1 flex flex-col justify-center p-8 sm:p-16 relative">
          
          <!-- Mock loading overlay -->
          @if (!store.isInitialized()) {
             <div class="absolute inset-0 bg-zinc-950 flex flex-col items-center justify-center z-50">
               <mat-icon class="animate-spin text-zinc-500 text-4xl mb-4">refresh</mat-icon>
               <span class="text-xs uppercase tracking-widest text-zinc-500 font-bold">Initializing Auth State...</span>
             </div>
          }

          <div class="w-full max-w-md mx-auto">
             
             @if (store.isAuthenticated()) {
                
                <!-- Authenticated View -->
                <div class="bg-zinc-900/50 border border-zinc-800 p-8 rounded-3xl animate-in fade-in zoom-in-95 duration-500 text-center">
                   <div class="w-20 h-20 bg-indigo-500/10 border border-indigo-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                     <mat-icon class="text-4xl text-indigo-400">check_circle</mat-icon>
                   </div>
                   <h2 class="text-2xl font-bold text-white mb-2">Authenticated</h2>
                   <p class="text-sm text-zinc-400 mb-6">Welcome back, <span class="text-emerald-400 font-mono">{{store.user()?.email}}</span></p>
                   
                   <div class="bg-zinc-950 border border-zinc-800 rounded-xl p-4 mb-8 text-left">
                      <p class="text-[10px] uppercase tracking-widest text-zinc-500 font-bold mb-2">Session Details</p>
                      <div class="space-y-2 text-xs font-mono">
                        <div class="flex justify-between">
                          <span class="text-zinc-500">User ID:</span>
                          <span class="text-zinc-300 truncate ml-4">{{store.user()?.id | slice:0:8}}...</span>
                        </div>
                        <div class="flex justify-between">
                          <span class="text-zinc-500">Username:</span>
                          <span class="text-zinc-300">{{store.user()?.username}}</span>
                        </div>
                      </div>
                   </div>

                   <button 
                     (click)="store.logout()" 
                     class="w-full bg-zinc-100 text-zinc-950 font-bold py-2.5 rounded-lg hover:bg-white transition-all flex items-center justify-center gap-2"
                   >
                      <mat-icon class="text-sm">logout</mat-icon> Sign Out
                   </button>
                </div>

             } @else {

                <!-- Unified Error Banner -->
                @if (store.error()) {
                   <div class="mb-6 bg-rose-500/10 border border-rose-500/20 text-rose-400 px-4 py-3 rounded-xl flex items-center justify-between text-sm animate-in slide-in-from-top-2">
                     <div class="flex items-center gap-2">
                       <mat-icon class="text-[18px]">error_outline</mat-icon>
                       <span>{{ store.error() }}</span>
                     </div>
                     <button (click)="store.clearError()" class="text-rose-400/50 hover:text-rose-400"><mat-icon class="text-[18px]">close</mat-icon></button>
                   </div>
                }

                @if (activeView === 'login') {
                    <app-login-form 
                      (toggleView)="switchView('register')" 
                      (submitLogin)="onLogin($event)"
                    />
                } @else {
                    <app-register-form 
                      (toggleView)="switchView('login')"
                      (submitRegister)="onRegister($event)"
                    />
                }
             }

          </div>
       </div>

    </div>
  `
})
export class AuthPageComponent implements OnInit {
  public store = inject(AuthStore);
  
  @ViewChild(LoginFormComponent) loginFormComp?: LoginFormComponent;
  @ViewChild(RegisterFormComponent) registerFormComp?: RegisterFormComponent;

  activeView: 'login' | 'register' = 'login';

  constructor() {
    // Effect to sync component loading state with store, for UX
    effect(() => {
      const loading = this.store.loading();
      if (this.activeView === 'login' && this.loginFormComp) {
         this.loginFormComp.setLoading(loading);
      } else if (this.activeView === 'register' && this.registerFormComp) {
         this.registerFormComp.setLoading(loading);
      }
    });
  }

  ngOnInit() {
    this.store.init();
  }

  switchView(view: 'login' | 'register') {
    this.store.clearError();
    this.activeView = view;
  }

  onLogin(credentials: LoginCredentials) {
     this.store.login(credentials);
  }

  onRegister(credentials: RegisterCredentials) {
     this.store.register(credentials);
  }
}
