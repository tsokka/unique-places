import {inject, Service} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {API_URL} from '../../app.config';
import {LoginRequest, LoginResponse, RefreshRequest, RefreshResponse, LogoutResponse, UserResponse} from '../types';

@Service()
export class AuthRepository {
  private readonly _http: HttpClient = inject(HttpClient);
  private readonly _apiUrl: string = inject(API_URL);

  public login(data: LoginRequest): Observable<LoginResponse> {
    return this._http.post<LoginResponse>(`${this._apiUrl}/auth/login`, data);
  }

  public refresh(data: RefreshRequest): Observable<RefreshResponse> {
    return this._http.post<RefreshResponse>(`${this._apiUrl}/auth/refresh`, data);
  }

  public logout(data: RefreshRequest): Observable<LogoutResponse> {
    return this._http.post<LogoutResponse>(`${this._apiUrl}/auth/logout`, data);
  }

  public me(): Observable<UserResponse> {
    return this._http.get<UserResponse>(`${this._apiUrl}/auth/me`);
  }
}
