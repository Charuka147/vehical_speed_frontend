import { Component, inject, signal } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [RouterLink, ReactiveFormsModule],
  template: `
    <div class="min-h-screen flex items-center justify-center px-4 py-12"
         style="background:#0f172a;">
      <div class="absolute inset-0 overflow-hidden">
        <div class="absolute top-1/4 right-1/3 w-96 h-96 rounded-full opacity-10 blur-3xl"
             style="background:radial-gradient(circle,#2563eb,transparent)"></div>
      </div>

      <div class="relative w-full max-w-md">
        <div class="text-center mb-8">
          <a routerLink="/" class="inline-flex items-center gap-2">
            <div class="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center">
              <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
              </svg>
            </div>
            <span class="text-2xl font-bold text-white">VeloCalc</span>
          </a>
          <h1 class="text-3xl font-bold text-white mt-6 mb-2">Create your account</h1>
          <p class="text-slate-400">Start calculating vehicle speeds today</p>
        </div>

        <div class="p-8 rounded-2xl border border-slate-700/50"
             style="background:rgba(30,41,59,0.8); backdrop-filter:blur(12px);">

          @if (error()) {
            <div class="mb-6 p-4 rounded-xl border border-red-500/30 bg-red-500/10 text-red-400 text-sm">
              {{ error() }}
            </div>
          }
          @if (success()) {
            <div class="mb-6 p-4 rounded-xl border border-green-500/30 bg-green-500/10 text-green-400 text-sm">
              Account created! Redirecting...
            </div>
          }

          <form [formGroup]="form" (ngSubmit)="onSubmit()" class="space-y-5">
            <div>
              <label class="block text-sm font-medium text-slate-300 mb-2">Username</label>
              <input formControlName="username" type="text" placeholder="Choose a username"
                     class="w-full px-4 py-3 rounded-xl border text-white placeholder-slate-500 outline-none transition-all focus:ring-2 focus:ring-blue-500/50"
                     style="background:rgba(15,23,42,0.8); border-color:rgba(71,85,105,0.5);">
              @if (form.get('username')?.errors?.['required'] && form.get('username')?.touched) {
                <p class="text-red-400 text-xs mt-1">Username is required</p>
              }
              @if (form.get('username')?.errors?.['minlength'] && form.get('username')?.touched) {
                <p class="text-red-400 text-xs mt-1">Username must be at least 3 characters</p>
              }
            </div>

            <div>
              <label class="block text-sm font-medium text-slate-300 mb-2">Email</label>
              <input formControlName="email" type="email" placeholder="your@email.com"
                     class="w-full px-4 py-3 rounded-xl border text-white placeholder-slate-500 outline-none transition-all focus:ring-2 focus:ring-blue-500/50"
                     style="background:rgba(15,23,42,0.8); border-color:rgba(71,85,105,0.5);">
              @if (form.get('email')?.errors?.['required'] && form.get('email')?.touched) {
                <p class="text-red-400 text-xs mt-1">Email is required</p>
              }
              @if (form.get('email')?.errors?.['email'] && form.get('email')?.touched) {
                <p class="text-red-400 text-xs mt-1">Enter a valid email</p>
              }
            </div>

            <div>
              <label class="block text-sm font-medium text-slate-300 mb-2">Password</label>
              <input formControlName="password" type="password" placeholder="Min. 6 characters"
                     class="w-full px-4 py-3 rounded-xl border text-white placeholder-slate-500 outline-none transition-all focus:ring-2 focus:ring-blue-500/50"
                     style="background:rgba(15,23,42,0.8); border-color:rgba(71,85,105,0.5);">
              @if (form.get('password')?.errors?.['required'] && form.get('password')?.touched) {
                <p class="text-red-400 text-xs mt-1">Password is required</p>
              }
              @if (form.get('password')?.errors?.['minlength'] && form.get('password')?.touched) {
                <p class="text-red-400 text-xs mt-1">Password must be at least 6 characters</p>
              }
            </div>

            <button type="submit" [disabled]="loading() || form.invalid"
                    class="w-full py-3 rounded-xl font-semibold text-white transition-all hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
                    style="background:linear-gradient(135deg,#2563eb,#1d4ed8);">
              @if (loading()) {
                <span class="flex items-center justify-center gap-2">
                  <svg class="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
                  </svg>
                  Creating account...
                </span>
              } @else {
                Create Account
              }
            </button>
          </form>

          <p class="text-center text-slate-400 text-sm mt-6">
            Already have an account?
            <a routerLink="/login" class="text-blue-400 hover:text-blue-300 font-medium ml-1">Sign in</a>
          </p>
        </div>
      </div>
    </div>
  `
})
export class RegisterComponent {
  private auth = inject(AuthService);
  private router = inject(Router);
  private fb = inject(FormBuilder);

  form = this.fb.group({
    username: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });

  loading = signal(false);
  error = signal('');
  success = signal(false);

  onSubmit() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.loading.set(true);
    this.error.set('');

    this.auth.register(this.form.value as any).subscribe({
      next: () => {
        this.success.set(true);
        setTimeout(() => this.router.navigate(['/dashboard']), 1000);
      },
      error: (err) => {
        this.error.set(err.error?.message || 'Registration failed. Please try again.');
        this.loading.set(false);
      }
    });
  }
}
