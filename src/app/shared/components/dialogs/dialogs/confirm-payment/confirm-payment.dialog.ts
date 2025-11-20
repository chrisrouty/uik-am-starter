import { Component, inject } from '@angular/core';
import {
  MAT_DIALOG_DATA,
  MatDialogRef,
  MatDialogContent,
  MatDialogModule,
  MatDialogTitle, MatDialogActions, MatDialogClose
} from '@angular/material/dialog';
import {MatButton, MatButtonModule} from '@angular/material/button';
import { CommonModule } from '@angular/common';
import {UikAmModule, UikSpinnerComponent} from '@visiativ/uik-am';
import {RouterLink} from '@angular/router';
import {MatIcon} from '@angular/material/icon';

@Component({
  standalone: true,
  selector: 'confirm-payment-dialog',
  templateUrl: './confirm-payment.dialog.html',
  imports: [
    CommonModule,
    UikAmModule,
    MatDialogModule,
    MatButtonModule,
    MatDialogContent,
    RouterLink,
    MatIcon,
  ],
})

export class ConfirmPaymentDialogComponent {

  data = inject(MAT_DIALOG_DATA);
  dialogRef = inject(MatDialogRef);
  isLoading: boolean = true;

  fakeLoading(duration: number): void {
    setTimeout(() => {
      this.isLoading = false;
    }, duration);
  }

  close() {
    this.dialogRef.close();
  }

  ngOnInit(): void {
    this.fakeLoading(3000);
  }
}
