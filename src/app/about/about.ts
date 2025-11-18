import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-about',
  templateUrl: './about.html',
  styleUrls: ['./about.css'],
  standalone: true,
})
export class About {
  constructor(private router:Router) {}
  goToHome() {
    this.router.navigate(['/home']);
  }
}
