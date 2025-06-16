import { Injectable } from "@angular/core";

@Injectable({
  providedIn: 'root'
})
export class loggerServices {
  logInformation(message: string) {
    console.warn('Customer Logger: ' + message);
  }
}
