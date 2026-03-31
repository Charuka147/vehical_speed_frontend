export interface AuthResponse {
  token: string;
  username: string;
  email: string;
  role: string;
  userId: number;
}

export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface CarCalculationRequest {
  engineCapacity: number;
  topSpeed: number;
  scaleFactor?: number;
}

export interface BicycleCalculationRequest {
  gearCount: number;
  maxPedalSpeed: number;
  scaleFactor?: number;
}

export interface CalculationResponse {
  id: number;
  type: 'CAR' | 'BICYCLE';
  speed: number;
  scaledSpeed: number;
  scaleFactor: number;
  engineCapacity?: number;
  topSpeed?: number;
  gearCount?: number;
  maxPedalSpeed?: number;
  username: string;
  createdAt: string;
}

export interface DashboardStats {
  totalCalculations: number;
  averageSpeed: number;
  carCount: number;
  bicycleCount: number;
  maxSpeed: number;
  minSpeed: number;
}

export interface UserDto {
  id: number;
  username: string;
  email: string;
  role: string;
  enabled: boolean;
  createdAt: string;
  calculationCount: number;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}
