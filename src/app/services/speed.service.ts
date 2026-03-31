import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import {
  ApiResponse,
  BicycleCalculationRequest,
  CalculationResponse,
  CarCalculationRequest,
  DashboardStats
} from '../models/models';

@Injectable({ providedIn: 'root' })
export class SpeedService {
  private baseUrl = `${environment.apiUrl}/speed`;

  constructor(private http: HttpClient) {}

  calculateCar(request: CarCalculationRequest): Observable<ApiResponse<CalculationResponse>> {
    return this.http.post<ApiResponse<CalculationResponse>>(`${this.baseUrl}/calculate/car`, request);
  }

  calculateBicycle(request: BicycleCalculationRequest): Observable<ApiResponse<CalculationResponse>> {
    return this.http.post<ApiResponse<CalculationResponse>>(`${this.baseUrl}/calculate/bicycle`, request);
  }

  getHistory(): Observable<ApiResponse<CalculationResponse[]>> {
    return this.http.get<ApiResponse<CalculationResponse[]>>(`${this.baseUrl}/history`);
  }

  getDashboardStats(): Observable<ApiResponse<DashboardStats>> {
    return this.http.get<ApiResponse<DashboardStats>>(`${this.baseUrl}/dashboard`);
  }
}
