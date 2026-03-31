import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { NavbarComponent } from '../../components/navbar.component';
import { SpeedService } from '../../services/speed.service';
import { CalculationResponse } from '../../models/models';

@Component({
  selector: 'app-calculator',
  standalone: true,
  imports: [ReactiveFormsModule, NavbarComponent],
  template: `
    <div class="min-h-screen" style="background:#0f172a; color:#e2e8f0;">
      <app-navbar></app-navbar>

      <main class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div class="mb-8">
          <h1 class="text-3xl font-bold text-white">Speed Calculator</h1>
          <p class="text-slate-400 mt-1">Calculate speeds for cars and bicycles with optional scale factors.</p>
        </div>

        <!-- Vehicle Type Selector -->
        <div class="grid grid-cols-2 gap-4 mb-8">
          <button (click)="vehicleType.set('CAR')"
                  [class]="vehicleType() === 'CAR'
                    ? 'p-5 rounded-2xl border-2 border-blue-500 bg-blue-500/10 text-white'
                    : 'p-5 rounded-2xl border-2 border-slate-700/50 hover:border-slate-600 text-slate-400 hover:text-white transition-all'"
                  style="background: vehicleType() === 'CAR' ? '' : 'rgba(30,41,59,0.5)'">
            <div class="text-4xl mb-2">🚗</div>
            <div class="font-semibold text-lg">Car</div>
            <div class="text-sm opacity-70">Engine capacity & top speed</div>
          </button>
          <button (click)="vehicleType.set('BICYCLE')"
                  [class]="vehicleType() === 'BICYCLE'
                    ? 'p-5 rounded-2xl border-2 border-emerald-500 bg-emerald-500/10 text-white'
                    : 'p-5 rounded-2xl border-2 border-slate-700/50 hover:border-slate-600 text-slate-400 hover:text-white transition-all'"
                  style="background: vehicleType() === 'BICYCLE' ? '' : 'rgba(30,41,59,0.5)'">
            <div class="text-4xl mb-2">🚲</div>
            <div class="font-semibold text-lg">Bicycle</div>
            <div class="text-sm opacity-70">Gear count & max pedal speed</div>
          </button>
        </div>

        <div class="grid lg:grid-cols-2 gap-6">
          <!-- Form -->
          <div class="p-6 rounded-2xl border border-slate-700/50"
               style="background:rgba(30,41,59,0.7);">
            <h3 class="text-lg font-semibold text-white mb-5">
              {{ vehicleType() === 'CAR' ? '🚗 Car Parameters' : '🚲 Bicycle Parameters' }}
            </h3>

            @if (vehicleType() === 'CAR') {
              <form [formGroup]="carForm" (ngSubmit)="calculateCar()" class="space-y-5">
                <div>
                  <label class="block text-sm font-medium text-slate-300 mb-2">
                    Engine Capacity (cc)
                  </label>
                  <input formControlName="engineCapacity" type="number" placeholder="e.g. 2000"
                         class="w-full px-4 py-3 rounded-xl border text-white placeholder-slate-500 outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                         style="background:rgba(15,23,42,0.8); border-color:rgba(71,85,105,0.5);">
                  @if (carForm.get('engineCapacity')?.invalid && carForm.get('engineCapacity')?.touched) {
                    <p class="text-red-400 text-xs mt-1">Enter a valid engine capacity (min 1)</p>
                  }
                </div>

                <div>
                  <label class="block text-sm font-medium text-slate-300 mb-2">
                    Top Speed (km/h)
                  </label>
                  <input formControlName="topSpeed" type="number" step="0.1" placeholder="e.g. 250"
                         class="w-full px-4 py-3 rounded-xl border text-white placeholder-slate-500 outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                         style="background:rgba(15,23,42,0.8); border-color:rgba(71,85,105,0.5);">
                  @if (carForm.get('topSpeed')?.invalid && carForm.get('topSpeed')?.touched) {
                    <p class="text-red-400 text-xs mt-1">Enter a valid top speed (min 1)</p>
                  }
                </div>

                <div>
                  <label class="block text-sm font-medium text-slate-300 mb-2">
                    Scale Factor <span class="text-slate-500 text-xs">(optional, default: 1.0)</span>
                  </label>
                  <input formControlName="scaleFactor" type="number" step="0.1" placeholder="e.g. 1.5"
                         class="w-full px-4 py-3 rounded-xl border text-white placeholder-slate-500 outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                         style="background:rgba(15,23,42,0.8); border-color:rgba(71,85,105,0.5);">
                </div>

                <button type="submit" [disabled]="loading()"
                        class="w-full py-3 rounded-xl font-semibold text-white transition-all hover:scale-[1.02] disabled:opacity-50"
                        style="background:linear-gradient(135deg,#2563eb,#1d4ed8);">
                  @if (loading()) { Calculating... } @else { Calculate Car Speed }
                </button>
              </form>
            } @else {
              <form [formGroup]="bikeForm" (ngSubmit)="calculateBicycle()" class="space-y-5">
                <div>
                  <label class="block text-sm font-medium text-slate-300 mb-2">
                    Number of Gears
                  </label>
                  <input formControlName="gearCount" type="number" placeholder="e.g. 21"
                         class="w-full px-4 py-3 rounded-xl border text-white placeholder-slate-500 outline-none focus:ring-2 focus:ring-emerald-500/50 transition-all"
                         style="background:rgba(15,23,42,0.8); border-color:rgba(71,85,105,0.5);">
                  @if (bikeForm.get('gearCount')?.invalid && bikeForm.get('gearCount')?.touched) {
                    <p class="text-red-400 text-xs mt-1">Enter a valid gear count (min 1)</p>
                  }
                </div>

                <div>
                  <label class="block text-sm font-medium text-slate-300 mb-2">
                    Max Pedal Speed (km/h)
                  </label>
                  <input formControlName="maxPedalSpeed" type="number" step="0.1" placeholder="e.g. 35"
                         class="w-full px-4 py-3 rounded-xl border text-white placeholder-slate-500 outline-none focus:ring-2 focus:ring-emerald-500/50 transition-all"
                         style="background:rgba(15,23,42,0.8); border-color:rgba(71,85,105,0.5);">
                  @if (bikeForm.get('maxPedalSpeed')?.invalid && bikeForm.get('maxPedalSpeed')?.touched) {
                    <p class="text-red-400 text-xs mt-1">Enter a valid speed (min 1)</p>
                  }
                </div>

                <div>
                  <label class="block text-sm font-medium text-slate-300 mb-2">
                    Scale Factor <span class="text-slate-500 text-xs">(optional, default: 1.0)</span>
                  </label>
                  <input formControlName="scaleFactor" type="number" step="0.1" placeholder="e.g. 1.2"
                         class="w-full px-4 py-3 rounded-xl border text-white placeholder-slate-500 outline-none focus:ring-2 focus:ring-emerald-500/50 transition-all"
                         style="background:rgba(15,23,42,0.8); border-color:rgba(71,85,105,0.5);">
                </div>

                <button type="submit" [disabled]="loading()"
                        class="w-full py-3 rounded-xl font-semibold text-white transition-all hover:scale-[1.02] disabled:opacity-50"
                        style="background:linear-gradient(135deg,#10b981,#059669);">
                  @if (loading()) { Calculating... } @else { Calculate Bicycle Speed }
                </button>
              </form>
            }
          </div>

          <!-- Result Panel -->
          <div class="p-6 rounded-2xl border border-slate-700/50 flex flex-col"
               style="background:rgba(30,41,59,0.7);">
            <h3 class="text-lg font-semibold text-white mb-5">📊 Result</h3>

            @if (result()) {
              <div class="flex-1 space-y-4 animate-fade-in">
                <!-- Main speed display -->
                <div class="p-6 rounded-xl text-center border"
                     [style.border-color]="vehicleType() === 'CAR' ? 'rgba(37,99,235,0.3)' : 'rgba(16,185,129,0.3)'"
                     [style.background]="vehicleType() === 'CAR' ? 'rgba(37,99,235,0.08)' : 'rgba(16,185,129,0.08)'">
                  <div class="text-slate-400 text-sm mb-2">Calculated Speed</div>
                  <div class="text-5xl font-extrabold mb-1"
                       [style.color]="vehicleType() === 'CAR' ? '#60a5fa' : '#34d399'">
                    {{ result()!.speed }}
                  </div>
                  <div class="text-slate-400 text-lg font-medium">km/h</div>
                </div>

                @if (result()!.scaleFactor !== 1) {
                  <div class="p-4 rounded-xl border border-purple-500/20 bg-purple-500/5 text-center">
                    <div class="text-slate-400 text-sm mb-1">Scaled Speed (×{{ result()!.scaleFactor }})</div>
                    <div class="text-3xl font-bold text-purple-400">{{ result()!.scaledSpeed }} <span class="text-lg">km/h</span></div>
                  </div>
                }

                <!-- Details -->
                <div class="space-y-2">
                  @if (result()!.type === 'CAR') {
                    <div class="flex justify-between py-2 border-b border-slate-700/50">
                      <span class="text-slate-400 text-sm">Engine Capacity</span>
                      <span class="text-white text-sm font-medium">{{ result()!.engineCapacity }} cc</span>
                    </div>
                    <div class="flex justify-between py-2 border-b border-slate-700/50">
                      <span class="text-slate-400 text-sm">Top Speed Input</span>
                      <span class="text-white text-sm font-medium">{{ result()!.topSpeed }} km/h</span>
                    </div>
                  } @else {
                    <div class="flex justify-between py-2 border-b border-slate-700/50">
                      <span class="text-slate-400 text-sm">Gear Count</span>
                      <span class="text-white text-sm font-medium">{{ result()!.gearCount }}</span>
                    </div>
                    <div class="flex justify-between py-2 border-b border-slate-700/50">
                      <span class="text-slate-400 text-sm">Max Pedal Speed</span>
                      <span class="text-white text-sm font-medium">{{ result()!.maxPedalSpeed }} km/h</span>
                    </div>
                  }
                  <div class="flex justify-between py-2">
                    <span class="text-slate-400 text-sm">Scale Factor</span>
                    <span class="text-white text-sm font-medium">×{{ result()!.scaleFactor }}</span>
                  </div>
                </div>

                <div class="p-3 rounded-lg bg-green-500/10 border border-green-500/20 text-green-400 text-sm text-center">
                  ✅ Result saved to your history
                </div>
              </div>
            } @else {
              <div class="flex-1 flex flex-col items-center justify-center text-slate-500 gap-3">
                <div class="text-6xl opacity-30">⚡</div>
                <p class="text-center">Fill in the parameters and click calculate to see the result here.</p>
              </div>
            }

            @if (error()) {
              <div class="mt-4 p-4 rounded-xl border border-red-500/30 bg-red-500/10 text-red-400 text-sm">
                {{ error() }}
              </div>
            }
          </div>
        </div>
      </main>
    </div>
  `
})
export class CalculatorComponent {
  private speedService = inject(SpeedService);
  private fb = inject(FormBuilder);

