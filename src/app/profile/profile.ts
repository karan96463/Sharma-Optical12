import { Component } from '@angular/core';
import { RouterModule, Router } from '@angular/router';
import { AlertController} from '@ionic/angular';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.html',
  styleUrls: ['./profile.css'],
  imports: [RouterModule],
  standalone: true,
  providers: [AlertController],
})
export class Profile {
  profileImage = 'assests/photo/women.jpeg';
  userName = 'Sharma Optical';
  userEmail = 'ks5741963@gmail.com';
  isDarkMode = true;

  selectedLanguage = "English"; // default language

  constructor(
    private router: Router,
    private alertController: AlertController
  ) {}

  changeProfileImage() {
    alert('Change profile image clicked');
  }

  editProfile() {
    alert('Edit profile clicked');
  }

  toggleDarkMode(event: any) {
    this.isDarkMode = event.target.checked;
  }

  // ✅ NEW: Language selection popup
  async openLanguageMenu() {
    const alert = await this.alertController.create({
      header: 'Choose Language',
      inputs: [
        { label: 'English', type: 'radio', value: 'English', checked: this.selectedLanguage === 'English' },
        { label: 'Hindi', type: 'radio', value: 'Hindi', checked: this.selectedLanguage === 'Hindi' },
        { label: 'Punjabi', type: 'radio', value: 'Punjabi', checked: this.selectedLanguage === 'Punjabi' },
        { label: 'Hinglish', type: 'radio', value: 'Hinglish', checked: this.selectedLanguage === 'Hinglish' },
        { label: 'French', type: 'radio', value: 'French', checked: this.selectedLanguage === 'French' },
      ],
      buttons: [
        { text: 'Cancel', role: 'cancel' },
        {
          text: 'OK',
          handler: (value) => {
            this.selectedLanguage = value;
          }
        }
      ]
    });

    await alert.present();
  }

  viewNotifications() {
    alert('View notifications clicked');
  }

  viewOrders() {
    alert('View orders clicked');
  }

  viewPaymentMethods() {
    alert('View payment methods clicked');
  }

  viewAddresses() {
    alert('View addresses clicked');
  }

  viewPrescriptions() {
    alert('View prescriptions clicked');
  }

  logout() {
    this.router.navigate(['/login']);
  }
}
