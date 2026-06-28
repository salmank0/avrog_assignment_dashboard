import { Component, OnInit, ViewChild, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService, Product } from '../../services/product.service';
import { CategoryService, Category } from '../../services/category.service';
import { AuthService } from '../../services/auth.service';
import { InputComponent } from '../shared/input.component';
import { SelectComponent, SelectOption } from '../shared/select.component';
import { FileUploaderComponent } from '../shared/file-uploader.component';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule, InputComponent, SelectComponent, FileUploaderComponent],
  template: `
    <div class="space-y-6">
      <!-- Title & Actions Header -->
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 class="text-2xl font-bold text-white">Products Catalog</h1>
          <p class="text-sm text-slate-400">
            {{ isAdmin() ? 'Create, update, and manage inventory products' : 'Explore products and search by categories' }}
          </p>
        </div>
        
        <div class="flex items-center flex-wrap gap-2.5">
          <!-- Download Buttons -->
          <button
            (click)="downloadReport('csv')"
            class="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg text-sm font-semibold transition-colors flex items-center space-x-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <span>Download CSV</span>
          </button>
          
          <button
            (click)="downloadReport('xlsx')"
            class="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg text-sm font-semibold transition-colors flex items-center space-x-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <span>Download Excel</span>
          </button>

          <!-- Add Product Button (Admin Only) -->
          <button
            *ngIf="isAdmin()"
            (click)="openModal()"
            class="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-sm font-semibold shadow-md transition-colors flex items-center space-x-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            <span>Add Product</span>
          </button>
        </div>
      </div>

      <!-- Filters & Sorting Control Bar -->
      <div class="bg-slate-900 border border-slate-800 p-4 rounded-xl flex flex-col md:flex-row gap-4 items-center justify-between shadow-md">
        <!-- Search -->
        <div class="relative w-full md:max-w-sm">
          <input
            type="text"
            placeholder="Search by name or category..."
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
            <span class="text-xs text-slate-400">Sort by Price:</span>
            <select
              [(ngModel)]="sortOrder"
              (change)="onSortChange()"
              class="px-3 py-1.5 bg-slate-800 border border-slate-700 rounded-lg text-xs text-white focus:outline-none focus:ring-1 focus:ring-purple-600"
            >
              <option value="asc">Low to High</option>
              <option value="desc">High to Low</option>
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

      <!-- MAIN VIEW BASED ON ROLE -->
      
      <!-- 1. ADMIN: LIST FORMAT VIEW -->
      <div *ngIf="isAdmin()" class="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-xl">
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="bg-slate-800 border-b border-slate-700 text-slate-400 text-xs uppercase font-bold tracking-wider">
                <th class="px-6 py-4">Image</th>
                <th class="px-6 py-4">Product ID</th>
                <th class="px-6 py-4">Unique ID</th>
                <th class="px-6 py-4">Name</th>
                <th class="px-6 py-4">Category</th>
                <th class="px-6 py-4">Price</th>
                <th class="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-800 text-slate-300 text-sm">
              <tr *ngFor="let product of products" class="hover:bg-slate-800 hover:bg-opacity-40 transition-colors">
                <td class="px-6 py-3">
                  <div class="h-12 w-12 rounded-lg overflow-hidden border border-slate-700 bg-slate-950 flex items-center justify-center">
                    <img
                      *ngIf="product.image"
                      [src]="getProductImageUrl(product.image)"
                      class="h-full w-full object-cover"
                      (error)="$event.target.style.display='none'"
                    />
                    <!-- Fallback SVG if no image -->
                    <svg *ngIf="!product.image" xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                </td>
                <td class="px-6 py-4 font-semibold text-slate-500">#{{ product.id }}</td>
                <td class="px-6 py-4 font-mono text-xs text-slate-400">{{ product.uniqueId }}</td>
                <td class="px-6 py-4 font-medium text-white">{{ product.name }}</td>
                <td class="px-6 py-4">
                  <span class="bg-slate-800 text-purple-400 text-xs px-2.5 py-1 rounded border border-slate-700">
                    {{ product.category ? product.category.name : 'Uncategorized' }}
                  </span>
                </td>
                <td class="px-6 py-4 font-semibold text-purple-400">
                  \${{ product.price.toFixed(2) }}
                </td>
                <td class="px-6 py-4 text-right">
                  <div class="flex items-center justify-end space-x-2.5">
                    <button
                      (click)="openModal(product)"
                      class="text-purple-400 hover:text-purple-300 transition-colors focus:outline-none"
                    >
                      Edit
                    </button>
                    <button
                      (click)="deleteProduct(product.id)"
                      class="text-red-400 hover:text-red-300 transition-colors focus:outline-none"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
              <tr *ngIf="products.length === 0">
                <td colspan="7" class="px-6 py-10 text-center text-slate-500">
                  No products found matching filters.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- 2. USER: GRID CARD FORMAT VIEW -->
      <div *ngIf="!isAdmin()" class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        <div
          *ngFor="let product of products"
          class="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-lg flex flex-col group hover:border-purple-600 hover:scale-[1.02] transition-all duration-300"
        >
          <!-- Card Image -->
          <div class="h-48 w-full bg-slate-950 border-b border-slate-800 overflow-hidden relative flex items-center justify-center">
            <img
              *ngIf="product.image"
              [src]="getProductImageUrl(product.image)"
              class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              (error)="$event.target.style.display='none'"
            />
            <svg *ngIf="!product.image" xmlns="http://www.w3.org/2000/svg" class="h-12 w-12 text-slate-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            
            <div class="absolute top-2.5 right-2.5">
              <span class="bg-purple-900 bg-opacity-70 text-purple-300 backdrop-blur-sm text-[10px] font-bold tracking-wider px-2 py-0.5 rounded border border-purple-700">
                {{ product.category ? product.category.name : 'General' }}
              </span>
            </div>
          </div>

          <!-- Card Content -->
          <div class="p-4 flex-1 flex flex-col justify-between">
            <div>
              <h3 class="font-bold text-white text-base truncate mb-1 group-hover:text-purple-400 transition-colors" [title]="product.name">
                {{ product.name }}
              </h3>
              <p class="text-xs text-slate-500 font-mono mb-2">UUID: {{ product.uniqueId.substring(0, 8) }}...</p>
              <p class="text-xs text-slate-400 line-clamp-2 mb-4">
                {{ product.description || 'No description provided for this product catalog item.' }}
              </p>
            </div>
            
            <div class="flex items-center justify-between pt-3 border-t border-slate-800">
              <span class="text-lg font-extrabold text-white">
                \${{ product.price.toFixed(2) }}
              </span>
              <span class="text-[10px] text-slate-500">ID: #{{ product.id }}</span>
            </div>
          </div>
        </div>

        <div *ngIf="products.length === 0" class="col-span-full py-16 text-center text-slate-500 bg-slate-900 border border-slate-800 rounded-xl">
          No products catalog items match your filter settings.
        </div>
      </div>

      <!-- Server-side Pagination Footer -->
      <div class="flex items-center justify-between border-t border-slate-850 pt-4 text-sm text-slate-400">
        <div>
          Showing <span class="font-semibold text-white">{{ products.length > 0 ? (currentPage - 1) * limitNum + 1 : 0 }}</span>
          to <span class="font-semibold text-white">{{ (currentPage - 1) * limitNum + products.length }}</span>
          of <span class="font-semibold text-white">{{ totalRecords }}</span> products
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

      <!-- Popup Modal Form (Create / Edit) (Admin Only) -->
      <div
        *ngIf="isAdmin() && showModal"
        class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-70 backdrop-blur-sm"
      >
        <div class="w-full max-w-md bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-2xl">
          <!-- Modal Header -->
          <div class="px-6 py-4 bg-slate-800 border-b border-slate-700 flex items-center justify-between">
            <h3 class="text-lg font-bold text-white">
              {{ editingProduct ? 'Edit Product Details' : 'Create Product Catalog Item' }}
            </h3>
            <button (click)="closeModal()" class="text-slate-400 hover:text-white focus:outline-none">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd" />
              </svg>
            </button>
          </div>

          <!-- Modal Body Form -->
          <form (ngSubmit)="onSubmit()" #productForm="ngForm" class="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
            <app-input
              label="Product Name"
              placeholder="e.g. Premium Wireless Headphones"
              name="formName"
              [(ngModel)]="formModel.name"
              required
            ></app-input>

            <app-input
              label="Price ($)"
              placeholder="0.00"
              type="number"
              name="formPrice"
              [(ngModel)]="formModel.price"
              required
            ></app-input>

            <app-select
              label="Category"
              name="formCategoryId"
              placeholder="Select a category"
              [options]="categoryOptions"
              [(ngModel)]="formModel.categoryId"
              required
            ></app-select>

            <app-input
              label="Description (Optional)"
              placeholder="Specification details"
              name="formDescription"
              [(ngModel)]="formModel.description"
            ></app-input>

            <!-- Reusable Custom File Uploader -->
            <app-file-uploader
              #uploader
              [multiple]="false"
              label="Product Picture"
              (filesSelected)="onFilesSelected($event)"
            ></app-file-uploader>

            <!-- Current image preview if editing -->
            <div *ngIf="editingProduct && editingProduct.image && selectedImages.length === 0" class="mt-2">
              <label class="block text-xs font-semibold text-gray-500 mb-1">Current Picture:</label>
              <div class="h-16 w-16 rounded border border-slate-700 overflow-hidden bg-slate-950">
                <img [src]="getProductImageUrl(editingProduct.image)" class="h-full w-full object-cover" />
              </div>
            </div>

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
                [disabled]="productForm.invalid"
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
export class ProductsComponent implements OnInit {
  @ViewChild('uploader') uploader!: FileUploaderComponent;

  products: Product[] = [];
  categories: Category[] = [];
  currentPage = 1;
  limitNum = 8;
  totalRecords = 0;
  searchQuery = '';
  sortOrder: 'asc' | 'desc' = 'asc';

  showModal = false;
  editingProduct: Product | null = null;
  errorMsg = '';

  formModel = {
    name: '',
    price: '',
    categoryId: '',
    description: ''
  };

  categoryOptions: SelectOption[] = [];
  selectedImages: File[] = [];

  constructor(
    private productService: ProductService,
    private categoryService: CategoryService,
    private authService: AuthService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadCategories();
    this.loadProducts();
  }

  isAdmin(): boolean {
    return this.authService.isAdmin();
  }

  loadCategories(): void {
    this.categoryService.getCategories({ limit: 1000 }).subscribe({
      next: (res) => {
        if (res.success) {
          this.categories = res.data.categories;
          this.categoryOptions = this.categories.map(c => ({
            label: c.name,
            value: c.id.toString()
          }));
          this.cdr.detectChanges();
        }
      }
    });
  }

  loadProducts(): void {
    console.log('loadProducts called');
    this.productService.getProducts({
      page: this.currentPage,
      limit: this.limitNum,
      sortBy: 'price',
      sortOrder: this.sortOrder,
      search: this.searchQuery.trim() || undefined
    }).subscribe({
      next: (res) => {
        console.log('loadProducts success:', res);
        console.log('loadProducts success data keys:', Object.keys(res.data || {}), res.data?.products);
        if (res.success) {
          this.products = res.data.products;
          this.totalRecords = res.data.pagination.total;
          this.cdr.detectChanges();
        }
      },
      error: (err) => {
        console.error('Failed to load products:', err);
      }
    });
  }

  triggerSearch(): void {
    this.currentPage = 1;
    this.loadProducts();
  }

  onSortChange(): void {
    this.currentPage = 1;
    this.loadProducts();
  }

  changePage(page: number): void {
    this.currentPage = page;
    this.loadProducts();
  }

  getProductImageUrl(path: string | undefined): string {
    if (!path) return '';
    if (path.startsWith('http')) return path;
    return `http://localhost:3006/${path}`;
  }

  openModal(product?: Product): void {
    this.editingProduct = product || null;
    this.errorMsg = '';
    this.selectedImages = [];

    if (product) {
      this.formModel = {
        name: product.name,
        price: product.price.toString(),
        categoryId: product.categoryId.toString(),
        description: product.description || ''
      };
    } else {
      this.formModel = {
        name: '',
        price: '',
        categoryId: '',
        description: ''
      };
    }

    this.showModal = true;
  }

  closeModal(): void {
    this.showModal = false;
    this.editingProduct = null;
    this.selectedImages = [];
  }

  onFilesSelected(files: File[]): void {
    this.selectedImages = files;
  }

  onSubmit(): void {
    this.errorMsg = '';

    const formData = new FormData();
    formData.append('name', this.formModel.name);
    formData.append('price', this.formModel.price);
    formData.append('categoryId', this.formModel.categoryId);
    formData.append('description', this.formModel.description || '');

    if (this.selectedImages.length > 0) {
      formData.append('image', this.selectedImages[0]);
    }

    if (this.editingProduct) {
      this.productService.updateProduct(this.editingProduct.id, formData).subscribe({
        next: (res) => {
          if (res.success) {
            this.loadProducts();
            this.closeModal();
          } else {
            this.errorMsg = res.message || 'Failed to update product';
          }
        },
        error: (err) => {
          this.errorMsg = err.error?.message || 'Error occurred while saving product';
        }
      });
    } else {
      this.productService.createProduct(formData).subscribe({
        next: (res) => {
          if (res.success) {
            this.loadProducts();
            this.closeModal();
          } else {
            this.errorMsg = res.message || 'Failed to create product';
          }
        },
        error: (err) => {
          this.errorMsg = err.error?.message || 'Error occurred while saving product';
        }
      });
    }
  }

  deleteProduct(id: number): void {
    if (confirm('Are you sure you want to delete this product?')) {
      this.productService.deleteProduct(id).subscribe({
        next: (res) => {
          if (res.success) {
            this.loadProducts();
          }
        },
        error: (err) => {
          alert(err.error?.message || 'Failed to delete product');
        }
      });
    }
  }

  downloadReport(format: 'csv' | 'xlsx'): void {
    this.productService.downloadReport(format).subscribe({
      next: (blob) => {
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `products_report.${format}`;
        link.click();
        window.URL.revokeObjectURL(url);
      },
      error: (err) => {
        alert('Failed to download report. Please check if the backend is running.');
      }
    });
  }
}
