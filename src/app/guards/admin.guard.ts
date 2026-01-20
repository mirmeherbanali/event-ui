import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class AdminGuard implements CanActivate {
  constructor(private router: Router) {}

  canActivate(): boolean {
    const isAdmin = localStorage.getItem('is_admin') === 'true';
    console.log("isAdmin",isAdmin)
    if (!isAdmin) {
      this.router.navigate(['/']);
      return false;
    }

    return true;
  }
}
