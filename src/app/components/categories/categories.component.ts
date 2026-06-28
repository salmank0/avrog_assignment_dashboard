import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CategoryService, Category } from '../../services/category.service';
import { InputComponent } from '../shared/input.component';
import { SelectComponent, SelectOption } from '../shared/select.component';

@Component({
  selector: 'app-categories',
  standalone: true,
  imports: [CommonModule, FormsModule, InputComponent, SelectComponent],
  template: `
    <div class="space-y-6">
      <!-- Title & Actions Header -->
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 class="text-2xl font-bold text-white">Categories</h1>
          <p class="text-sm text-slate-400">Classify products and manage category hierarchies</p>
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
            <span>Add Category</span>
          </button>
        </div>
      </div>

      <!-- Filters & Sorting Control Bar -->
      <div class="bg-slate-900 border border-slate-800 p-4 rounded-xl flex flex-col md:flex-row gap-4 items-center justify-between shadow-md">
        <!-- Search -->
        <div class="relative w-full md:max-w-sm">
          <input
            type="text"
            placeholder="Search by category name..."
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

      <!-- Categories Table Grid -->
      <div class="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-xl">
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="bg-slate-800 border-b border-slate-700 text-slate-400 text-xs uppercase font-bold tracking-wider">
                <th class="px-6 py-4">ID</th>
                <th class="px-6 py-4">Name</th>
                <th class="px-6 py-4">Unique ID (UUID)</th>
                <th class="px-6 py-4">Description</th>
                <th class="px-6 py-4">Parent Category</th>
                <th class="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-800 text-slate-300 text-sm">
              <tr *ngFor="let category of categories" class="hover:bg-slate-800 hover:bg-opacity-40 transition-colors">
                <td class="px-6 py-4 font-semibold text-slate-500">#{{ category.id }}</td>
                <td class="px-6 py-4 font-medium text-white">{{ category.name }}</td>
                <td class="px-6 py-4 font-mono text-xs text-slate-400">{{ category.uniqueId }}</td>
                <td class="px-6 py-4 max-w-xs truncate text-slate-400" [title]="category.description || ''">
                  {{ category.description || 'No description' }}
                </td>
                <td class="px-6 py-4">
                  <span *ngIf="category.parent" class="bg-slate-800 text-slate-300 text-xs px-2.5 py-1 rounded border border-slate-700">
                    {{ category.parent.name }}
                  </span>
                  <span *ngIf="!category.parent" class="text-slate-500 italic text-xs">
                    None (Root)
                  </span>
                </td>
                <td class="px-6 py-4 text-right">
                  <div class="flex items-center justify-end space-x-2.5">
                    <button
                      (click)="openModal(category)"
                      class="text-purple-400 hover:text-purple-300 transition-colors focus:outline-none"
                    >
                      Edit
                    </button>
                    <button
                      (click)="deleteCategory(category.id)"
                      class="text-red-400 hover:text-red-300 transition-colors focus:outline-none"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
              <tr *ngIf="categories.length === 0">
                <td colspan="6" class="px-6 py-10 text-center text-slate-500">
                  No categories found. Click 'Add Category' to get started.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Server-side Pagination Footer -->
      <div class="flex items-center justify-between border-t border-slate-800 pt-4 text-sm text-slate-400">
        <div>
          Showing <span class="font-semibold text-white">{{ categories.length > 0 ? (currentPage - 1) * limitNum + 1 : 0 }}</span>
          to <span class="font-semibold text-white">{{ (currentPage - 1) * limitNum + categories.length }}</span>
          of <span class="font-semibold text-white">{{ totalRecords }}</span> categories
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

      <!-- Popup Modal Form (Create / Edit) -->
      <div
        *ngIf="showModal"
        class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-70 backdrop-blur-sm"
      >
        <div class="w-full max-w-md bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-2xl">
          <!-- Modal Header -->
          <div class="px-6 py-4 bg-slate-800 border-b border-slate-700 flex items-center justify-between">
            <h3 class="text-lg font-bold text-white">
              {{ editingCategory ? 'Update Category' : 'Create Category' }}
            </h3>
            <button (click)="closeModal()" class="text-slate-400 hover:text-white focus:outline-none">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd" />
              </svg>
            </button>
          </div>

          <!-- Modal Body Form -->
          <form (ngSubmit)="onSubmit()" #categoryForm="ngForm" class="p-6 space-y-4">
            <app-input
              label="Category Name"
              placeholder="e.g. Electronics"
              name="formName"
              [(ngModel)]="formModel.name"
              required
            ></app-input>

            <app-input
              label="Description"
              placeholder="Short details about the category"
              name="formDescription"
              [(ngModel)]="formModel.description"
            ></app-input>

            <app-select
              label="Parent Category (Optional)"
              name="formParentId"
              placeholder="No Parent (Root)"
              [options]="parentOptions"
              [(ngModel)]="formModel.parentId"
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
                [disabled]="categoryForm.invalid"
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
export class CategoriesComponent implements OnInit {
  categories: Category[] = [];
  allCategoriesForDropdown: Category[] = [];
  showModal = false;
  editingCategory: Category | null = null;
  errorMsg = '';
  currentPage = 1;
  limitNum = 10;
  totalRecords = 0;
  searchQuery = '';
  sortOrder: 'asc' | 'desc' = 'asc';
  sortBy = 'name';

  formModel = {
    name: '',
    description: '',
    parentId: ''
  };

  parentOptions: SelectOption[] = [];

  constructor(private categoryService: CategoryService, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.loadCategories();
  }

  loadCategories(): void {
    console.log('loadCategories called');
    this.categoryService.getCategories({
      page: this.currentPage,
      limit: this.limitNum,
      sortBy: this.sortBy,
      sortOrder: this.sortOrder,
      search: this.searchQuery.trim() || undefined
    }).subscribe({
      next: (res) => {
        console.log('loadCategories success:', res);
        console.log('loadCategories success data keys:', Object.keys(res.data || {}), res.data?.categories);
        if (res.success) {
          this.categories = res.data.categories;
          this.totalRecords = res.data.pagination.total;
          this.cdr.detectChanges();
        }
      },
      error: (err) => {
        console.error('Failed to load categories error:', err);
      }
    });
  }

  loadAllCategoriesForDropdown(): void {
    this.categoryService.getCategories({ limit: 1000 }).subscribe({
      next: (res) => {
        if (res.success) {
          this.allCategoriesForDropdown = res.data.categories;
          this.buildParentOptions();
        }
      }
    });
  }

  buildParentOptions(): void {
    this.parentOptions = this.allCategoriesForDropdown
      .filter(c => !this.editingCategory || c.id !== this.editingCategory.id)
      .map(c => ({
        label: c.name,
        value: c.id.toString()
      }));
  }

  triggerSearch(): void {
    this.currentPage = 1;
    this.loadCategories();
  }

  onSortChange(): void {
    this.currentPage = 1;
    this.loadCategories();
  }

  changePage(page: number): void {
    this.currentPage = page;
    this.loadCategories();
  }

  openModal(category?: Category): void {
    this.editingCategory = category || null;
    this.errorMsg = '';
    this.loadAllCategoriesForDropdown();

    if (category) {
      this.formModel = {
        name: category.name,
        description: category.description || '',
        parentId: category.parentId ? category.parentId.toString() : ''
      };
    } else {
      this.formModel = {
        name: '',
        description: '',
        parentId: ''
      };
    }

    this.showModal = true;
  }

  closeModal(): void {
    this.showModal = false;
    this.editingCategory = null;
  }

  onSubmit(): void {
    this.errorMsg = '';
    const payload: any = {
      name: this.formModel.name,
      description: this.formModel.description || null,
      parentId: this.formModel.parentId ? Number(this.formModel.parentId) : null
    };

    if (this.editingCategory) {
      this.categoryService.updateCategory(this.editingCategory.id, payload).subscribe({
        next: (res) => {
          if (res.success) {
            this.loadCategories();
            this.closeModal();
          } else {
            this.errorMsg = res.message || 'Failed to update category';
          }
        },
        error: (err) => {
          this.errorMsg = err.error?.message || 'Error occurred while saving';
        }
      });
    } else {
      this.categoryService.createCategory(payload).subscribe({
        next: (res) => {
          if (res.success) {
            this.loadCategories();
            this.closeModal();
          } else {
            this.errorMsg = res.message || 'Failed to create category';
          }
        },
        error: (err) => {
          this.errorMsg = err.error?.message || 'Category name must be unique';
        }
      });
    }
  }

  deleteCategory(id: number): void {
    if (confirm('Are you sure you want to delete this category?')) {
      this.categoryService.deleteCategory(id).subscribe({
        next: (res) => {
          if (res.success) {
            this.loadCategories();
          }
        },
        error: (err) => {
          alert(err.error?.message || 'Failed to delete category. Ensure it contains no associated products or subcategories.');
        }
      });
    }
  }

  exportToCSV(): void {
    this.categoryService.getCategories({ limit: 1000 }).subscribe({
      next: (res) => {
        if (res.success) {
          const exportCats: Category[] = res.data.categories;
          const headers = ['ID', 'Name', 'UniqueID', 'Description', 'ParentName'];
          const rows = exportCats.map(c => [
            c.id,
            c.name,
            c.uniqueId,
            c.description || '',
            c.parent ? c.parent.name : ''
          ]);

          const csvContent = [
            headers.join(','),
            ...rows.map(r => r.map(val => `"${val}"`).join(','))
          ].join('\n');

          this.downloadFile(csvContent, 'categories_list.csv', 'text/csv');
        }
      }
    });
  }

  exportToExcel(): void {
    this.categoryService.getCategories({ limit: 1000 }).subscribe({
      next: (res) => {
        if (res.success) {
          const exportCats: Category[] = res.data.categories;
          const headers = ['ID', 'Name', 'UniqueID', 'Description', 'ParentName'];
          const rows = exportCats.map(c => [
            c.id,
            c.name,
            c.uniqueId,
            c.description || '',
            c.parent ? c.parent.name : ''
          ]);

          const content = [
            headers.join('\t'),
            ...rows.map(r => r.join('\t'))
          ].join('\n');

          this.downloadFile(content, 'categories_list.xls', 'application/vnd.ms-excel');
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
