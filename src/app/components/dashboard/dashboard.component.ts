import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="min-h-screen bg-slate-950 text-white flex flex-col md:flex-row">
      <!-- Sidebar -->
      <aside
        [class.translate-x-0]="isMobileMenuOpen"
        [class.-translate-x-full]="!isMobileMenuOpen"
        class="fixed md:static inset-y-0 left-0 w-64 bg-slate-900 border-r border-slate-800 flex flex-col z-30 transition-transform duration-300 md:translate-x-0"
      >
        <!-- Logo -->
        <div class="h-16 flex items-center px-6 border-b border-slate-800">
          <span class="text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
            Arvog Portal
          </span>
        </div>

        <!-- User profile summary -->
        <div class="p-6 border-b border-slate-800">
          <div class="flex items-center space-x-3">
            <div class="h-10 w-10 rounded-full bg-purple-600 flex items-center justify-center font-bold text-white uppercase shadow-md">
              {{ (currentUser()?.name || 'U').substring(0, 2) }}
            </div>
            <div class="truncate flex-1">
              <h4 class="text-sm font-semibold text-white truncate">{{ currentUser()?.name }}</h4>
              <span class="inline-block text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-slate-800 text-purple-400 mt-1">
                {{ currentUser()?.role }}
              </span>
            </div>
          </div>
        </div>

        <!-- Navigation Links -->
        <nav class="flex-1 p-4 space-y-1.5 overflow-y-auto">
          <a
            routerLink="/dashboard/products"
            routerLinkActive="bg-purple-900 bg-opacity-35 border-purple-500 text-white"
            class="flex items-center space-x-3 px-4 py-2.5 rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white border border-transparent transition-all"
            (click)="closeMobileMenu()"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
            <span>Products</span>
          </a>

          <a
            *ngIf="isAdmin()"
            routerLink="/dashboard/categories"
            routerLinkActive="bg-purple-900 bg-opacity-35 border-purple-500 text-white"
            class="flex items-center space-x-3 px-4 py-2.5 rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white border border-transparent transition-all"
            (click)="closeMobileMenu()"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
            <span>Categories</span>
          </a>

          <a
            *ngIf="isAdmin()"
            routerLink="/dashboard/users"
            routerLinkActive="bg-purple-900 bg-opacity-35 border-purple-500 text-white"
            class="flex items-center space-x-3 px-4 py-2.5 rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white border border-transparent transition-all"
            (click)="closeMobileMenu()"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
            <span>Users</span>
          </a>
        </nav>

        <!-- Logout button -->
        <div class="p-4 border-t border-slate-800">
          <button
            (click)="logout()"
            class="w-full flex items-center space-x-3 px-4 py-2.5 rounded-lg text-red-400 hover:bg-red-950 hover:bg-opacity-30 hover:text-red-300 border border-transparent transition-all"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      <!-- Overlay for Mobile Sidebar -->
      <div
        *ngIf="isMobileMenuOpen"
        (click)="closeMobileMenu()"
        class="fixed inset-0 bg-black bg-opacity-50 z-20 md:hidden"
      ></div>

      <!-- Main Content Area -->
      <div class="flex-1 flex flex-col min-w-0">
        <!-- Top Navbar -->
        <header class="h-16 bg-slate-900 border-b border-slate-800 flex items-center justify-between px-6 z-10">
          <button
            (click)="toggleMobileMenu()"
            class="md:hidden text-slate-400 hover:text-white focus:outline-none"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          <h2 class="text-lg font-semibold text-white hidden sm:block">
            Console Panel
          </h2>

          <div class="flex items-center space-x-4 ml-auto">
            <span class="text-xs text-slate-400 bg-slate-800 px-3 py-1.5 rounded-full border border-slate-700">
              Session Status: <span class="text-green-400 font-semibold">Active</span>
            </span>
          </div>
        </header>

        <!-- Main View router content -->
        <main class="flex-1 overflow-auto p-6">
          <router-outlet></router-outlet>
        </main>
      </div>
    </div>
  `
})
export class DashboardComponent {
  isMobileMenuOpen = false;

  constructor(private authService: AuthService) {}

  currentUser() {
    return this.authService.currentUser();
  }

  isAdmin(): boolean {
    return this.authService.isAdmin();
  }

  logout(): void {
    this.authService.logout();
  }

  toggleMobileMenu(): void {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }

  closeMobileMenu(): void {
    this.isMobileMenuOpen = false;
  }
}
