import {computed, inject, Service, signal, Signal, WritableSignal} from '@angular/core';
import {finalize, map, Observable, of, tap, throwError} from 'rxjs';
import {LocalStorage} from '../../shared/local-storage';
import {AuthRepository} from '../repositories/auth-repository';
import {LoginRequest, LoginResponse, RefreshResponse, User} from '../types';

@Service()
export class AuthStore {
  private readonly _accessTokenKey: string = 'access';
  private readonly _refreshTokenKey: string = 'refresh';
  private readonly _userKey: string = 'user';

  private readonly _localStorage: LocalStorage = inject(LocalStorage);
  private readonly _authRepository: AuthRepository = inject(AuthRepository);

  public readonly accessToken: WritableSignal<string | null> = signal<string | null>(this._localStorage.getItem<string>(this._accessTokenKey));
  public readonly refreshToken: WritableSignal<string | null> = signal<string | null>(this._localStorage.getItem<string>(this._refreshTokenKey));
  public readonly user: WritableSignal<User | null> = signal<User | null>(this._localStorage.getItem<User>(this._userKey));

  public readonly isLoggedIn: Signal<boolean> = computed(() => !!this.accessToken());

  public login(data: LoginRequest): Observable<LoginResponse> {
    return this._authRepository.login(data).pipe(
      tap((response: LoginResponse) => {
        this._localStorage.setItem(this._accessTokenKey, response.accessToken);
        this._localStorage.setItem(this._refreshTokenKey, response.refreshToken);
        this._localStorage.setItem(this._userKey, response.user);

        this.accessToken.set(response.accessToken);
        this.refreshToken.set(response.refreshToken);
        this.user.set(response.user);
      }),
    );
  }

  public logout(): Observable<void> {
    const refreshToken: string | null = this.refreshToken();

    if (!refreshToken) {
      this.clearSession();
      return of(undefined);
    }

    return this._authRepository.logout({refreshToken}).pipe(
      map(() => undefined),
      finalize(() => this.clearSession()),
    );
  }

  public clearSession(): void {
    this._localStorage.removeItem(this._accessTokenKey);
    this._localStorage.removeItem(this._refreshTokenKey);
    this._localStorage.removeItem(this._userKey);

    this.accessToken.set(null);
    this.refreshToken.set(null);
    this.user.set(null);
  }

  public refreshAccessToken(): Observable<string> {
    const refreshToken: string | null = this.refreshToken();

    if (!refreshToken) {
      return throwError(() => new Error('Refresh Token отсутствует'));
    }

    return this._authRepository.refresh({refreshToken}).pipe(
      tap((response: RefreshResponse) => {
        this._localStorage.setItem(this._accessTokenKey, response.accessToken);
        this.accessToken.set(response.accessToken);
      }),
      map((response: RefreshResponse) => response.accessToken),
    );
  }
}
