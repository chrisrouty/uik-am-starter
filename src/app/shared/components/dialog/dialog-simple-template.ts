import {Component, inject, model} from '@angular/core';
import {
  MAT_DIALOG_DATA,
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle
} from '@angular/material/dialog';
import {MatFormField, MatLabel} from "@angular/material/form-field";
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import {MatInput} from "@angular/material/input";
import {MatButton} from "@angular/material/button";
import {Product} from '../../../features/catalog/catalog.component';
import {CommonModule} from '@angular/common';

@Component({
  selector: 'dialog-simple-template-example',
  standalone: true,
  imports: [
    CommonModule,
    MatButton,
    MatDialogActions,
    MatDialogContent,
    MatDialogTitle,
    MatFormField,
    MatInput,
    MatLabel,
    ReactiveFormsModule,
    MatDialogClose,
    FormsModule
  ],
  templateUrl: 'dialog-simple-template.html'
})

export class DialogSimpleTemplate {

  readonly dialogRef = inject(MatDialogRef<DialogSimpleTemplate>);
  readonly data = inject<Product>(MAT_DIALOG_DATA);

  baseUrl: string = 'http://localhost:3000';

  onCancel(): void {
    this.dialogRef.close();
  }

}
