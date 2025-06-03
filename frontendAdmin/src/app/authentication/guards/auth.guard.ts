import { Injectable } from '@angular/core';
import { CanActivate, Router, UrlTree } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  constructor(private authService: AuthService, private router: Router) {}

  canActivate(): boolean | UrlTree {
    // Vérifie si le token existe et est valide
    const token = this.authService.getToken();
    const isAuthenticated = !!token;

    if (isAuthenticated) {
      return true;
    } else {
      // Redirige vers /admin/login
      return this.router.parseUrl('/admin/login');
    }
  }
}
