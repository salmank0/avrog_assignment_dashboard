import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiResponse } from './auth.service';
import { Category } from './category.service';

export interface ProductImage {
  id: number;
  url: string;
  productId: number;
}

export interface Product {
  id: number;
  uniqueId: string;
  name: string;
  description?: string;
  price: number;
  image?: string;
  categoryId: number;
  category?: Category;
  productImages: ProductImage[];
  createdAt: string;
  updatedAt: string;
}

export interface PaginatedProducts {
  products: Product[];
  pagination: {
    page: number;
    limit: number;
    total: number;
  };
}

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private apiBase = 'http://localhost:3006/api/product';

  constructor(private http: HttpClient) {}

  getProducts(params: {
    page?: number;
    limit?: number;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
    search?: string;
  }): Observable<ApiResponse<PaginatedProducts>> {
    let httpParams = new HttpParams();
    if (params.page) httpParams = httpParams.set('page', params.page.toString());
    if (params.limit) httpParams = httpParams.set('limit', params.limit.toString());
    if (params.sortBy) httpParams = httpParams.set('sortBy', params.sortBy);
    if (params.sortOrder) httpParams = httpParams.set('sortOrder', params.sortOrder);
    if (params.search) httpParams = httpParams.set('search', params.search);

    return this.http.get<ApiResponse<PaginatedProducts>>(`${this.apiBase}`, { params: httpParams });
  }

  createProduct(productData: FormData): Observable<ApiResponse<Product>> {
    return this.http.post<ApiResponse<Product>>(`${this.apiBase}`, productData);
  }

  updateProduct(productId: number, productData: FormData): Observable<ApiResponse<Product>> {
    return this.http.put<ApiResponse<Product>>(`${this.apiBase}/${productId}`, productData);
  }

  deleteProduct(productId: number): Observable<ApiResponse<void>> {
    return this.http.delete<ApiResponse<void>>(`${this.apiBase}/${productId}`);
  }

  downloadReport(format: 'csv' | 'xlsx'): Observable<Blob> {
    return this.http.get(`${this.apiBase}/report`, {
      params: new HttpParams().set('format', format),
      responseType: 'blob',
    });
  }

  bulkUpload(file: File): Observable<ApiResponse<{ jobId: string; status: string }>> {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post<ApiResponse<{ jobId: string; status: string }>>(`${this.apiBase}/bulk-upload`, formData);
  }

  getBulkUploadStatus(jobId: string): Observable<ApiResponse<any>> {
    return this.http.get<ApiResponse<any>>(`${this.apiBase}/bulk-upload/status/${jobId}`);
  }
}
