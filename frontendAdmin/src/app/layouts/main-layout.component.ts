
import { Component } from '@angular/core';
import {AuthService} from '../services/auth.service';

@Component({
  selector: 'app-main-layout',
  standalone: false,
  templateUrl: './main-layout.component.html',
  styleUrls: ['./main-layout.component.css']
})
export class MainLayoutComponent {

    constructor(private authService: AuthService) {}
  
    logout(): void {
      this.authService.logout();
    }

    toggleTheme() {
        document.body.classList.toggle('dark-mode');
    }

}
