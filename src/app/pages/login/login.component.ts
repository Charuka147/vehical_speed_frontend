import { Component, inject, signal } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [RouterLink, ReactiveFormsModule],
  template: `
    <div class="min-h-screen flex items-center justify-center px-4"
         style="background:#0f172a;">
      <!-- Background effects -->
      <div class="absolute inset-0 overflow-hidden">
        <div class="absolute top-1/4 left-1/3 w-96 h-96 rounded-full opacity-10 blur-3xl"
             style="background:radial-gradient(circle,#2563eb,transparent)"></div>
        <div class="absolute bottom-1/4 right-1/3 w-96 h-96 rounded-full opacity-10 blur-3xl"
             style="background:radial-gradient(circle,#7c3aed,transparent)"></div>
      </div>

      <div class="relative w-full max-w-md">
        <!-- Logo -->
        <div class="text-center mb-8">
          <a routerLink="/" class="inline-flex items-center gap-2 group">
            <div class="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center">
              <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
              </svg>
            </div>
            <span class="text-2xl font-bold text-white">VeloCalc</span>
          </a>
          <h1 class="text-3xl font-bold text-white mt-6 mb-2">Welcome back</h1>
          <p class="text-slate-400">Sign in to your account</p>
        </div>

        <!-- Card -->
        <div class="p-8 rounded-2xl border border-slate-700/50"
             style="background:rgba(30,41,59,0.8); backdrop-filter:blur(12px);">

          @if (error()) {
            <div class="mb-6 p-4 rounded-xl border border-red-500/30 bg-red-500/10 text-red-400 text-sm">
              {{ error() }}
            </div>
          }

          <form [formGroup]="form" (ngSubmit)="onSubmit()" class="space-y-5">
            <div>
              <label class="block text-sm font-medium text-slate-300 mb-2">Username</label>
              <input formControlName="username" type="text" placeholder="Enter your username"
                     class="w-full px-4 py-3 rounded-xl border text-white placeholder-slate-500 outline-none transition-all focus:ring-2 focus:ring-blue-500/50"
                     style="background:rgba(15,23,42,0.8); border-color:rgba(71,85,105,0.5);">
              @if (form.get('username')?.invalid && form.get('username')?.touched) {
                <p class="text-red-400 text-xs mt-1">Username is required</p>
              }
            </div>

            <div>
              <label class="block text-sm font-medium text-slate-300 mb-2">Password</label>
              <div class="relative">
                <input formControlName="password" [type]="showPass() ? 'text' : 'password'"
                       placeholder="Enter your password"
                       class="w-full px-4 py-3 rounded-xl border text-white placeholder-slate-500 outline-none transition-all focus:ring-2 focus:ring-blue-500/50 pr-12"
                       style="background:rgba(15,23,42,0.8); border-color:rgba(71,85,105,0.5);">
                <button type="button" (click)="showPass.set(!showPass())"
                        class="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    @if (showPass()) {
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"/>
                    } @else {
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                    }
                  </svg>
                </button>
              </div>
              @if (form.get('password')?.invalid && form.get('password')?.touched) {
                <p class="text-red-400 text-xs mt-1">Password is required</p>
              }
            </div>

            <!-- Demo Credentials hint -->
            <div class="p-3 rounded-lg border border-slate-600/40 bg-slate-800/40 text-xs text-slate-400">
              <p class="font-medium text-slate-300 mb-1">Demo Credentials:</p>
              <p>User: <span class="text-blue-400">demo</span> / <span class="text-blue-400">demo123</span></p>
              <p>Admin: <span class="text-amber-400">admin</span> / <span class="text-amber-400">admin123</span></p>
            </div>

            <button type="submit" [disabled]="loading() || form.invalid"
                    class="w-full py-3 rounded-xl font-semibold text-white transition-all hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                    style="background:linear-gradient(135deg,#2563eb,#1d4ed8);">
              @if (loading()) {
                <span class="flex items-center justify-center gap-2">
                  <svg class="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
                  </svg>
                  Signing in...
                </span>
              } @else {
                Sign In
              }
            </button>
          </form>

          <p class="text-center text-slate-400 text-sm mt-6">
            Don't have an account?
            <a routerLink="/register" class="text-blue-400 hover:text-blue-300 font-medium ml-1">Sign up free</a>
          </p>
        </div>
      </div>
    </div>
  `
})
export class LoginComponent {
  private auth = inject(AuthService);
  private router = inject(Router);
  private fb = inject(FormBuilder);

  form = this.fb.group({
    username: ['', Validators.required],
    password: ['', Validators.required]
  });

  loading = signal(false);
  error = signal('');
  showPass = signal(false);

  onSubmit() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.loading.set(true);
    this.error.set('');

    this.auth.login(this.form.value as any).subscribe({
      next: () => this.router.navigate(['/dashboard']),
      error: (err) => {
        this.error.set(err.error?.message || 'Invalid credentials. Please try again.');
        this.loading.set(false);
      }
    });
  }
}
