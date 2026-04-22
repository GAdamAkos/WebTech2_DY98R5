import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface Product {
  _id?: string;
  name: string;
  partNumber: string;
  category: string;
  brand: string;
  vehicleCompatibility: string;
  price: number;
  quantity: number;
  minStock: number;
  location: string;
  supplier: string;
  createdAt?: string;
}

@Injectable({ providedIn: 'root' })
export class ProductService {
  constructor(private http: HttpClient) {}

  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(`${environment.apiUrl}/products`);
  }

  addProduct(product: Product): Observable<Product> {
    return this.http.post<Product>(`${environment.apiUrl}/products`, product);
  }

  deleteProduct(id: string): Observable<any> {
    return this.http.delete(`${environment.apiUrl}/products/${id}`);
  }

  purchaseProduct(id: string, quantity: number): Observable<any> {
    return this.http.post(`${environment.apiUrl}/products/${id}/purchase`, { quantity });
  }
}
