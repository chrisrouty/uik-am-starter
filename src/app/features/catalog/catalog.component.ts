import {Component, HostBinding, inject, model, OnInit, signal} from '@angular/core';
import { HttpClient } from '@angular/common/http';
import {CommonModule, ViewportScroller} from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UIK_DIALOG_CONFIG_PRESETS, UikAmModule } from "@visiativ/uik-am";
import { MatButtonModule } from "@angular/material/button";
import { MatCardModule } from "@angular/material/card";
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { PageLayoutComponent } from '../../layout/page-layout/page-layout.component';
import { MatButtonToggleGroup } from '@angular/material/button-toggle';
import { MatButtonToggle } from '@angular/material/button-toggle';
import { MatCheckbox, MatCheckboxChange } from '@angular/material/checkbox';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { CartService } from '../../services/cart.service';
import { FavoritesService } from '../../services/favorites.service';
import {
  ProductDetailsDialogComponent
} from '../../shared/components/dialogs/dialogs/product-details/product-details.dialog';
import {ProductListFilterComponent} from '../../shared/components/product-list-filter/product-list-filter.component';
import {environment} from '../../../environments/environment.dev';

interface ProductSpecifications {
  label?: string;
  value?: string;
}

export interface Product {
  id: number;
  name: string;
  description?: string;
  warranty?: string;
  category?: string;
  tags?: string[];
  brand?: string;
  warning?: string;
  discount?: string;
  offer?: string;
  price?: number;
  currency?: string;
  image?: string;
  specifications?: ProductSpecifications[];
}

@Component({
  selector: 'app-catalog',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    UikAmModule,
    PageLayoutComponent,
    MatButtonModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatCheckbox,
    ProductListFilterComponent,

  ],
  templateUrl: './catalog.component.html',
})

export class CatalogComponent implements OnInit {

  @HostBinding('class') class = 'app-catalog';

  constructor(private http: HttpClient) {}

  //private readonly scroller = inject(ViewportScroller);

  readonly dialogConfigPresets = inject(UIK_DIALOG_CONFIG_PRESETS);
  readonly name = model('');
  readonly dialog = inject(MatDialog);
  readonly cartService = inject(CartService);
  readonly favoritesService = inject(FavoritesService);

  itemsPerPage: number = 10;
  currentPage: number = 1;
  products: Product[] = [];
  filterValue: string = '';
  filteredData: Product[] = [];
  selectedProducts: Set<number> = new Set();
  isLoadingProducts: boolean = true;
  ghostItems: string[] = Array.from({ length: 10 });


  applyDataFilter() {
    const filter = this.filterValue.toLowerCase().trim();

    if (!filter) {
      this.filteredData = [...this.products];
    } else {
      this.filteredData = this.products.filter(item =>
        item.name?.toLowerCase().includes(filter) ||
        item.category?.toLowerCase().includes(filter) ||
        item.description?.toLowerCase().includes(filter)
      );
    }
    this.currentPage = 1;
  }

  onChangeFilter(value: string) {
    this.filterValue = value;
    this.applyDataFilter();
  }
  onResetFilter() {
    this.filterValue = '';
    this.applyDataFilter();
  }
  onToggleSelected(product: Product) {
    if (this.selectedProducts.has(product.id)) {
      this.selectedProducts.delete(product.id);
    } else {
      this.selectedProducts.add(product.id);
    }

    console.log("Selected IDs :", Array.from(this.selectedProducts));
  }
  onToggleSelectAll(checked: boolean) {
    if (checked) {
      this.filteredData.forEach(product => this.selectedProducts.add(product.id));
    } else {
      this.filteredData.forEach(product => this.selectedProducts.delete(product.id));
    }

    console.log("Selected IDs :", Array.from(this.selectedProducts));
  }

  openDialog(configPreset: MatDialogConfig<any>, product: Product): void {
    const dialogRef = this.dialog.open(ProductDetailsDialogComponent, {
      ...configPreset,
      data: {
        id: product.id,
        name: product.name,
        description: product.description,
        price: product.price,
        warranty: product.warranty,
        currency: product.currency,
        category: product.category,
        discount: product.discount,
        offer: product.offer,
        tags: product.tags,
        brand: product.brand,
        image: product.image,
        specifications: product.specifications,
      },
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result !== undefined) {}
    });
  }
  openLargeDialog = (productId: number): void => {
    const currentProduct = this.products.find(product => product.id === productId);

    if (currentProduct) {
      this.openDialog(this.dialogConfigPresets.large, currentProduct);
    }
  }

  addToCartSelected(): void {
    this.selectedProducts.forEach(productId => {
      const productToAdd = this.products.find(p => p.id === productId);
      if (productToAdd) {
        this.cartService.addToCart(productToAdd);
      }
    });
    this.selectedProducts.clear();
  };
  addToCart(product: Product): void {
    if (!product || !product.id) {
      return;
    }
    this.cartService.addToCart(product);
  }

  addToFavoritesSelected(): void {
    this.selectedProducts.forEach(productId => {
      const productToAdd = this.products.find(p => p.id === productId);
      if (productToAdd) {
        this.favoritesService.toggleFavorite(productToAdd);
      }
    });
    this.selectedProducts.clear();
  };
  addToFavorites(product: Product): void {
    if (!product || !product.id) {
      return;
    }
    this.favoritesService.toggleFavorite(product);
  }

  goPreviousPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
    }
  }
  goNextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
    }
  }

  isFavorite(product: Product) {
    return this.favoritesService.favoritesItems().some(p => p.id === product.id);
  }

  get isAllSelected(): boolean {
    return this.filteredData.length > 0 &&
      this.selectedProducts.size === this.filteredData.length &&
      this.filteredData.every(product => this.selectedProducts.has(product.id));
  }
  get isSomeSelected(): boolean {
    const selectedCount = this.filteredData.filter(product =>
      this.selectedProducts.has(product.id)
    ).length;

    return selectedCount > 0 && selectedCount < this.filteredData.length;
  }
  get totalPages(): number {
    return Math.ceil(this.filteredData.length / this.itemsPerPage);
  }
  get paginatedProducts(): Product[] {
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    const endIndex = startIndex + this.itemsPerPage;
    return this.filteredData.slice(startIndex, endIndex);
  }


  ngOnInit(): void {
    this.http
      .get<Product[]>('http://localhost:3000/products')
      .subscribe(data => {
        this.products = data;
        this.filteredData = [ ...data ];
        this.isLoadingProducts = false;
      });
  }

  protected readonly environment = environment;
}
