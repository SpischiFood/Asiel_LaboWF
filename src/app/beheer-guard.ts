import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

export const beheerGuard: CanActivateFn = (route, state) => {
  if (route.queryParamMap.get('code') === 'poot2026') return true;
  return inject(Router).parseUrl('/');
};
