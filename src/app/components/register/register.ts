import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { User } from '../../Interface/user';
import { UserService } from '../../service/user-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  private Id = signal<number>(1);
  private userservice = inject(UserService);
  router = inject(Router);
  RegisterForm = new FormGroup({
    name: new FormControl('', [Validators.required, Validators.minLength(3)]),
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required]),
    role: new FormControl('Admin', [Validators.required]),
  });
  onSubmit() {
    if (this.RegisterForm.valid) {
      const user: User = {
        id: this.Id(),
        name: this.RegisterForm.value.name!,
        email: this.RegisterForm.value.email!,
        password: this.RegisterForm.value.password!,
        role: this.RegisterForm.value.role! as any,
      };
      if (this.userservice.CheckUser(user)) {
        alert('User with this email already exists!');
        return;
      } else {
        console.log(user);

        this.Id.update((id) => id + 1);

        this.userservice.addUser(user);
        alert('Registration successful!');
        this.router.navigate(['/login']);
      }
      this.RegisterForm.reset();
    } else {
      this.RegisterForm.markAllAsTouched();
      return;
    }
  }
}
