import {Component, HostBinding, OnInit} from '@angular/core';
import {CommonModule} from '@angular/common';
import {UikAmModule} from '@visiativ/uik-am';
import {MatButtonModule} from '@angular/material/button';
import {MatCardModule} from '@angular/material/card';
import {PageLayoutComponent} from '../../layout/page-layout/page-layout.component';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [
    CommonModule,
    UikAmModule,
    MatButtonModule,
    MatCardModule,
    PageLayoutComponent
  ],
  templateUrl: './cart.component.html',
})

export class CartComponent implements OnInit {

  @HostBinding('class') class = 'app-cart';

  ngOnInit(): void {}
}
