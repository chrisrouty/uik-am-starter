import { Injectable, signal, computed } from '@angular/core';
import {Product} from '../features/catalog/catalog.component';

export interface CartItem extends Product {
  quantity: number;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {

  constructor() { }

  private cartItemsMap = signal<Map<number, CartItem>>(new Map());

  cartItems = computed(() => Array.from(this.cartItemsMap().values()));

  totalItems = computed(() => this.cartItems().reduce((sum, item) => sum + item.quantity, 0));


  addToCart(product: Product): void {
    const itemId = product.id;

    this.cartItemsMap.update(map => {
      const newMap = new Map(map);

      if (newMap.has(itemId)) {
        const item = newMap.get(itemId)!;
        newMap.set(itemId, { ...item, quantity: item.quantity + 1 });
      } else {
        newMap.set(itemId, { ...product, quantity: 1 });
      }
      return newMap;
    });
  }

  removeFromCart(itemId: number): void {
    this.cartItemsMap.update(map => {
      const newMap = new Map(map);
      newMap.delete(itemId);
      return newMap;
    });
  }

  clearCart(): void {
    this.cartItemsMap.set(new Map());
  }
}
