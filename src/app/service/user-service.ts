import { Injectable, signal } from '@angular/core';
import { User } from '../Interface/user';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  users = signal<User[]>([
    {
      id: 0,
      name: 'Admin',
      email: 'Admin@gmail.com',
      password: 'Admin@123',
      role: 'Admin' as any,
    },{
      id: 1,
      name: 'User',
      email:"User@gmail.com",
      password:"User@123",
      role:'User' as any,
    }
  ]);
  IsAuthenticated = signal<boolean>(false);
  IsUserAuthenticate(): boolean {
    return this.IsAuthenticated();
  }
  addUser(user: User) {
    this.users.update((currentusers) => [...currentusers, user]);
  }
  CheckLogin(User: { email: string; password: string }): User {
    const currentUsers = this.users();
    const foundUser = currentUsers.find(
      (u) => u.email == User.email && u.password == User.password,
    );
    return foundUser!;
  }
  CheckUser(user: User): boolean {
    const currentUsers = this.users();
    return currentUsers.some((u) => u.email == user.email);
  }
  Login() {
    this.IsAuthenticated.set(true);
  }
  Logout() {
    this.IsAuthenticated.set(false);
  }
}
