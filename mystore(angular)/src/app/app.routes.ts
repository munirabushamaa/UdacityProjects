import { Routes } from '@angular/router';
import { CartComponent } from './cart/cart';
import { CheckoutComponent } from './checkout/checkout';
import { OrderConfirmationComponent } from './order-confirmation/order-confirmation';
import { ProductDetailComponent } from './product-detail/product-detail';
import { ProductListComponent } from './product-list/product-list';

export const routes: Routes = [
  { path: '', redirectTo: 'products', pathMatch: 'full' },
  { path: 'products', component: ProductListComponent },
  { path: 'product/:id', component: ProductDetailComponent },
  { path: 'cart', component: CartComponent },
  { path: 'checkout', component: CheckoutComponent },
  { path: 'order-confirmation', component: OrderConfirmationComponent },
  { path: '**', redirectTo: 'products' },
];
