import { Component, HostBinding, inject, OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import { UikAmModule } from '@visiativ/uik-am';
import { MatButton, MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { PageLayoutComponent } from '../../layout/page-layout/page-layout.component';
import { CartItem, CartService } from '../../services/cart.service';
import { RouterLink, RouterModule } from '@angular/router';
import { MatIcon } from '@angular/material/icon';
import { MatFormField, MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import {FormArray, FormControl, FormGroup, FormsModule} from '@angular/forms';
import {MatChip} from '@angular/material/chips';
import {UsePriceFormat} from '../../shared/pipes/usePriceFormat';
import {environment} from '../../../environments/environment.dev';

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
    RouterLink,
    MatIcon,
    MatFormField,
    FormsModule,
    MatFormFieldModule,
    MatChip,
    MatSelectModule,
    UsePriceFormat
  ],
  templateUrl: './cart.component.html',
})

export class CartComponent implements OnInit {
  @HostBinding('class') class = 'app-cart';

  quantities = [1, 2, 3, 4, 5, 6];

  readonly cartService = inject(CartService);

  get cartProductItems(): CartItem[] {
    return this.cartService.cartItems();
  }

  removeFromCart(productId: number) {
    this.cartService.removeCart(productId);
  }

  ngOnInit(): void {}

  protected readonly environment = environment;
}
