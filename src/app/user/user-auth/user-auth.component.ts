import { Component, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { Iuser } from '../../Model/user.model';
import { AuthService } from '../../../services/auth.service';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { authInterceptor } from '../../_interceptor/auth.interceptor';

@Component({
  selector: 'app-user-auth',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user-auth.component.html',
  styleUrls: ['./user-auth.component.css'],
 
})
export class UserAuthComponent {
  issignupMode: boolean = false;
  user: Iuser = { emailAddress: '', password: '' };

  @ViewChild('f', { static: false }) authForm!: NgForm;

  constructor(private authService: AuthService) {}

  registerToggle() {
    this.issignupMode = !this.issignupMode;
  }

  onSubmit() {
    if (!this.authForm.valid) {
      return;
    }

    const { emailAddress, password } = this.authForm.value;
    this.user = {
      emailAddress,
      password,
    };

    if (this.issignupMode) {
      this.authService.signup(this.user);
    } else {
      this.authService.login(this.user);
    }
  }
}