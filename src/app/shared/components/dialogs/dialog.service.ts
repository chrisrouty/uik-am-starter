import { Injectable, inject } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';

@Injectable({ providedIn: 'root' })
export class DialogService {

  private dialog = inject(MatDialog);

  open(component: any, data: object, config: any = {}) {
    return this.dialog.open(component, {
      width: '600px',
      data,
      ...config
    });
  }
}
