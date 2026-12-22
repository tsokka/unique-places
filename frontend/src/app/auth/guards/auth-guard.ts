import {inject} from '@angular/core';
import {CanActivateChildFn, Router} from '@angular/router';
import {AuthStore} from '../stores/auth-store';

export const authGuard: CanActivateChildFn = () => {
  const authStore: AuthStore = inject(AuthStore);
  const router: Router = inject(Router);

  return authStore.isLoggedIn() ? true : router.createUrlTree(['/login']);
};
