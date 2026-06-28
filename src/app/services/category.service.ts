import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiResponse } from './auth.service';

export interface Category {
  id: number;
  uniqueId: string;
  name: string;
  description?: string;
  parentId?: number | null;
  parent?: { name: string } | null;
  createdAt: string;
  updatedAt: string;
}

@Injectable({
  providedIn: 'root',
})
export class CategoryService {
  private apiBase = 'http://localhost:3006/api/category';

  constructor(private http: HttpClient) {}

  getCategories(params?: {
    page?: number;
    limit?: number;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
    search?: string;
  }): Observable<ApiResponse<any>> {
    let httpParams = new HttpParams();
    if (params) {
      if (params.page) httpParams = httpParams.set('page', params.page.toString());
      if (params.limit) httpParams = httpParams.set('limit', params.limit.toString());
      if (params.sortBy) httpParams = httpParams.set('sortBy', params.sortBy);
      if (params.sortOrder) httpParams = httpParams.set('sortOrder', params.sortOrder);
      if (params.search) httpParams = httpParams.set('search', params.search);
    }
    return this.http.get<ApiResponse<any>>(`${this.apiBase}`, { params: httpParams });
  }

  createCategory(categoryData: any): Observable<ApiResponse<Category>> {
    return this.http.post<ApiResponse<Category>>(`${this.apiBase}`, categoryData);
  }

  updateCategory(categoryId: number, categoryData: any): Observable<ApiResponse<Category>> {
    return this.http.put<ApiResponse<Category>>(`${this.apiBase}/${categoryId}`, categoryData);
  }

  deleteCategory(categoryId: number): Observable<ApiResponse<void>> {
    return this.http.delete<ApiResponse<void>>(`${this.apiBase}/${categoryId}`);
  }
}
