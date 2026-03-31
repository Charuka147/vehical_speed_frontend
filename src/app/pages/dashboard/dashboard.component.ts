import { Component, OnInit, inject, signal, AfterViewInit, ElementRef, ViewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NavbarComponent } from '../../components/navbar.component';
import { SpeedService } from '../../services/speed.service';
import { AuthService } from '../../services/auth.service';
import { DashboardStats } from '../../models/models';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink, NavbarComponent],
  template: `
    <div class="min-h-screen" style="background:#0f172a; color:#e2e8f0;">
      <app-navbar></app-navbar>

      <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <!-- Header -->
        <div class="mb-8">
          <h1 class="text-3xl font-bold text-white">
            Welcome back, <span class="text-blue-400">{{ auth.currentUser()?.username }}</span> 👋
          </h1>
          <p class="text-slate-400 mt-1">Here's your vehicle speed analytics overview.</p>
        </div>

        @if (loading()) {
          <div class="flex items-center justify-center py-20">
            <div class="flex items-center gap-3 text-slate-400">
              <svg class="w-6 h-6 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
              </svg>
              Loading dashboard...
            </div>
          </div>
        } @else {
          <!-- Stats Grid -->
          <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            @for (stat of statCards(); track stat.label) {
              <div class="p-5 rounded-2xl border border-slate-700/50 hover:border-slate-600/50 transition-all"
                   style="background:rgba(30,41,59,0.7);">
                <div class="flex items-center justify-between mb-3">
                  <span class="text-slate-400 text-sm font-medium">{{ stat.label }}</span>
                  <span class="text-xl">{{ stat.icon }}</span>
                </div>
                <div class="text-2xl font-bold text-white">{{ stat.value }}</div>
                <div class="text-xs mt-1" [class]="stat.changeClass">{{ stat.change }}</div>
              </div>
            }
          </div>

          <!-- Charts Row -->
          <div class="grid lg:grid-cols-2 gap-6 mb-8">
            <!-- Donut Chart -->
            <div class="p-6 rounded-2xl border border-slate-700/50"
                 style="background:rgba(30,41,59,0.7);">
              <h3 class="text-lg font-semibold text-white mb-4">Vehicle Type Distribution</h3>
              @if ((stats()?.totalCalculations ?? 0) > 0) {
                <div class="flex items-center justify-center" style="height:220px;">
                  <canvas #donutChart></canvas>
                </div>
                <div class="flex justify-center gap-6 mt-4">
                  <div class="flex items-center gap-2">
                    <div class="w-3 h-3 rounded-full bg-blue-500"></div>
                    <span class="text-slate-400 text-sm">Cars ({{ stats()?.carCount }})</span>
                  </div>
                  <div class="flex items-center gap-2">
                    <div class="w-3 h-3 rounded-full bg-emerald-500"></div>
                    <span class="text-slate-400 text-sm">Bicycles ({{ stats()?.bicycleCount }})</span>
                  </div>
                </div>
              } @else {
                <div class="flex items-center justify-center h-48 text-slate-500">
                  No calculations yet. <a routerLink="/calculator" class="text-blue-400 ml-1">Get started →</a>
                </div>
              }
            </div>

            <!-- Speed Range Bar -->
            <div class="p-6 rounded-2xl border border-slate-700/50"
                 style="background:rgba(30,41,59,0.7);">
              <h3 class="text-lg font-semibold text-white mb-4">Speed Statistics</h3>
              <div class="space-y-4">
                @for (speedStat of speedStats(); track speedStat.label) {
                  <div>
                    <div class="flex justify-between text-sm mb-2">
                      <span class="text-slate-400">{{ speedStat.label }}</span>
                      <span class="text-white font-semibold">{{ speedStat.value }} km/h</span>
                    </div>
                    <div class="w-full rounded-full h-2" style="background:rgba(71,85,105,0.4);">
                      <div class="h-2 rounded-full transition-all duration-700"
                           [style.width]="speedStat.pct + '%'"
                           [style.background]="speedStat.color">
                      </div>
                    </div>
                  </div>
                }
              </div>

              <!-- Quick Actions -->
              <div class="mt-8 pt-6 border-t border-slate-700/50">
                <p class="text-slate-400 text-sm font-medium mb-3">Quick Actions</p>
                <div class="flex gap-3">
                  <a routerLink="/calculator"
                     class="flex-1 py-2.5 rounded-xl text-center text-sm font-medium text-white transition-all hover:opacity-90"
                     style="background:linear-gradient(135deg,#2563eb,#1d4ed8);">
                    New Calculation
                  </a>
                  <a routerLink="/history"
                     class="flex-1 py-2.5 rounded-xl text-center text-sm font-medium text-slate-300 border border-slate-600 hover:border-slate-400 transition-all">
                    View History
                  </a>
                </div>
              </div>
            </div>
          </div>
        }
      </main>
    </div>
  `
})
export class DashboardComponent implements OnInit, AfterViewInit {
  @ViewChild('donutChart') donutChartRef!: ElementRef;

