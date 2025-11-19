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
import { Product } from '../../../features/catalog/catalog.component';
import { CommonModule } from '@angular/common';
import { CartService } from '../../../services/cart.service';
import { MatIcon } from '@angular/material/icon';
import { MatChip } from '@angular/material/chips';

@Component({
  selector: 'dialog-simple-template-example',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    MatButton,
    MatIcon,
    MatDialogContent,
    MatChip,
  ],
  templateUrl: 'dialog-simple-template.html'
})

export class DialogSimpleTemplate {

  readonly dialogRef = inject(MatDialogRef<DialogSimpleTemplate>);
  readonly data = inject<Product>(MAT_DIALOG_DATA);
  readonly cartService = inject(CartService);

  baseUrl: string = 'http://localhost:3000';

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

}
