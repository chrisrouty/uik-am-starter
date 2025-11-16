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
    MatButtonModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    PageLayoutComponent,
    MatButtonToggleGroup,
    MatButtonToggle
  ],
  templateUrl: './catalog.component.html',
})
export class CatalogComponent implements OnInit {
  @HostBinding('class') class = 'app-catalog';

  products: Product[] = [];
  filterValue: string = '';
  filteredData: Product[] = [];
  baseUrl: string = 'http://localhost:3000';

  constructor(private http: HttpClient) {}

  applyFilter() {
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

  onFilterChange(value: string) {
    this.filterValue = value;
    this.applyFilter();
  }

  resetFilter(input: HTMLInputElement) {
    input.value = '';
    this.filterValue = '';
    this.applyFilter();
  }

  ngOnInit(): void {
    this.http
      .get<Product[]>('http://localhost:3000/products')
      .subscribe(data => {
        this.products = data;
        this.filteredData = [...data];
      });
  }
}
