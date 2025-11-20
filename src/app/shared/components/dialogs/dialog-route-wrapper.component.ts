import { Component, inject, afterNextRender, Injector, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';

@Component({
  standalone: true,
  selector: 'app-dialog-route-wrapper',
  template: '',
})
export class DialogRouteWrapperComponent implements OnDestroy {
  private dialog = inject(MatDialog);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private injector = inject(Injector);
  private dialogRef!: MatDialogRef<any>;

  constructor() {
    afterNextRender(() => {
      this.openDialog();
    }, { injector: this.injector });
  }

  private openDialog() {
    const dialogComponent = this.route.snapshot.data['dialogComponent'];
    const dialogData = this.route.snapshot.data['dialogData'];

    if (!dialogComponent) {
      console.error('Aucun dialogComponent dans les data de la route');
      return;
    }

    this.dialogRef = this.dialog.open(dialogComponent, {
      width: '600px',
      data: dialogData,
      disableClose: true,
      autoFocus: true,
      restoreFocus: true
    });

    this.dialogRef.afterClosed().subscribe(() => {
      const redirectTo = this.route.snapshot.data['redirectTo'] || dialogData?.redirectTo;

      if (redirectTo) {
        this.router.navigate([{ outlets: { dialog: null } }], {
          relativeTo: this.route.parent ?? undefined,
          replaceUrl: true
        }).then(() => {
          this.router.navigate([redirectTo]);
        });

      } else {
        this.router.navigate([{ outlets: { dialog: null } }], {
          relativeTo: this.route.parent ?? undefined,
          replaceUrl: true
        });
      }
    });
  }

  ngOnDestroy(): void {
    if (this.dialogRef && this.dialogRef.componentInstance) {
      this.dialogRef.close();
    }
  }
}
