import {Component, HostBinding, inject, OnInit} from '@angular/core';
import {CommonModule} from '@angular/common';
import {UikAmModule} from '@visiativ/uik-am';
import {MatButton, MatButtonModule} from '@angular/material/button';
import {MatCardModule} from '@angular/material/card';
import {PageLayoutComponent} from '../../layout/page-layout/page-layout.component';
import {CartItem, CartService} from '../../services/cart.service';
import {RouterLink, RouterModule} from '@angular/router';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [
    CommonModule,
    UikAmModule,
    MatButtonModule,
    MatCardModule,
    PageLayoutComponent,
    RouterModule,
    RouterLink
  ],
  templateUrl: './cart.component.html',
})

export class CartComponent implements OnInit {

  @HostBinding('class') class = 'app-cart';

  baseUrl: string = 'http://localhost:3000';

  readonly cartService = inject(CartService);

  get cartProductItems(): CartItem[] {
    return this.cartService.cartItems();
  }

  ngOnInit(): void {}
}
