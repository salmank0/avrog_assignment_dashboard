import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserService } from '../../services/user.service';
import { User } from '../../services/auth.service';
import { InputComponent } from '../shared/input.component';
import { SelectComponent } from '../shared/select.component';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, FormsModule, InputComponent, SelectComponent],
  template: `
    <div class="space-y-6">
      <!-- Title & Actions Header -->
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 class="text-2xl font-bold text-white">User Accounts</h1>
          <p class="text-sm text-slate-400">Manage login credentials and system authorization roles</p>
        </div>
        
        <div class="flex items-center flex-wrap gap-2.5">
          <button
            (click)="exportToCSV()"
            class="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg text-sm font-semibold transition-colors flex items-center space-x-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <span>Download CSV</span>
          </button>
          
          <button
            (click)="exportToExcel()"
            class="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg text-sm font-semibold transition-colors flex items-center space-x-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <span>Download Excel</span>
          </button>

          <button
            (click)="openModal()"
            class="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-sm font-semibold shadow-md transition-colors flex items-center space-x-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            <span>Add User</span>
          </button>
        </div>
      </div>

      <!-- Filters & Sorting Control Bar -->
      <div class="bg-slate-900 border border-slate-800 p-4 rounded-xl flex flex-col md:flex-row gap-4 items-center justify-between shadow-md">
        <!-- Search -->
        <div class="relative w-full md:max-w-sm">
          <input
            type="text"
            placeholder="Search users by name..."
            [(ngModel)]="searchQuery"
            (keyup.enter)="triggerSearch()"
            class="w-full pl-10 pr-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent transition-all"
          />
          <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>

        <div class="flex items-center space-x-4 w-full md:w-auto justify-end">
          <!-- Sorting controls -->
          <div class="flex items-center space-x-2">
            <span class="text-xs text-slate-400">Sort:</span>
            <select
              [(ngModel)]="sortOrder"
              (change)="onSortChange()"
              class="px-3 py-1.5 bg-slate-800 border border-slate-700 rounded-lg text-xs text-white focus:outline-none focus:ring-1 focus:ring-purple-600"
            >
              <option value="asc">A to Z</option>
              <option value="desc">Z to A</option>
            </select>
          </div>
          
          <button
            (click)="triggerSearch()"
            class="px-4 py-1.5 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-xs font-semibold transition-colors"
          >
            Apply Filters
          </button>
        </div>
      </div>

      <!-- Users Table Grid -->
      <div class="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-xl">
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="bg-slate-800 border-b border-slate-700 text-slate-400 text-xs uppercase font-bold tracking-wider">
                <th class="px-6 py-4">ID</th>
                <th class="px-6 py-4">Name</th>
                <th class="px-6 py-4">Email</th>
                <th class="px-6 py-4">Role</th>
                <th class="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-800 text-slate-300 text-sm">
              <tr *ngFor="let user of users" class="hover:bg-slate-800 hover:bg-opacity-40 transition-colors">
                <td class="px-6 py-4 font-semibold text-slate-500">#{{ user.id }}</td>
                <td class="px-6 py-4 font-medium text-white">{{ user.name }}</td>
                <td class="px-6 py-4">{{ user.email }}</td>
                <td class="px-6 py-4">
                  <span
                    [class.bg-purple-950]="user.role === 'ADMIN'"
                    [class.text-purple-400]="user.role === 'ADMIN'"
                    [class.bg-slate-800]="user.role === 'USER'"
                    [class.text-slate-400]="user.role === 'USER'"
                    class="inline-block text-xs font-bold px-2 py-0.5 rounded border border-transparent"
                    [class.border-purple-800]="user.role === 'ADMIN'"
                    [class.border-slate-700]="user.role === 'USER'"
                  >
                    {{ user.role }}
                  </span>
                </td>
                <td class="px-6 py-4 text-right">
                  <div class="flex items-center justify-end space-x-2.5">
                    <button
                      (click)="openModal(user)"
                      class="text-purple-400 hover:text-purple-300 transition-colors focus:outline-none"
                    >
                      Edit
                    </button>
                    <button
                      (click)="deleteUser(user.id)"
                      class="text-red-400 hover:text-red-300 transition-colors focus:outline-none"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
              <tr *ngIf="users.length === 0">
                <td colspan="5" class="px-6 py-10 text-center text-slate-500">
                  No user accounts found. Click 'Add User' to register one.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Server-side Pagination Footer -->
      <div class="flex items-center justify-between border-t border-slate-800 pt-4 text-sm text-slate-400">
        <div>
          Showing <span class="font-semibold text-white">{{ users.length > 0 ? (currentPage - 1) * limitNum + 1 : 0 }}</span>
          to <span class="font-semibold text-white">{{ (currentPage - 1) * limitNum + users.length }}</span>
          of <span class="font-semibold text-white">{{ totalRecords }}</span> users
        </div>
        <div class="flex items-center space-x-2">
          <button
            (click)="changePage(currentPage - 1)"
            [disabled]="currentPage <= 1"
            class="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded disabled:opacity-40 disabled:cursor-not-allowed transition-colors text-xs font-bold"
          >
            Prev
          </button>
          <button
            (click)="changePage(currentPage + 1)"
            [disabled]="(currentPage * limitNum) >= totalRecords"
            class="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded disabled:opacity-40 disabled:cursor-not-allowed transition-colors text-xs font-bold"
          >
            Next
          </button>
        </div>
      </div>

      <!-- Popup Modal Form (Creation / Edit) -->
      <div
        *ngIf="showModal"
        class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-70 backdrop-blur-sm"
      >
        <div class="w-full max-w-md bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-2xl">
          <!-- Modal Header -->
          <div class="px-6 py-4 bg-slate-800 border-b border-slate-700 flex items-center justify-between">
            <h3 class="text-lg font-bold text-white">
              {{ editingUser ? 'Update User Details' : 'Register New User' }}
            </h3>
            <button (click)="closeModal()" class="text-slate-400 hover:text-white focus:outline-none">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd" />
              </svg>
            </button>
          </div>

          <!-- Modal Body Form -->
          <form (ngSubmit)="onSubmit()" #userForm="ngForm" class="p-6 space-y-4">
            <app-input
              label="Full Name"
              placeholder="Name"
              name="formName"
              [(ngModel)]="formModel.name"
              required
            ></app-input>

            <app-input
              label="Email Address"
              placeholder="Email"
              type="email"
              name="formEmail"
              [(ngModel)]="formModel.email"
              required
            ></app-input>

            <!-- Hide password for edits or support optional passwords -->
            <app-input
              *ngIf="!editingUser"
              label="Password"
              placeholder="Password"
              type="password"
              name="formPassword"
              [(ngModel)]="formModel.password"
              required
            ></app-input>

            <app-select
              label="Authorization Role"
              name="formRole"
              [options]="roleOptions"
              [(ngModel)]="formModel.role"
              required
            ></app-select>

            <div *ngIf="errorMsg" class="p-2.5 bg-red-950 border border-red-800 text-red-300 text-xs rounded">
              {{ errorMsg }}
            </div>

            <!-- Modal Footer Controls -->
            <div class="flex items-center justify-end space-x-3 pt-4 border-t border-slate-800">
              <button
                type="button"
                (click)="closeModal()"
                class="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-sm font-semibold transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                [disabled]="userForm.invalid"
                class="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-sm font-semibold shadow-md transition-colors"
              >
                Save
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  `
})
export class UsersComponent implements OnInit {
  users: User[] = [];
  showModal = false;
  editingUser: User | null = null;
  errorMsg = '';
  currentPage = 1;
  limitNum = 10;
  totalRecords = 0;
  searchQuery = '';
  sortOrder: 'asc' | 'desc' = 'asc';
  sortBy = 'name';

