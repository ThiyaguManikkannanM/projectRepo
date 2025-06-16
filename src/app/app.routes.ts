import { Routes } from '@angular/router';
import { HomeComponent } from './core/home/home.component';
import { ProductUpsetComponent } from './products/product-upset/product-upset.component';
import { ProductComponent } from './products/product/product.component';
import { NotFoundComponent } from './core/not-found/not-found.component';
import { UserAuthComponent } from './user/user-auth/user-auth.component';
import { AuthGuard } from './_guards/auth.guards';

export const appRoutes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'user-auth', component: UserAuthComponent },
  { path: 'product-upset', component: ProductUpsetComponent },
  { path: 'product-upset/:id', component: ProductUpsetComponent },
  { path: 'product/:id', component: ProductComponent, canActivate: [AuthGuard] },
  { path: 'not-found', component: NotFoundComponent },
  { path: '**', redirectTo: 'not-found' }
];
