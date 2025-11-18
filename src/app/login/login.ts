import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../auth';


@Component({
  selector: 'app-login',
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
  standalone: true,
})
export class Login {
  email: string = '';
  password:string =  '';
  constructor(private router: Router, private auth: AuthService) {}


  login() {
  console.log('Login button clicked!');
  this.auth.login();
  this.router.navigate(['/home']);
}
  goToHome() {
    this.router.navigate(['/home']);
  }
  goToSignup() {
    this.router.navigate(['/signup']);
  }
}
