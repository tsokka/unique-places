import {inject} from '@angular/core';
import {HttpErrorResponse, HttpInterceptorFn} from '@angular/common/http';
import {Router} from '@angular/router';
import {catchError, switchMap, throwError} from 'rxjs';
import {API_URL} from '../../app.config';
import {AuthStore} from '../stores/auth-store';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const apiUrl: string = inject(API_URL);
  const authStore: AuthStore = inject(AuthStore);
  const router: Router = inject(Router);

  if (!req.url.startsWith(`${apiUrl}/`) || req.url === `${apiUrl}/auth/login` || req.url === `${apiUrl}/auth/refresh`) {
    return next(req);
  }

  const accessToken: string | null = authStore.accessToken();

  const authReq = accessToken
    ? req.clone({
      setHeaders: {Authorization: `Bearer ${accessToken}`},
    })
    : req;

  return next(authReq).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status !== 401) {
        return throwError(() => error);
      }

      return authStore.refreshAccessToken().pipe(
        catchError((refreshError: unknown) => {
          authStore.clearSession();
          void router.navigate(['/login']);
          return throwError(() => refreshError);
        }),
        switchMap((newAccessToken: string) => next(req.clone({
          setHeaders: {Authorization: `Bearer ${newAccessToken}`},
        })).pipe(
          catchError((retryError: HttpErrorResponse) => {
            if (retryError.status === 401) {
              authStore.clearSession();
              void router.navigate(['/login']);
            }

            return throwError(() => retryError);
          }),
        )),
      );
    }),
  );
};
