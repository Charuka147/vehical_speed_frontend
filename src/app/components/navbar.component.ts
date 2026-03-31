import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule],
  template: `
    <nav class="fixed top-0 left-0 right-0 z-50 border-b border-slate-700/50"
         style="background: rgba(15,23,42,0.85); backdrop-filter: blur(12px);">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-16">
          <!-- Logo -->
          <a routerLink="/" class="flex items-center gap-2 group">
            <div class="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center
                        group-hover:bg-blue-500 transition-colors">
              <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M13 10V3L4 14h7v7l9-11h-7z"/>
              </svg>
            </div>
            <span class="font-bold text-white text-lg tracking-tight">VeloCalc</span>
          </a>

          <!-- Desktop Nav -->
          <div class="hidden md:flex items-center gap-1">
            @if (auth.isLoggedIn()) {
              <a routerLink="/dashboard" routerLinkActive="text-blue-400 bg-blue-500/10"
                 class="px-3 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-700/50 transition-all text-sm font-medium">
                Dashboard
              </a>
              <a routerLink="/calculator" routerLinkActive="text-blue-400 bg-blue-500/10"
                 class="px-3 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-700/50 transition-all text-sm font-medium">
                Calculator
              </a>
              <a routerLink="/history" routerLinkActive="text-blue-400 bg-blue-500/10"
                 class="px-3 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-700/50 transition-all text-sm font-medium">
                History
              </a>
              @if (auth.isAdmin()) {
                <a routerLink="/admin" routerLinkActive="text-amber-400 bg-amber-500/10"
                   class="px-3 py-2 rounded-lg text-slate-300 hover:text-amber-400 hover:bg-amber-500/10 transition-all text-sm font-medium">
                  Admin
                </a>
              }
            }
          </div>

          <!-- Right side -->
          <div class="hidden md:flex items-center gap-3">
            @if (auth.isLoggedIn()) {
              <div class="flex items-center gap-2">
                <div class="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-sm font-bold">
                  {{ auth.currentUser()?.username?.[0]?.toUpperCase() }}
                </div>
                <span class="text-slate-300 text-sm">{{ auth.currentUser()?.username }}</span>
                @if (auth.isAdmin()) {
                  <span class="px-2 py-0.5 rounded text-xs font-semibold bg-amber-500/20 text-amber-400 border border-amber-500/30">
                    ADMIN
                  </span>
                }
              </div>
              <button (click)="auth.logout()"
                      class="px-3 py-2 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-all text-sm">
                Logout
              </button>
            } @else {
              <a routerLink="/login"
                 class="px-3 py-2 rounded-lg text-slate-300 hover:text-white transition-all text-sm font-medium">
                Login
              </a>
              <a routerLink="/register"
                 class="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium transition-all">
                Get Started
              </a>
            }
          </div>

          <!-- Mobile menu button -->
          <button (click)="mobileOpen.set(!mobileOpen())"
                  class="md:hidden p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-700/50 transition-all">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              @if (mobileOpen()) {
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
              } @else {
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
              }
            </svg>
          </button>
        </div>
      </div>

      <!-- Mobile menu -->
      @if (mobileOpen()) {
        <div class="md:hidden border-t border-slate-700/50 bg-slate-900/95 px-4 py-3 space-y-1">
          @if (auth.isLoggedIn()) {
            <a routerLink="/dashboard" (click)="mobileOpen.set(false)"
               class="block px-3 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-700/50 text-sm font-medium">Dashboard</a>
            <a routerLink="/calculator" (click)="mobileOpen.set(false)"
               class="block px-3 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-700/50 text-sm font-medium">Calculator</a>
            <a routerLink="/history" (click)="mobileOpen.set(false)"
               class="block px-3 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-700/50 text-sm font-medium">History</a>
            @if (auth.isAdmin()) {
              <a routerLink="/admin" (click)="mobileOpen.set(false)"
                 class="block px-3 py-2 rounded-lg text-amber-400 hover:bg-amber-500/10 text-sm font-medium">Admin Panel</a>
            }
            <div class="pt-2 border-t border-slate-700/50">
              <button (click)="auth.logout()"
                      class="w-full text-left px-3 py-2 rounded-lg text-red-400 hover:bg-red-500/10 text-sm font-medium">
                Logout
              </button>
            </div>
          } @else {
            <a routerLink="/login" (click)="mobileOpen.set(false)"
               class="block px-3 py-2 rounded-lg text-slate-300 hover:text-white text-sm font-medium">Login</a>
            <a routerLink="/register" (click)="mobileOpen.set(false)"
               class="block px-3 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium text-center">Get Started</a>
          }
        </div>
      }
    </nav>
  `
})
export class NavbarComponent {
  auth = inject(AuthService);
  mobileOpen = signal(false);
}
