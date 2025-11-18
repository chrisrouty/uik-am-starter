import {Component, HostBinding, inject, Input} from '@angular/core';
import {MatSidenavModule} from "@angular/material/sidenav";
import {UikAmModule, UikLayoutBreakpointObserverService, UikSidenavService} from "@visiativ/uik-am";
import {MatIcon} from "@angular/material/icon";
import {MatBadgeModule} from '@angular/material/badge';
import {MatToolbar} from '@angular/material/toolbar';
import {MatIconButton} from '@angular/material/button';
import {toSignal} from '@angular/core/rxjs-interop';
import {ActivatedRoute, NavigationEnd, Router, RouterModule} from '@angular/router';
import {Title} from '@angular/platform-browser';
import {filter} from 'rxjs';
import {CartService} from '../../../services/cart.service';
import {FavoritesService} from '../../../services/favorites.service';
import {CommonModule} from '@angular/common';

@Component({
  selector: 'app-page-header',
  standalone: true,
  imports: [
    CommonModule,
    MatSidenavModule,
    UikAmModule,
    RouterModule,
    MatBadgeModule,
    MatIcon,
    MatToolbar,
    MatIconButton,
  ],
  templateUrl: './page-header.component.html'
})
export class PageHeaderComponent {

  @HostBinding('class') class = 'app-page-header';

  private readonly layoutBreakpointObserverService = inject(UikLayoutBreakpointObserverService);
  private readonly sidenavService = inject(UikSidenavService);
  private readonly router = inject(Router);
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly titleService = inject(Title);

  pageTitle: string = '';
  subTitle: string | null = null;

  readonly cartService = inject(CartService);
  readonly favoritesService = inject(FavoritesService);

  layoutMatchesSmallViewport = toSignal(this.layoutBreakpointObserverService.matchesSmallViewport$);

  toggleSidenav() {
    this.sidenavService.toggleSidenav();
  }

  get cartTotalItems(): number {
    return this.cartService.totalItems();
  }

  get favoritesTotalItems(): number {
    return this.favoritesService.totalItems();
  }

  private updateTitles(): void {
    let route = this.activatedRoute;

    while (route.firstChild) {
      route = route.firstChild;
    }

    this.pageTitle = route.snapshot.data['title'] ?? this.titleService.getTitle();
    this.subTitle = route.snapshot.data['subTitle'] ?? null;
  }

  ngOnInit(): void {
    this.updateTitles();

    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => {
        this.updateTitles();
      });
  }

}
