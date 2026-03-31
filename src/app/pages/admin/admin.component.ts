import { Component, OnInit, inject, signal } from '@angular/core';
import { NavbarComponent } from '../../components/navbar.component';
import { AdminService } from '../../services/admin.service';
import { UserDto, CalculationResponse, DashboardStats } from '../../models/models';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [NavbarComponent, DatePipe],
  template: `
    <div class="min-h-screen" style="background:#0f172a; color:#e2e8f0;">
      <app-navbar></app-navbar>

      <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <!-- Header -->
        <div class="flex items-center gap-4 mb-8">
          <div class="w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-2xl">
            👑
          </div>
          <div>
            <h1 class="text-3xl font-bold text-white">Admin Panel</h1>
            <p class="text-slate-400 mt-0.5">Manage users, calculations, and system data.</p>
          </div>
        </div>

        <!-- Global Stats -->
        @if (stats()) {
          <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <div class="p-5 rounded-2xl border border-amber-500/20 bg-amber-500/5">
              <div class="text-amber-400 text-sm font-medium mb-1">Total Calculations</div>
              <div class="text-3xl font-bold text-white">{{ stats()!.totalCalculations }}</div>
            </div>
            <div class="p-5 rounded-2xl border border-blue-500/20 bg-blue-500/5">
              <div class="text-blue-400 text-sm font-medium mb-1">Avg Speed</div>
              <div class="text-3xl font-bold text-white">{{ stats()!.averageSpeed }}<span class="text-lg text-slate-400 ml-1">km/h</span></div>
            </div>
            <div class="p-5 rounded-2xl border border-slate-700/50 bg-slate-800/30">
              <div class="text-slate-400 text-sm font-medium mb-1">Car Calculations</div>
              <div class="text-3xl font-bold text-white">{{ stats()!.carCount }}</div>
            </div>
            <div class="p-5 rounded-2xl border border-emerald-500/20 bg-emerald-500/5">
              <div class="text-emerald-400 text-sm font-medium mb-1">Bike Calculations</div>
              <div class="text-3xl font-bold text-white">{{ stats()!.bicycleCount }}</div>
            </div>
          </div>
        }

        <!-- Tab Navigation -->
        <div class="flex border-b border-slate-700/50 mb-6 gap-1">
          @for (tab of tabs; track tab.key) {
            <button (click)="activeTab.set(tab.key)"
                    [class]="activeTab() === tab.key
                      ? 'px-5 py-3 text-sm font-semibold text-white border-b-2 border-blue-500 -mb-px'
                      : 'px-5 py-3 text-sm font-medium text-slate-400 hover:text-white transition-colors'">
              {{ tab.label }}
              @if (tab.key === 'users') {
                <span class="ml-2 px-2 py-0.5 rounded-full text-xs bg-slate-700 text-slate-300">{{ users().length }}</span>
              } @else {
                <span class="ml-2 px-2 py-0.5 rounded-full text-xs bg-slate-700 text-slate-300">{{ calculations().length }}</span>
              }
            </button>
          }
        </div>

        @if (loading()) {
          <div class="flex justify-center py-16">
            <svg class="w-8 h-8 animate-spin text-blue-500" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
            </svg>
          </div>
        } @else {
          <!-- Users Table -->
          @if (activeTab() === 'users') {
            <div class="rounded-2xl border border-slate-700/50 overflow-hidden"
                 style="background:rgba(30,41,59,0.7);">
              <div class="overflow-x-auto">
                <table class="w-full">
                  <thead>
                    <tr class="border-b border-slate-700/50" style="background:rgba(15,23,42,0.5);">
                      <th class="text-left px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">User</th>
                      <th class="text-left px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Role</th>
                      <th class="text-left px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Calculations</th>
                      <th class="text-left px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Joined</th>
                      <th class="text-left px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Status</th>
                      <th class="text-right px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    @for (user of users(); track user.id) {
                      <tr class="border-b border-slate-700/30 hover:bg-slate-700/20 transition-colors">
                        <td class="px-6 py-4">
                          <div class="flex items-center gap-3">
                            <div class="w-9 h-9 rounded-full bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400 font-bold text-sm">
                              {{ user.username[0].toUpperCase() }}
                            </div>
                            <div>
                              <div class="text-white font-medium text-sm">{{ user.username }}</div>
                              <div class="text-slate-500 text-xs">{{ user.email }}</div>
                            </div>
                          </div>
                        </td>
                        <td class="px-6 py-4">
                          <span class="px-2.5 py-1 rounded-full text-xs font-semibold"
                                [class]="user.role === 'ADMIN'
                                  ? 'bg-amber-500/15 text-amber-400 border border-amber-500/20'
                                  : 'bg-slate-700/50 text-slate-400 border border-slate-600/30'">
                            {{ user.role }}
                          </span>
                        </td>
                        <td class="px-6 py-4 text-white font-semibold">{{ user.calculationCount }}</td>
                        <td class="px-6 py-4 text-slate-400 text-sm">{{ user.createdAt | date:'dd MMM yyyy' }}</td>
                        <td class="px-6 py-4">
                          <span class="px-2.5 py-1 rounded-full text-xs font-semibold"
                                [class]="user.enabled
                                  ? 'bg-green-500/15 text-green-400 border border-green-500/20'
                                  : 'bg-red-500/15 text-red-400 border border-red-500/20'">
                            {{ user.enabled ? 'Active' : 'Disabled' }}
                          </span>
                        </td>
                        <td class="px-6 py-4 text-right">
                          @if (user.role !== 'ADMIN') {
                            <button (click)="deleteUser(user)"
                                    class="px-3 py-1.5 rounded-lg text-xs font-medium text-red-400 border border-red-500/20 hover:bg-red-500/10 transition-all">
                              Delete
                            </button>
                          }
                        </td>
                      </tr>
                    }
                  </tbody>
                </table>
              </div>
            </div>
          }

          <!-- Calculations Table -->
          @if (activeTab() === 'calculations') {
            <div class="rounded-2xl border border-slate-700/50 overflow-hidden"
                 style="background:rgba(30,41,59,0.7);">
              <div class="overflow-x-auto">
                <table class="w-full">
                  <thead>
                    <tr class="border-b border-slate-700/50" style="background:rgba(15,23,42,0.5);">
                      <th class="text-left px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">ID</th>
                      <th class="text-left px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">User</th>
                      <th class="text-left px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Type</th>
                      <th class="text-left px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Speed</th>
                      <th class="text-left px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Scaled</th>
                      <th class="text-left px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Date</th>
                      <th class="text-right px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    @for (calc of calculations(); track calc.id) {
                      <tr class="border-b border-slate-700/30 hover:bg-slate-700/20 transition-colors">
                        <td class="px-6 py-4 text-slate-500 text-sm">#{{ calc.id }}</td>
                        <td class="px-6 py-4 text-white text-sm font-medium">{{ calc.username }}</td>
                        <td class="px-6 py-4">
                          <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold"
                                [class]="calc.type === 'CAR'
                                  ? 'bg-blue-500/15 text-blue-400 border border-blue-500/20'
                                  : 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/20'">
                            {{ calc.type === 'CAR' ? '🚗' : '🚲' }} {{ calc.type }}
                          </span>
                        </td>
                        <td class="px-6 py-4 text-white font-semibold">{{ calc.speed }} <span class="text-slate-400 text-xs font-normal">km/h</span></td>
                        <td class="px-6 py-4 text-purple-400 font-semibold">{{ calc.scaledSpeed }} <span class="text-slate-400 text-xs font-normal">km/h</span></td>
                        <td class="px-6 py-4 text-slate-400 text-sm">{{ calc.createdAt | date:'dd MMM, HH:mm' }}</td>
                        <td class="px-6 py-4 text-right">
                          <button (click)="deleteCalc(calc)"
                                  class="px-3 py-1.5 rounded-lg text-xs font-medium text-red-400 border border-red-500/20 hover:bg-red-500/10 transition-all">
                            Delete
                          </button>
                        </td>
                      </tr>
                    }
                  </tbody>
                </table>
              </div>
            </div>
          }
        }

        <!-- Confirm delete modal -->
        @if (confirmDelete()) {
          <div class="fixed inset-0 z-50 flex items-center justify-center px-4"
               style="background:rgba(0,0,0,0.7); backdrop-filter:blur(4px);">
            <div class="w-full max-w-sm p-6 rounded-2xl border border-slate-700/50"
                 style="background:#1e293b;">
              <h3 class="text-lg font-semibold text-white mb-2">Confirm Delete</h3>
              <p class="text-slate-400 text-sm mb-6">{{ confirmDelete()!.message }}</p>
              <div class="flex gap-3">
                <button (click)="confirmDelete.set(null)"
                        class="flex-1 py-2.5 rounded-xl text-sm font-medium text-slate-300 border border-slate-600 hover:border-slate-400 transition-all">
                  Cancel
                </button>
                <button (click)="confirmDelete()!.action()"
                        class="flex-1 py-2.5 rounded-xl text-sm font-medium text-white bg-red-600 hover:bg-red-500 transition-all">
                  Delete
                </button>
              </div>
            </div>
          </div>
        }
      </main>
    </div>
  `
})
export class AdminComponent implements OnInit {
  private adminService = inject(AdminService);

