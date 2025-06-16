import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { ICurrentUser } from '../../Model/user.model';
import { Subscription } from 'rxjs';
import { AuthService } from '../../../services/auth.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterModule, CommonModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent implements OnInit, OnDestroy {
  user: ICurrentUser | null = null;
  userSub: Subscription | undefined;

  constructor(private authService: AuthService,
    private router: Router,
    private toastr:ToastrService
  ) {}

  ngOnInit() { 
    this.userSub = this.authService.currentUser.subscribe((currentUser: ICurrentUser | null) => {
      this.user = currentUser; 
    });
  }

  onLogout() {
    
   this.authService.logout();
   this.toastr.warning('Logged out Successfully');
   this.router.navigateByUrl('/');
  }

  ngOnDestroy() {
    if (this.userSub) {
      this.userSub.unsubscribe();
    }
  }
}