  auth = inject(AuthService);
  private speedService = inject(SpeedService);

  loading = signal(true);
  stats = signal<DashboardStats | null>(null);
  statCards = signal<any[]>([]);
  speedStats = signal<any[]>([]);

  private chartRendered = false;

  ngOnInit() {
    this.speedService.getDashboardStats().subscribe({
      next: res => {
        this.stats.set(res.data);
        this.buildCards(res.data);
        this.buildSpeedStats(res.data);
        this.loading.set(false);
        setTimeout(() => this.renderChart(), 50);
      },
      error: () => this.loading.set(false)
    });
  }

  ngAfterViewInit() {
    if (!this.loading() && !this.chartRendered) this.renderChart();
  }

  private buildCards(s: DashboardStats) {
    this.statCards.set([
      { label: 'Total Calculations', value: s.totalCalculations, icon: '🔢', change: 'All time', changeClass: 'text-slate-500 text-xs' },
      { label: 'Average Speed', value: `${s.averageSpeed} km/h`, icon: '⚡', change: 'Across all types', changeClass: 'text-slate-500 text-xs' },
      { label: 'Car Calculations', value: s.carCount, icon: '🚗', change: `${s.totalCalculations > 0 ? Math.round((s.carCount / s.totalCalculations) * 100) : 0}% of total`, changeClass: 'text-blue-400 text-xs' },
      { label: 'Bicycle Calculations', value: s.bicycleCount, icon: '🚲', change: `${s.totalCalculations > 0 ? Math.round((s.bicycleCount / s.totalCalculations) * 100) : 0}% of total`, changeClass: 'text-emerald-400 text-xs' },
    ]);
  }

  private buildSpeedStats(s: DashboardStats) {
    const max = s.maxSpeed || 1;
    this.speedStats.set([
      { label: 'Maximum Speed', value: s.maxSpeed, pct: 100, color: '#ef4444' },
      { label: 'Average Speed', value: s.averageSpeed, pct: Math.round((s.averageSpeed / max) * 100), color: '#2563eb' },
      { label: 'Minimum Speed', value: s.minSpeed, pct: Math.max(Math.round((s.minSpeed / max) * 100), 5), color: '#10b981' },
    ]);
  }

  private renderChart() {
    if (this.chartRendered || !this.donutChartRef || !this.stats()) return;
    const s = this.stats()!;
    if (s.totalCalculations === 0) return;

    this.chartRendered = true;
    new Chart(this.donutChartRef.nativeElement, {
      type: 'doughnut',
      data: {
        labels: ['Cars', 'Bicycles'],
        datasets: [{
          data: [s.carCount, s.bicycleCount],
          backgroundColor: ['rgba(37,99,235,0.8)', 'rgba(16,185,129,0.8)'],
          borderColor: ['#2563eb', '#10b981'],
          borderWidth: 2,
          hoverOffset: 8
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: 'rgba(15,23,42,0.95)',
            borderColor: 'rgba(71,85,105,0.5)',
            borderWidth: 1,
            titleColor: '#e2e8f0',
            bodyColor: '#94a3b8',
          }
        },
        cutout: '70%'
      }
    });
  }
}
