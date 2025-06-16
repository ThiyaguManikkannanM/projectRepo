import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Router } from "@angular/router";
import { ICurrentUser, Iuser } from '../app/Model/user.model';
import { BehaviorSubject } from "rxjs";

const BASE_URL = 'https://identitytoolkit.googleapis.com/v1/accounts';
const API_KEY = 'AIzaSyBMJCnhYo6cJYZFB54sBqhNUwf0XMB4ekw'; 

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  signup(user: Iuser) {
    throw new Error('Method not implemented.');
  }
 

   private currentUserSource = new BehaviorSubject<ICurrentUser | null>(null);
   currentUser = this.currentUserSource.asObservable();
  constructor(private http: HttpClient, private router: Router) {}

  register(user: Iuser) {
    const registerModel = {
      email: user.emailAddress,
      password: user.password,
      returnSecureToken: true,
    };

    this.http.post<ICurrentUser>(`${BASE_URL}:signUp?key=${API_KEY}`, registerModel)
      .subscribe({
        next: (response: ICurrentUser) => {
         
         console.log('Registration successful:', response);
         this.currentUserSource.next(response);
         this.setlocalStorage(response);
          this.router.navigate(['/home']);
        },
        error: (error) => {
          const errorMessage = error.error?.error?.message;
          if (errorMessage === 'EMAIL_EXISTS') {
            alert('This email is already registered. Please try logging in.');
          } else {
            alert('Registration failed: ' + errorMessage);
          }
          console.error('Registration failed:', errorMessage);
        }
      });
  }

  login(user: Iuser) {
    const loginModel = {
      email: user.emailAddress,
      password: user.password,
      returnSecureToken: true,
    };

    this.http.post<ICurrentUser>(`${BASE_URL}:signInWithPassword?key=${API_KEY}`, loginModel)
      .subscribe({
        next: (response: ICurrentUser) => {
          console.log('Login successful:', response);
          this.currentUserSource.next(response);
          this.setlocalStorage(response);
          this.router.navigate(['/home']);
        },
        error: (error) => {
          const errorMessage = error.error?.error?.message;
          if (errorMessage === 'INVALID_PASSWORD' || errorMessage === 'EMAIL_NOT_FOUND') {
            alert('Invalid email or password. Please try again.');
          } else {
            alert('Login failed: ' + errorMessage);
          }
          console.error('Login failed:', errorMessage);
        }
      });
  }

  logout(){
    this.removeLocalStorage();
    this.currentUserSource.next(null);
  }
  autoLogin() {
    const userJson = localStorage.getItem('user');
    if (userJson) {
      const user: ICurrentUser = JSON.parse(userJson);
      this.currentUserSource.next(user);
      console.log('Auto-login executed');
    }
  }
  

  setlocalStorage(user: ICurrentUser) {
    localStorage.setItem('user', JSON.stringify(user));
  }
  removeLocalStorage(){
    localStorage.removeItem('user');
  }
}
