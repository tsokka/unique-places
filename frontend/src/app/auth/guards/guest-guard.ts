import {inject} from '@angular/core';
import {CanActivateFn, Router} from '@angular/router';
import {AuthStore} from '../stores/auth-store';

export const guestGuard: CanActivateFn = () => {
  const authStore: AuthStore = inject(AuthStore);
  const router: Router = inject(Router);

  return authStore.isLoggedIn() ? router.createUrlTree(['/places']) : true;
};
