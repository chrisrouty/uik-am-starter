import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // Nécessaire pour [(ngModel)]
import { MatCheckboxModule, MatCheckboxChange } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonToggleModule } from '@angular/material/button-toggle';

@Component({
  selector: 'product-list-filter',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCheckboxModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonToggleModule
  ],
  templateUrl: './product-list-filter.component.html',
})
export class ProductListFilterComponent {
  @Input() selectedCount: number = 0;
  @Input() totalCount: number = 0;
  @Input() isAllSelected: boolean = false;
  @Input() isSomeSelected: boolean = false;
  @Input() filterValue: string = '';
  @Input() currentViewMode: 'grid' | 'list' = 'grid';

  @Output() toggleSelectAll = new EventEmitter<boolean>();
  @Output() addToCartSelected = new EventEmitter<void>();
  @Output() addToFavoriteSelected = new EventEmitter<void>();
  @Output() filterChange = new EventEmitter<string>();
  @Output() filterReset = new EventEmitter<void>();
  @Output() viewModeChange = new EventEmitter<'grid' | 'list'>();

  onToggleSelectAll(event: MatCheckboxChange): void {
    this.toggleSelectAll.emit(event.checked);
  }

  onChangeFilter(value: string): void {
    this.filterValue = value;
    this.filterChange.emit(value);
  }

  onResetFilter(): void {
    this.filterValue = '';
    this.filterReset.emit();
  }

  onViewChange(event: any): void {
    this.viewModeChange.emit(event.value as 'grid' | 'list');
  }
}
