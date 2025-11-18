import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private loggedIn = false;

  login() {
    this.loggedIn = true;
    if (typeof window !== 'undefined') {
      localStorage.setItem('loggedIn', 'true');
    }
  }

  logout() {
    this.loggedIn = false;
    if (typeof window !== 'undefined') {
      localStorage.removeItem('loggedIn');
    }
  }

  isLoggedIn(): boolean {
    if (typeof window === 'undefined') return this.loggedIn;
    return localStorage.getItem('loggedIn') === 'true';
  }
}