  loading = signal(true);
  activeTab = signal<'users' | 'calculations'>('users');
  users = signal<UserDto[]>([]);
  calculations = signal<CalculationResponse[]>([]);
  stats = signal<DashboardStats | null>(null);
  confirmDelete = signal<{ message: string; action: () => void } | null>(null);

  tabs = [
    { key: 'users' as const, label: '👥 Users' },
    { key: 'calculations' as const, label: '⚡ Calculations' },
  ];

  ngOnInit() {
    this.loadAll();
  }

  loadAll() {
    this.loading.set(true);
    this.adminService.getGlobalStats().subscribe(res => this.stats.set(res.data));
    this.adminService.getAllUsers().subscribe(res => { this.users.set(res.data); this.loading.set(false); });
    this.adminService.getAllCalculations().subscribe(res => this.calculations.set(res.data));
  }

  deleteUser(user: UserDto) {
    this.confirmDelete.set({
      message: `Delete user "${user.username}"? This will also remove all their calculations.`,
      action: () => {
        this.adminService.deleteUser(user.id).subscribe(() => {
          this.users.update(u => u.filter(x => x.id !== user.id));
          this.confirmDelete.set(null);
        });
      }
    });
  }

  deleteCalc(calc: CalculationResponse) {
    this.confirmDelete.set({
      message: `Delete calculation #${calc.id} by ${calc.username}?`,
      action: () => {
        this.adminService.deleteCalculation(calc.id).subscribe(() => {
          this.calculations.update(c => c.filter(x => x.id !== calc.id));
          this.confirmDelete.set(null);
          this.adminService.getGlobalStats().subscribe(res => this.stats.set(res.data));
        });
      }
    });
  }
}
