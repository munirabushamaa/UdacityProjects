import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { catchError, finalize, of, timeout } from 'rxjs';
import { Product } from '../models/product';
import { CartService } from '../services/cart';
import { ProductService } from '../services/product';

@Component({
  selector: 'app-product-detail',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.css',
})
export class ProductDetailComponent implements OnInit {
  product?: Product;
  quantity = 1;
  isLoading = true;
  notFound = false;

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private cartService: CartService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (!Number.isFinite(id) || id <= 0) {
      this.isLoading = false;
      this.notFound = true;
      return;
    }

    this.productService
      .getProductById(id)
      .pipe(
        timeout(12000),
        catchError(() => of(undefined)),
        finalize(() => (this.isLoading = false))
      )
      .subscribe((product) => {
        this.product = product;
        this.notFound = !product;
      });
  }

  addToCart(): void {
    if (!this.product) {
      return;
    }

    this.cartService.addToCart(this.product, this.quantity);
    window.alert('Added to cart!');
  }
}
