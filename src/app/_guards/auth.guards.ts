import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

export const AuthGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  const user = localStorage.getItem('user');

  if (user) {
    return true;
  } else {
    router.navigate(['/user-auth']);
    return false;
  }
};
