import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-appt',
  templateUrl: './appt.html',
  styleUrls: ['./appt.css'],
  standalone: true,
})
export class Appt {
  name: string = '';
  email: string = '';
  phone: string = '';
  date: string = '';
  time: string = '';
  message: string = '';

  constructor(private router: Router) {}

  bookAppointment() {
    if (this.name && this.email && this.phone && this.date && this.time) {
      alert(`✅ Appointment booked successfully!\n\nName: ${this.name}\nDate: ${this.date} at ${this.time}`);
      this.router.navigate(['/home']);
    } else {
      alert('⚠️ Please fill all required fields before submitting.');
    }
  }

  goHome() {
    this.router.navigate(['/home']);
  }
}
