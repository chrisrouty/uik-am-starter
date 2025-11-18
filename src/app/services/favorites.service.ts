import { Injectable, signal, computed } from '@angular/core';
import { Product } from '../features/catalog/catalog.component';

@Injectable({
  providedIn: 'root'
})
export class FavoritesService {

  private favoritesItemsMap = signal(new Map<number, Product>());

  favoritesItems = computed(() =>
    Array.from(this.favoritesItemsMap().values())
  );

  totalItems = computed(() =>
    this.favoritesItems().length
  );

  constructor() {}

  toggleFavorite(product: Product): void {
    const itemId = product.id;

    this.favoritesItemsMap.update(map => {
      const newMap = new Map(map);

      if (newMap.has(itemId)) {
        newMap.delete(itemId);
      } else {
        newMap.set(itemId, { ...product });
      }

      return newMap;
    });
  }

  isFavorite(productId: number): boolean {
    return this.favoritesItemsMap().has(productId);
  }

  clearFavorites(): void {
    this.favoritesItemsMap.set(new Map());
  }
}
