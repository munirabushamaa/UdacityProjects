import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CartService } from '../services/cart';

@Component({
  selector: 'app-checkout',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './checkout.html',
  styleUrl: './checkout.css',
})
export class CheckoutComponent {
  fullName = '';
  address = '';
  creditCard = '';

  constructor(
    private cartService: CartService,
    private router: Router
  ) {}

  onSubmit(form: NgForm): void {
    if (form.valid) {
      this.cartService.clearCart();
      this.router.navigate(['/order-confirmation']);
      return;
    }

    form.control.markAllAsTouched();
  }
}
