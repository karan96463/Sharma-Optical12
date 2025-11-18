import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Home } from './home/home';
import { Profile } from './profile/profile';
import { Cart } from './cart/cart';
import { AuthGuard } from './auth-guard';
import { About } from './about/about';
import { Appt } from './appt/appt';
import { Camera } from './camera/camera';  // ✅ ensure correct class name
import { Product } from './product/product';
export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },  // ✅ only one default
  { path: 'login', component: Login },
  {path: 'product', component: Product, canActivate: [AuthGuard]},
  { path: 'home', component: Home, canActivate: [AuthGuard] },
  { path: 'profile', component: Profile, canActivate: [AuthGuard] },
  { path: 'cart', component: Cart, canActivate: [AuthGuard] },
  { path: 'about', component: About },
  { path: 'appt', component: Appt },
  { path: 'camera', component: Camera },         // ✅ corrected class name
  { path: '**', redirectTo: 'login' }                     // ✅ wildcard last
];
