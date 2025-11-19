import {Component, inject, OnInit} from '@angular/core';
import {CommonModule} from '@angular/common';
import {UikAmModule, UikIntlTelInputComponent} from '@visiativ/uik-am';
import {MatButtonModule} from '@angular/material/button';
import {MatCardModule} from '@angular/material/card';
import {PageLayoutComponent} from '../../layout/page-layout/page-layout.component';
import {MatFormField, MatFormFieldControl, MatFormFieldModule, MatHint, MatLabel} from '@angular/material/form-field';
import {FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {Router, RouterLink, RouterModule} from '@angular/router';
import {MatIcon} from '@angular/material/icon';
import {MatCheckboxModule} from '@angular/material/checkbox';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [
    CommonModule,
    UikAmModule,
    MatButtonModule,
    MatCardModule,
    PageLayoutComponent,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatCheckboxModule,
    RouterLink
  ],
  templateUrl: './checkout.component.html',
})

export class CheckoutComponent implements OnInit {


  ngOnInit(): void {}
}
