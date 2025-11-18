import { Component, signal, computed } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  title = signal('Custom Angular Layout');
  showBack = signal(false);
  cartItemCount = signal(3);
  currentYear = computed(() => new Date().getFullYear());

  constructor(private router: Router) {}

  gotoMenu() {
    this.router.navigate(['/home']);
  }
  

  goToCart() {
    this.router.navigate(['/cart']);
  }

  goBack() {
    this.router.navigate(['/home']);
  }
}
