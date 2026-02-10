import { Component, inject, signal } from '@angular/core';
import { UserService } from '../../service/user-service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  email = signal<string>('');
  password = signal<string>('');
  userService = inject(UserService);
  router = inject(Router);
  OnSubmit() {
    const User = { email: this.email(), password: this.password() };
    const FoundUser = this.userService.CheckLogin(User);
    if (FoundUser) {
      this.userService.Login();
      alert('Login successful!');
      if (FoundUser.role == 'Admin') {
        this.router.navigate(['/AdminDashboard']);
      } else if (FoundUser.role == 'User') {
        this.router.navigate(['/UserDashboard']);
      }
      console.log('UserLoggedIn:', FoundUser);
    } else {
      alert('Invalid email or password!');
    }
  }
}
