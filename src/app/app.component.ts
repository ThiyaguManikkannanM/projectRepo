import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';

import { AuthService } from '../services/auth.service';
import { authInterceptor } from './_interceptor/auth.interceptor';
import { NavbarComponent } from './core/navbar/navbar.component';
import { ToastrModule } from 'ngx-toastr';
import { MainComponent } from './core/main/main.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    NavbarComponent,
    FormsModule,
    MainComponent,
    ToastrModule
    // ToastrModule.forRoot({
    //   closeButton:true,
    //   positionClass:'toast-bottom-right'
    // }),
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],

})
export class AppComponent {
  constructor(private authService: AuthService) {
    this.authService.autoLogin();
  }
}