  vehicleType = signal<'CAR' | 'BICYCLE'>('CAR');
  loading = signal(false);
  result = signal<CalculationResponse | null>(null);
  error = signal('');

  carForm = this.fb.group({
    engineCapacity: [null, [Validators.required, Validators.min(1)]],
    topSpeed: [null, [Validators.required, Validators.min(1)]],
    scaleFactor: [1.0]
  });

  bikeForm = this.fb.group({
    gearCount: [null, [Validators.required, Validators.min(1)]],
    maxPedalSpeed: [null, [Validators.required, Validators.min(1)]],
    scaleFactor: [1.0]
  });

  calculateCar() {
    if (this.carForm.invalid) { this.carForm.markAllAsTouched(); return; }
    this.loading.set(true);
    this.error.set('');
    this.result.set(null);

    const val = this.carForm.value;
    this.speedService.calculateCar({
      engineCapacity: val.engineCapacity!,
      topSpeed: val.topSpeed!,
      scaleFactor: val.scaleFactor ?? 1.0
    }).subscribe({
      next: res => { this.result.set(res.data); this.loading.set(false); },
      error: err => { this.error.set(err.error?.message || 'Calculation failed'); this.loading.set(false); }
    });
  }

  calculateBicycle() {
    if (this.bikeForm.invalid) { this.bikeForm.markAllAsTouched(); return; }
    this.loading.set(true);
    this.error.set('');
    this.result.set(null);

    const val = this.bikeForm.value;
    this.speedService.calculateBicycle({
      gearCount: val.gearCount!,
      maxPedalSpeed: val.maxPedalSpeed!,
      scaleFactor: val.scaleFactor ?? 1.0
    }).subscribe({
      next: res => { this.result.set(res.data); this.loading.set(false); },
      error: err => { this.error.set(err.error?.message || 'Calculation failed'); this.loading.set(false); }
    });
  }
}
