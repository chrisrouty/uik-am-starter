import {Component, OnInit} from '@angular/core';
import {CommonModule} from '@angular/common';
import {UikAmModule} from '@visiativ/uik-am';
import {MatButtonModule} from '@angular/material/button';
import {MatCardModule} from '@angular/material/card';
import {PageLayoutComponent} from '../../layout/page-layout/page-layout.component';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [
    CommonModule,
    UikAmModule,
    MatButtonModule,
    MatCardModule,
    PageLayoutComponent
  ],
  templateUrl: './checkout.component.html',
})

export class CheckoutComponent implements OnInit {

  ngOnInit(): void {}

}
