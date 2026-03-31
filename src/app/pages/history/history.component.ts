import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NavbarComponent } from '../../components/navbar.component';
import { SpeedService } from '../../services/speed.service';
import { CalculationResponse } from '../../models/models';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-history',
  standalone: true,
  imports: [RouterLink, NavbarComponent, DatePipe],
  template: `
    <div class="min-h-screen" style="background:#0f172a; color:#e2e8f0;">
      <app-navbar></app-navbar>

      <main class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
          <div>
            <h1 class="text-3xl font-bold text-white">Calculation History</h1>
            <p class="text-slate-400 mt-1">All your vehicle speed calculations.</p>
          </div>
          <div class="flex items-center gap-3">
            <!-- Filter buttons -->
            <div class="flex rounded-xl border border-slate-700/50 overflow-hidden">
              @for (f of filters; track f.value) {
                <button (click)="activeFilter.set(f.value)"
                        [class]="activeFilter() === f.value
                          ? 'px-4 py-2 text-sm font-medium text-white bg-blue-600'
                          : 'px-4 py-2 text-sm font-medium text-slate-400 hover:text-white hover:bg-slate-700/50 transition-all'">
                  {{ f.label }}
                </button>
              }
            </div>
            <a routerLink="/calculator"
               class="px-4 py-2 rounded-xl text-sm font-medium text-white transition-all"
               style="background:linear-gradient(135deg,#2563eb,#1d4ed8);">
              + New
            </a>
          </div>
        </div>

        @if (loading()) {
          <div class="flex justify-center py-20">
            <svg class="w-8 h-8 animate-spin text-blue-500" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
            </svg>
          </div>
        } @else if (filteredHistory().length === 0) {
          <div class="text-center py-20">
            <div class="text-6xl mb-4">📭</div>
            <h3 class="text-xl font-semibold text-white mb-2">No calculations yet</h3>
            <p class="text-slate-400 mb-6">Start by calculating a vehicle speed.</p>
            <a routerLink="/calculator"
               class="px-6 py-3 rounded-xl font-medium text-white"
               style="background:linear-gradient(135deg,#2563eb,#1d4ed8);">
              Go to Calculator
            </a>
          </div>
        } @else {
          <!-- Table -->
          <div class="rounded-2xl border border-slate-700/50 overflow-hidden"
               style="background:rgba(30,41,59,0.7);">
            <!-- Desktop table -->
            <div class="hidden md:block overflow-x-auto">
              <table class="w-full">
                <thead>
                  <tr class="border-b border-slate-700/50" style="background:rgba(15,23,42,0.5);">
                    <th class="text-left px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Type</th>
                    <th class="text-left px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Speed</th>
                    <th class="text-left px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Scaled Speed</th>
                    <th class="text-left px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Parameters</th>
                    <th class="text-left px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Date</th>
                  </tr>
                </thead>
                <tbody>
                  @for (item of filteredHistory(); track item.id) {
                    <tr class="border-b border-slate-700/30 hover:bg-slate-700/20 transition-colors">
                      <td class="px-6 py-4">
                        <span class="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold"
                              [class]="item.type === 'CAR'
                                ? 'bg-blue-500/15 text-blue-400 border border-blue-500/20'
                                : 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/20'">
                          {{ item.type === 'CAR' ? '🚗' : '🚲' }} {{ item.type }}
                        </span>
                      </td>
                      <td class="px-6 py-4">
                        <span class="text-white font-semibold">{{ item.speed }}</span>
                        <span class="text-slate-400 text-sm ml-1">km/h</span>
                      </td>
                      <td class="px-6 py-4">
                        <span class="text-purple-400 font-semibold">{{ item.scaledSpeed }}</span>
                        <span class="text-slate-400 text-sm ml-1">km/h</span>
                        @if (item.scaleFactor !== 1) {
                          <span class="text-slate-500 text-xs ml-1">(×{{ item.scaleFactor }})</span>
                        }
                      </td>
                      <td class="px-6 py-4 text-slate-400 text-sm">
                        @if (item.type === 'CAR') {
                          {{ item.engineCapacity }}cc · {{ item.topSpeed }} km/h max
                        } @else {
                          {{ item.gearCount }} gears · {{ item.maxPedalSpeed }} km/h
                        }
                      </td>
                      <td class="px-6 py-4 text-slate-400 text-sm">
                        {{ item.createdAt | date:'dd MMM yyyy, HH:mm' }}
                      </td>
                    </tr>
                  }
                </tbody>
              </table>
            </div>

            <!-- Mobile cards -->
            <div class="md:hidden divide-y divide-slate-700/30">
              @for (item of filteredHistory(); track item.id) {
                <div class="p-4">
                  <div class="flex items-center justify-between mb-3">
                    <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold"
                          [class]="item.type === 'CAR'
                            ? 'bg-blue-500/15 text-blue-400'
                            : 'bg-emerald-500/15 text-emerald-400'">
                      {{ item.type === 'CAR' ? '🚗' : '🚲' }} {{ item.type }}
                    </span>
                    <span class="text-slate-500 text-xs">{{ item.createdAt | date:'dd MMM, HH:mm' }}</span>
                  </div>
                  <div class="flex gap-4">
                    <div>
                      <div class="text-xs text-slate-400">Speed</div>
                      <div class="text-white font-bold">{{ item.speed }} <span class="text-slate-400 text-xs font-normal">km/h</span></div>
                    </div>
                    <div>
                      <div class="text-xs text-slate-400">Scaled</div>
                      <div class="text-purple-400 font-bold">{{ item.scaledSpeed }} <span class="text-slate-400 text-xs font-normal">km/h</span></div>
                    </div>
                  </div>
                </div>
              }
            </div>
          </div>

          <p class="text-slate-500 text-sm mt-4 text-right">
            Showing {{ filteredHistory().length }} of {{ history().length }} records
          </p>
        }
      </main>
    </div>
  `
})
export class HistoryComponent implements OnInit {
  private speedService = inject(SpeedService);

  loading = signal(true);
  history = signal<CalculationResponse[]>([]);
  activeFilter = signal<'ALL' | 'CAR' | 'BICYCLE'>('ALL');

  filters = [
    { label: 'All', value: 'ALL' as const },
    { label: '🚗 Cars', value: 'CAR' as const },
    { label: '🚲 Bikes', value: 'BICYCLE' as const },
  ];

  filteredHistory() {
    const f = this.activeFilter();
    if (f === 'ALL') return this.history();
    return this.history().filter(h => h.type === f);
  }

  ngOnInit() {
    this.speedService.getHistory().subscribe({
      next: res => { this.history.set(res.data); this.loading.set(false); },
      error: () => this.loading.set(false)
    });
  }
}
