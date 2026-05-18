import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CartItem, CartService } from '../services/cart';

@Component({
  selector: 'app-cart',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class CartComponent implements OnInit {
  items: CartItem[] = [];
  fullName = '';
  address = '';
  creditCard = '';

  constructor(
    public cartService: CartService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.cartService.cartItems$.subscribe((items) => {
      this.items = items;
    });
  }

  removeItem(productId: number): void {
    this.cartService.removeFromCart(productId);
  }

  updateQuantity(productId: number, value: string): void {
    const parsed = Number(value);
    this.cartService.updateQuantity(productId, Number.isNaN(parsed) ? 1 : parsed);
  }

  onSubmit(form: NgForm): void {
    if (!form.valid || this.items.length === 0) {
      form.control.markAllAsTouched();
      return;
    }

    this.cartService.clearCart();
    this.fullName = '';
    this.address = '';
    this.creditCard = '';
    form.resetForm();
    this.router.navigate(['/order-confirmation']);
  }

  get totalPrice(): number {
    return this.cartService.getTotalPrice();
  }
}
