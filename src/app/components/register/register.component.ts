import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { InputComponent } from '../shared/input.component';
import { SelectComponent } from '../shared/select.component';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, InputComponent, SelectComponent],
  template: `
    <div class="min-h-screen bg-slate-950 flex items-center justify-center p-4">
      <div class="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-2xl backdrop-blur-md bg-opacity-70">
        <!-- Logo/Title -->
        <div class="text-center mb-8">
          <h2 class="text-3xl font-bold tracking-tight text-white mb-2 bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 bg-clip-text text-transparent">
            Create Account
          </h2>
          <p class="text-slate-400 text-sm">Sign up to get started with the platform</p>
        </div>

        <form (ngSubmit)="onSubmit()" #registerForm="ngForm" class="space-y-4">
          <app-input
            label="Full Name"
            placeholder="Enter your name"
            type="text"
            name="name"
            [(ngModel)]="name"
            required
          ></app-input>

          <app-input
            label="Email Address"
            placeholder="Enter your email"
            type="email"
            name="email"
            [(ngModel)]="email"
            required
          ></app-input>

          <app-input
            label="Password"
            placeholder="Create a strong password"
            type="password"
            name="password"
            [(ngModel)]="password"
            required
          ></app-input>

          <app-select
            label="Account Role"
            name="role"
            placeholder="Select a role"
            [options]="roleOptions"
            [(ngModel)]="role"
            required
          ></app-select>

          <div *ngIf="errorMessage" class="p-3 bg-red-900 bg-opacity-30 border border-red-700 text-red-200 text-sm rounded-lg">
            {{ errorMessage }}
          </div>

          <button
            type="submit"
            [disabled]="registerForm.invalid || isLoading"
            class="w-full py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold rounded-lg shadow-lg focus:outline-none focus:ring-2 focus:ring-purple-600 focus:ring-offset-2 focus:ring-offset-slate-900 disabled:opacity-50 disabled:cursor-not-allowed transition-all mt-6"
          >
            {{ isLoading ? 'Creating account...' : 'Create Account' }}
          </button>
        </form>

        <div class="text-center mt-6 text-sm text-slate-400">
          Already have an account? 
          <a routerLink="/login" class="text-purple-400 hover:underline font-semibold">Sign In</a>
        </div>
      </div>
    </div>
  `
})
export class RegisterComponent {
  name = '';
  email = '';
  password = '';
  role = 'USER';
  isLoading = false;
  errorMessage = '';

  roleOptions = [
    { label: 'Standard User', value: 'USER' },
    { label: 'Administrator (CRUD Access)', value: 'ADMIN' }
  ];

  constructor(private authService: AuthService, private router: Router) {
    if (this.authService.isAuthenticated()) {
      this.router.navigate(['/dashboard']);
    }
  }

  onSubmit(): void {
    if (!this.name || !this.email || !this.password || !this.role) return;

    this.isLoading = true;
    this.errorMessage = '';

    this.authService.register({
      name: this.name,
      email: this.email,
      password: this.password,
      role: this.role
    }).subscribe({
      next: (res) => {
        this.isLoading = false;
        if (res.success) {
          this.router.navigate(['/dashboard']);
        } else {
          this.errorMessage = res.message || 'Registration failed';
        }
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMessage = err.error?.message || 'Email might already be in use or server unavailable';
      }
    });
  }
}