  formModel = {
    name: '',
    email: '',
    password: '',
    role: 'USER'
  };

  roleOptions = [
    { label: 'Standard User', value: 'USER' },
    { label: 'Administrator', value: 'ADMIN' }
  ];

  constructor(private userService: UserService, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    console.log('loadUsers called');
    this.userService.getUsers({
      page: this.currentPage,
      limit: this.limitNum,
      sortBy: this.sortBy,
      sortOrder: this.sortOrder,
      search: this.searchQuery.trim() || undefined
    }).subscribe({
      next: (res) => {
        console.log('loadUsers success:', res);
        console.log('loadUsers success data keys:', Object.keys(res.data || {}), res.data?.users);
        if (res.success) {
          console.log('Assigning this.users. Old length:', this.users.length);
          this.users = res.data.users;
          console.log('Assigned this.users. New length:', this.users.length);
          this.totalRecords = res.data.pagination.total;
          this.cdr.detectChanges();
        }
      },
      error: (err) => {
        console.error('Failed to load users error:', err);
      }
    });
  }

  triggerSearch(): void {
    this.currentPage = 1;
    this.loadUsers();
  }

  onSortChange(): void {
    this.currentPage = 1;
    this.loadUsers();
  }

  changePage(page: number): void {
    this.currentPage = page;
    this.loadUsers();
  }

