import { Component, HostBinding, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UikAmModule } from "@visiativ/uik-am";
import { MatButtonModule } from "@angular/material/button";
import { MatCardModule } from "@angular/material/card";
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { PageLayoutComponent } from '../../layout/page-layout/page-layout.component';
import { MatButtonToggleGroup } from '@angular/material/button-toggle';
import { MatButtonToggle } from '@angular/material/button-toggle';
import {MatCheckbox, MatCheckboxChange} from '@angular/material/checkbox';

interface ProductSpecifications {
  label?: string;
  value?: string;
}

interface Product {
  id: number;
  name: string;
  description?: string;
  warranty?: string;
  category?: string;
  tags?: string[];
  warning?: string;
  discount?: string;
  price?: number;
  currency?: string;
  image?: string;
  specifications?: ProductSpecifications[];
}

@Component({
  selector: 'app-catalog',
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
    MatButtonToggleGroup,
    MatButtonToggle,
    MatCheckbox,
  ],
  templateUrl: './catalog.component.html',
})

export class CatalogComponent implements OnInit {
  @HostBinding('class') class = 'app-catalog';

  products: Product[] = [];
  filterValue: string = '';
  filteredData: Product[] = [];
  selectedProducts: Set<number> = new Set();
  isLoadingProducts: boolean = true;
  ghostItems: string[] = Array.from({ length: 10 });

  baseUrl: string = 'http://localhost:3000';

  constructor(private http: HttpClient) {}

  applyDataFilter() {
    const filter = this.filterValue.toLowerCase().trim();

    if (!filter) {
      this.filteredData = [...this.products];
      return;
    }

    this.filteredData = this.products.filter(item =>
      item.name?.toLowerCase().includes(filter) ||
      item.category?.toLowerCase().includes(filter) ||
      item.description?.toLowerCase().includes(filter)
    );
  }


  onChangeFilter(value: string) {
    this.filterValue = value;
    this.applyDataFilter();
  }
  onResetFilter(input: HTMLInputElement) {
    input.value = '';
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
  onToggleSelectAll(event: MatCheckboxChange) {
    if (event.checked) {
      this.filteredData.forEach(product => this.selectedProducts.add(product.id));
    } else {
      this.filteredData.forEach(product => this.selectedProducts.delete(product.id));
    }

    console.log("Selected IDs :", Array.from(this.selectedProducts));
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

  ngOnInit(): void {
    this.http
      .get<Product[]>('http://localhost:3000/products')
      .subscribe(data => {
        this.products = data;
        this.filteredData = [...data];
        this.isLoadingProducts = false;
      });
  }
}
