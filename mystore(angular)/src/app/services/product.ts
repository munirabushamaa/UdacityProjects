import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import {
  catchError,
  map,
  mergeMap,
  Observable,
  of,
  retry,
  startWith,
  tap,
  throwError,
  timeout,
} from 'rxjs';
import { Product } from '../models/product';

interface ApiProduct {
  id: number;
  title: string;
  price: number;
  description: string;
  image: string;
}

interface DummyJsonProductsResponse {
  products: DummyJsonProduct[];
}

interface DummyJsonProduct {
  id: number;
  title: string;
  price: number;
  description: string;
  thumbnail: string;
}

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private cachedProducts: Product[] = this.getFallbackProducts();

  constructor(private http: HttpClient) {}

  getProducts(): Observable<Product[]> {
    const fakeStore$ = this.http.get<ApiProduct[]>('https://fakestoreapi.com/products').pipe(
      timeout(5000),
      retry(1),
      map((products) => products.map((product) => this.mapFakeStoreProduct(product)))
    );

    const dummyJson$ = this.http
      .get<DummyJsonProductsResponse>('https://dummyjson.com/products?limit=20')
      .pipe(
        timeout(5000),
        retry(1),
        map((response) =>
          response.products.map((product) => this.mapDummyJsonProduct(product))
        )
      );

    return fakeStore$.pipe(
      catchError(() => dummyJson$),
      tap((products) => {
        this.cachedProducts = products;
      }),
      startWith(this.cachedProducts),
      catchError(() => of(this.cachedProducts))
    );
  }

  getProductById(id: number): Observable<Product> {
    const cachedProduct = this.cachedProducts.find((product) => product.id === id);
    if (cachedProduct) {
      return of(cachedProduct);
    }

    return this.getProducts().pipe(
      map((products) => products.find((product) => product.id === id)),
      mergeMap((product) =>
        product ? of(product) : throwError(() => new Error('Product not found'))
      )
    );
  }

  private mapFakeStoreProduct(product: ApiProduct): Product {
    return {
      id: product.id,
      name: product.title,
      price: product.price,
      url: product.image,
      description: product.description,
    };
  }

  private mapDummyJsonProduct(product: DummyJsonProduct): Product {
    return {
      id: product.id,
      name: product.title,
      price: product.price,
      url: product.thumbnail,
      description: product.description,
    };
  }

  private getFallbackProducts(): Product[] {
    return [
      { id: 1, name: 'Book', price: 9.99, url: 'https://via.placeholder.com/600x600?text=Book', description: 'A classic read for your shelf.' },
      { id: 2, name: 'Headphones', price: 249.99, url: 'https://via.placeholder.com/600x600?text=Headphones', description: 'Immersive sound and comfort.' },
      { id: 3, name: 'Backpack', price: 79.99, url: 'https://via.placeholder.com/600x600?text=Backpack', description: 'Carry essentials with style.' },
      { id: 4, name: 'Desk Lamp', price: 39.99, url: 'https://via.placeholder.com/600x600?text=Desk+Lamp', description: 'Adjustable lamp for better focus.' },
      { id: 5, name: 'Keyboard', price: 59.99, url: 'https://via.placeholder.com/600x600?text=Keyboard', description: 'Comfortable typing all day.' },
      { id: 6, name: 'Mouse', price: 29.99, url: 'https://via.placeholder.com/600x600?text=Mouse', description: 'Responsive and ergonomic control.' },
      { id: 7, name: 'Notebook', price: 6.49, url: 'https://via.placeholder.com/600x600?text=Notebook', description: 'Simple notes and planning.' },
      { id: 8, name: 'Pen Set', price: 12.99, url: 'https://via.placeholder.com/600x600?text=Pen+Set', description: 'Smooth writing pens for daily use.' },
      { id: 9, name: 'Coffee Mug', price: 14.99, url: 'https://via.placeholder.com/600x600?text=Coffee+Mug', description: 'Warm drinks, any time.' },
      { id: 10, name: 'Water Bottle', price: 18.99, url: 'https://via.placeholder.com/600x600?text=Water+Bottle', description: 'Insulated and leak-proof bottle.' },
      { id: 11, name: 'Phone Stand', price: 16.99, url: 'https://via.placeholder.com/600x600?text=Phone+Stand', description: 'Perfect angle for calls and videos.' },
      { id: 12, name: 'Power Bank', price: 34.99, url: 'https://via.placeholder.com/600x600?text=Power+Bank', description: 'Backup charge on the go.' },
      { id: 13, name: 'Speaker', price: 69.99, url: 'https://via.placeholder.com/600x600?text=Speaker', description: 'Portable speaker with rich bass.' },
      { id: 14, name: 'Webcam', price: 89.99, url: 'https://via.placeholder.com/600x600?text=Webcam', description: 'Clear HD video for meetings.' },
      { id: 15, name: 'Yoga Mat', price: 24.99, url: 'https://via.placeholder.com/600x600?text=Yoga+Mat', description: 'Comfort grip for every workout.' },
      { id: 16, name: 'Running Shoes', price: 119.99, url: 'https://via.placeholder.com/600x600?text=Running+Shoes', description: 'Lightweight support for every run.' },
      { id: 17, name: 'Sunglasses', price: 44.99, url: 'https://via.placeholder.com/600x600?text=Sunglasses', description: 'Stylish UV protection outdoors.' },
      { id: 18, name: 'Travel Pillow', price: 21.99, url: 'https://via.placeholder.com/600x600?text=Travel+Pillow', description: 'Extra comfort on long trips.' },
      { id: 19, name: 'Smart Watch', price: 199.99, url: 'https://via.placeholder.com/600x600?text=Smart+Watch', description: 'Track activity and notifications.' },
      { id: 20, name: 'Earbuds', price: 129.99, url: 'https://via.placeholder.com/600x600?text=Earbuds', description: 'Compact sound with a clean fit.' },
    ];
  }
}
