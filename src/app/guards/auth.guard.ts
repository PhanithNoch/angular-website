import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);

  // Replace this with your actual AuthService check
  const isLoggedIn = !!localStorage.getItem('auth_token');

  if (isLoggedIn) {
    return true;
  }

  // Redirect unauthenticated users to /login (and optionally pass returnUrl)
  return router.createUrlTree(['/admin/login'], {
    queryParams: { returnUrl: state.url }
  });
};