  openModal(user?: User): void {
    this.editingUser = user || null;
    this.errorMsg = '';
    
    if (user) {
      this.formModel = {
        name: user.name,
        email: user.email,
        password: '',
        role: user.role
      };
    } else {
      this.formModel = {
        name: '',
        email: '',
        password: '',
        role: 'USER'
      };
    }
    
    this.showModal = true;
  }

  closeModal(): void {
    this.showModal = false;
    this.editingUser = null;
  }

  onSubmit(): void {
    this.errorMsg = '';
    
    if (this.editingUser) {
      const payload: any = {
        name: this.formModel.name,
        email: this.formModel.email,
        role: this.formModel.role
      };
      
      this.userService.updateUser(this.editingUser.id, payload).subscribe({
        next: (res) => {
          if (res.success) {
            this.loadUsers();
            this.closeModal();
          } else {
            this.errorMsg = res.message || 'Failed to update user';
          }
        },
        error: (err) => {
          this.errorMsg = err.error?.message || 'Error updating user profile';
        }
      });
    } else {
      this.userService.createUser(this.formModel).subscribe({
        next: (res) => {
          if (res.success) {
            this.loadUsers();
            this.closeModal();
          } else {
            this.errorMsg = res.message || 'Failed to create user';
          }
        },
        error: (err) => {
          this.errorMsg = err.error?.message || 'Email might already be in use';
        }
      });
    }
  }

  deleteUser(id: number): void {
    if (confirm('Are you sure you want to delete this user?')) {
      this.userService.deleteUser(id).subscribe({
        next: (res) => {
          if (res.success) {
            this.loadUsers();
          }
        },
        error: (err) => {
          alert(err.error?.message || 'Failed to delete user');
        }
      });
    }
  }

  exportToCSV(): void {
    this.userService.getUsers({ limit: 1000 }).subscribe({
      next: (res) => {
        if (res.success) {
          const exportUsers: User[] = res.data.users;
          const headers = ['ID', 'Name', 'Email', 'Role'];
          const rows = exportUsers.map(u => [u.id, u.name, u.email, u.role]);
          
          const csvContent = [
            headers.join(','),
            ...rows.map(r => r.map(val => `"${val}"`).join(','))
          ].join('\n');
          
          this.downloadFile(csvContent, 'users_list.csv', 'text/csv');
        }
      }
    });
  }

  exportToExcel(): void {
    this.userService.getUsers({ limit: 1000 }).subscribe({
      next: (res) => {
        if (res.success) {
          const exportUsers: User[] = res.data.users;
          const headers = ['ID', 'Name', 'Email', 'Role'];
          const rows = exportUsers.map(u => [u.id, u.name, u.email, u.role]);
          
          const content = [
            headers.join('\t'),
            ...rows.map(r => r.join('\t'))
          ].join('\n');
          
          this.downloadFile(content, 'users_list.xls', 'application/vnd.ms-excel');
        }
      }
    });
  }

  private downloadFile(content: string, fileName: string, mimeType: string): void {
    const blob = new Blob([content], { type: mimeType });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    link.click();
    window.URL.revokeObjectURL(url);
  }
}
