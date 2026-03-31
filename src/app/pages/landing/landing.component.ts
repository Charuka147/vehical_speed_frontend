import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NavbarComponent } from '../../components/navbar.component';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [RouterLink, NavbarComponent],
  template: `
    <div class="min-h-screen" style="background:#0f172a; color:#e2e8f0;">
      <app-navbar></app-navbar>

      <!-- Hero Section -->
      <section class="relative pt-24 pb-20 px-4 overflow-hidden">
        <!-- Background grid -->
        <div class="absolute inset-0 opacity-10"
             style="background-image: linear-gradient(rgba(37,99,235,0.3) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(37,99,235,0.3) 1px, transparent 1px);
                    background-size: 60px 60px;">
        </div>
        <!-- Gradient blobs -->
        <div class="absolute top-20 left-1/4 w-96 h-96 rounded-full opacity-20 blur-3xl"
             style="background: radial-gradient(circle, #2563eb, transparent);"></div>
        <div class="absolute bottom-0 right-1/4 w-96 h-96 rounded-full opacity-10 blur-3xl"
             style="background: radial-gradient(circle, #7c3aed, transparent);"></div>

        <div class="relative max-w-5xl mx-auto text-center">
          <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-sm font-medium mb-8">
            <span class="w-2 h-2 rounded-full bg-blue-400 animate-pulse"></span>
            Production-Ready Vehicle Analytics Platform
          </div>

          <h1 class="text-5xl md:text-7xl font-extrabold mb-6 leading-tight tracking-tight">
            Calculate Vehicle Speed
            <span class="block" style="background: linear-gradient(135deg, #2563eb, #7c3aed);
                         -webkit-background-clip: text; -webkit-text-fill-color: transparent;">
              With Precision
            </span>
          </h1>

          <p class="text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Professional speed analytics for cars and bicycles. Track calculations,
            visualize trends, and gain insights — all in one powerful platform.
          </p>

          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <a routerLink="/register"
               class="px-8 py-4 rounded-xl font-semibold text-white text-lg transition-all hover:scale-105 hover:shadow-2xl"
               style="background: linear-gradient(135deg, #2563eb, #1d4ed8);
                      box-shadow: 0 0 30px rgba(37,99,235,0.4);">
              Start Free Today →
            </a>
            <a routerLink="/login"
               class="px-8 py-4 rounded-xl font-semibold text-slate-300 text-lg border border-slate-600 hover:border-slate-400 hover:text-white transition-all">
              Sign In
            </a>
          </div>

          <!-- Stats bar -->
          <div class="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto">
            <div class="text-center">
              <div class="text-3xl font-bold text-white">10k+</div>
              <div class="text-slate-500 text-sm mt-1">Calculations</div>
            </div>
            <div class="text-center border-x border-slate-700">
              <div class="text-3xl font-bold text-white">500+</div>
              <div class="text-slate-500 text-sm mt-1">Active Users</div>
            </div>
            <div class="text-center">
              <div class="text-3xl font-bold text-white">99.9%</div>
              <div class="text-slate-500 text-sm mt-1">Accuracy</div>
            </div>
          </div>
        </div>
      </section>

      <!-- Features Section -->
      <section class="py-20 px-4">
        <div class="max-w-6xl mx-auto">
          <div class="text-center mb-16">
            <h2 class="text-4xl font-bold text-white mb-4">Everything You Need</h2>
            <p class="text-slate-400 text-lg max-w-xl mx-auto">
              A complete analytics platform built for speed professionals and enthusiasts.
            </p>
          </div>

          <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            @for (feature of features; track feature.title) {
              <div class="p-6 rounded-2xl border border-slate-700/50 hover:border-blue-500/30 transition-all group"
                   style="background: rgba(30,41,59,0.5); backdrop-filter: blur(8px);">
                <div class="w-12 h-12 rounded-xl flex items-center justify-center mb-4 text-2xl
                            group-hover:scale-110 transition-transform"
                     [style.background]="feature.bg">
                  {{ feature.icon }}
                </div>
                <h3 class="text-lg font-semibold text-white mb-2">{{ feature.title }}</h3>
                <p class="text-slate-400 text-sm leading-relaxed">{{ feature.desc }}</p>
              </div>
            }
          </div>
        </div>
      </section>

      <!-- How It Works -->
      <section class="py-20 px-4" style="background: rgba(30,41,59,0.3);">
        <div class="max-w-4xl mx-auto">
          <div class="text-center mb-16">
            <h2 class="text-4xl font-bold text-white mb-4">Get Started in Minutes</h2>
          </div>
          <div class="grid md:grid-cols-3 gap-8">
            @for (step of steps; track step.num) {
              <div class="text-center">
                <div class="w-16 h-16 rounded-2xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center mx-auto mb-4">
                  <span class="text-blue-400 text-2xl font-bold">{{ step.num }}</span>
                </div>
                <h3 class="text-lg font-semibold text-white mb-2">{{ step.title }}</h3>
                <p class="text-slate-400 text-sm">{{ step.desc }}</p>
              </div>
            }
          </div>
        </div>
      </section>

      <!-- CTA Section -->
      <section class="py-24 px-4">
        <div class="max-w-3xl mx-auto text-center">
          <div class="p-12 rounded-3xl border border-blue-500/20 relative overflow-hidden"
               style="background: linear-gradient(135deg, rgba(37,99,235,0.1), rgba(124,58,237,0.1));">
            <div class="absolute inset-0 opacity-30"
                 style="background: radial-gradient(ellipse at center, rgba(37,99,235,0.2), transparent 70%);"></div>
            <div class="relative">
              <h2 class="text-4xl font-bold text-white mb-4">Ready to Get Started?</h2>
              <p class="text-slate-400 text-lg mb-8">
                Join thousands of professionals using VeloCalc for precise vehicle speed analytics.
              </p>
              <a routerLink="/register"
                 class="inline-block px-10 py-4 rounded-xl font-semibold text-white text-lg transition-all hover:scale-105"
                 style="background: linear-gradient(135deg, #2563eb, #1d4ed8);
                        box-shadow: 0 0 40px rgba(37,99,235,0.5);">
                Create Free Account →
              </a>
            </div>
          </div>
        </div>
      </section>

      <!-- Footer -->
      <footer class="border-t border-slate-800 py-8 px-4">
        <div class="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div class="flex items-center gap-2">
            <div class="w-6 h-6 rounded bg-blue-600 flex items-center justify-center">
              <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
              </svg>
            </div>
            <span class="text-slate-400 text-sm">© 2024 VeloCalc. All rights reserved.</span>
          </div>
          <div class="flex gap-6 text-slate-500 text-sm">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
            <span>Contact</span>
          </div>
        </div>
      </footer>
    </div>
  `
})
export class LandingComponent {
  features = [
    { icon: '🚗', title: 'Car Speed Calculator', desc: 'Calculate precise speeds based on engine capacity and top speed specifications with scaling factors.', bg: 'rgba(37,99,235,0.15)', },
    { icon: '🚲', title: 'Bicycle Speed Calculator', desc: 'Compute bicycle speeds factoring gear counts and maximum pedal speed for accurate results.', bg: 'rgba(16,185,129,0.15)' },
    { icon: '📊', title: 'Analytics Dashboard', desc: 'Visualize your calculation history with interactive charts powered by Chart.js.', bg: 'rgba(124,58,237,0.15)' },
    { icon: '🔐', title: 'JWT Authentication', desc: 'Enterprise-grade security with role-based access control for users and administrators.', bg: 'rgba(245,158,11,0.15)' },
    { icon: '📈', title: 'History Tracking', desc: 'Every calculation is stored and accessible, giving you a complete audit trail.', bg: 'rgba(239,68,68,0.15)' },
    { icon: '👑', title: 'Admin Panel', desc: 'Full administrative control — manage users, view all calculations, and delete records.', bg: 'rgba(6,182,212,0.15)' },
  ];

  steps = [
    { num: '1', title: 'Create Account', desc: 'Sign up in seconds with your email and get instant access to all features.' },
    { num: '2', title: 'Run Calculations', desc: 'Input your vehicle parameters and get precise speed calculations instantly.' },
    { num: '3', title: 'Analyse Trends', desc: 'View your history and dashboard to gain insights from your data.' },
  ];
}
