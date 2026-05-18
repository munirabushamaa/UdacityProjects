import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Product } from '../models/product';

export interface CartItem {
  product: Product;
  quantity: number;
}

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private cartSubject = new BehaviorSubject<CartItem[]>([]);
  cartItems$ = this.cartSubject.asObservable();

  addToCart(product: Product, quantity: number): void {
    const currentItems = this.cartSubject.value;
    const existingItem = currentItems.find((item) => item.product.id === product.id);

    if (existingItem) {
      const updatedItems = currentItems.map((item) =>
        item.product.id === product.id
          ? { ...item, quantity: item.quantity + quantity }
          : item
      );
      this.cartSubject.next(updatedItems);
      return;
    }

    this.cartSubject.next([...currentItems, { product, quantity }]);
  }

  removeFromCart(productId: number): void {
    this.cartSubject.next(
      this.cartSubject.value.filter((item) => item.product.id !== productId)
    );
  }

  updateQuantity(productId: number, quantity: number): void {
    const safeQuantity = Math.max(1, quantity);
    this.cartSubject.next(
      this.cartSubject.value.map((item) =>
        item.product.id === productId ? { ...item, quantity: safeQuantity } : item
      )
    );
  }

  clearCart(): void {
    this.cartSubject.next([]);
  }

  getTotalPrice(): number {
    return this.cartSubject.value.reduce(
      (total, item) => total + item.product.price * item.quantity,
      0
    );
  }
}
