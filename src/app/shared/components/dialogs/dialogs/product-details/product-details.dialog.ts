import {Component, inject, model} from '@angular/core';
import {
  MAT_DIALOG_DATA,
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle,
} from '@angular/material/dialog';
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { MatButton } from "@angular/material/button";
import { CommonModule } from '@angular/common';
import { MatIcon } from '@angular/material/icon';
import { MatChip } from '@angular/material/chips';
import { Product } from '../../../../../features/catalog/catalog.component';
import { CartService } from '../../../../../services/cart.service';
import {UsePriceFormat} from '../../../../pipes/usePriceFormat';
import {environment} from '../../../../../../environments/environment.dev';

@Component({
  selector: 'product-details-dialog',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    MatButton,
    MatIcon,
    MatDialogContent,
    MatChip,
    UsePriceFormat,
  ],
  templateUrl: 'product-details.dialog.html'
})

export class ProductDetailsDialogComponent {

  readonly dialogRef = inject(MatDialogRef<ProductDetailsDialogComponent>);
  readonly data = inject<Product>(MAT_DIALOG_DATA);
  readonly cartService = inject(CartService);

  onCancel(): void {
    this.dialogRef.close();
  }

  addToCart(product: Product): void {
    if (!product || !product.id) {
      return;
    }
    this.cartService.addToCart(product);
    this.onCancel()
  }

  protected readonly environment = environment;
}
