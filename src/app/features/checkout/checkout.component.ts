import {Component, inject, OnInit} from '@angular/core';
import {CommonModule} from '@angular/common';
import {UikAmModule, UikIntlTelInputComponent} from '@visiativ/uik-am';
import {MatButtonModule} from '@angular/material/button';
import {MatCardModule} from '@angular/material/card';
import {PageLayoutComponent} from '../../layout/page-layout/page-layout.component';
import {MatFormField, MatFormFieldControl, MatFormFieldModule, MatHint, MatLabel} from '@angular/material/form-field';
import {FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {ActivatedRoute, Router, RouterLink, RouterModule, RouterOutlet} from '@angular/router';
import {MatIcon} from '@angular/material/icon';
import {MatCheckboxModule} from '@angular/material/checkbox';

@Component({
  selector: 'app-checkout',
  imports: [
    CommonModule,
    UikAmModule,
    MatButtonModule,
    MatCardModule,
    PageLayoutComponent,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatCheckboxModule,
    RouterOutlet,

  ],
  templateUrl: './checkout.component.html',
})

export class CheckoutComponent implements OnInit {

  route = inject(ActivatedRoute);
  private router = inject(Router);

  async openConfirmPayment(){
    console.log('Navigating to dialog...', this.route);
    await this.router.navigate(
      [{ outlets: { dialog: ['confirm-payment'] } }],
      { relativeTo: this.route }
    );
    console.log('Navigation completed');
  }

  ngOnInit(): void {}
}
