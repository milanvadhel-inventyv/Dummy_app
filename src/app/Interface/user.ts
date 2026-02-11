export interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  role: UserRole;
}
enum UserRole {
  Admin = 'Admin',
  User = 'User',
  Guest = 'Guest',
}
